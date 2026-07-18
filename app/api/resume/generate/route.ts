import { NextResponse } from "next/server";
import OpenAI from "openai";
import { renderToBuffer, type DocumentProps } from "@react-pdf/renderer";
import { createElement, type ReactElement } from "react";
import { createInsforgeServer } from "@/lib/insforge-server";
import { ResumePDF, GeneratedExperience } from "@/components/pdf/ResumePDF";

interface ProfileRow {
  full_name: string | null;
  email: string | null;
  phone: string | null;
  location: string | null;
  linkedin_url: string | null;
  portfolio_url: string | null;
  skills: string[] | null;
  education: {
    degree?: string | null;
    field?: string | null;
    institution?: string | null;
    year?: string | number | null;
  } | null;
  work_experience: Array<{
    company?: string;
    jobTitle?: string;
    startDate?: string;
    endDate?: string;
    current?: boolean;
    responsibilities?: string;
  }> | null;
  current_title: string | null;
  years_experience: number | null;
  experience_level: string | null;
}

interface GPTOutput {
  summary: string;
  experiences: GeneratedExperience[];
}

export async function POST() {
  try {
    const insforge = await createInsforgeServer();
    const { data: authData, error: authError } = await insforge.auth.getCurrentUser();

    if (authError || !authData?.user) {
      return NextResponse.json({ success: false, error: "Not authenticated" }, { status: 401 });
    }

    const userId = authData.user.id;

    const { data: profile, error: profileError } = await insforge.database
      .from("profiles")
      .select(
        "full_name, email, phone, location, linkedin_url, portfolio_url, skills, education, work_experience, current_title, years_experience, experience_level"
      )
      .eq("id", userId)
      .single();

    if (profileError || !profile) {
      return NextResponse.json({ success: false, error: "Profile not found" }, { status: 404 });
    }

    const row = profile as ProfileRow;

    const workExpText = Array.isArray(row.work_experience)
      ? row.work_experience
          .map(
            (e) =>
              `${e.jobTitle || ""} at ${e.company || ""} (${e.startDate || ""}–${e.current ? "Present" : e.endDate || ""}): ${e.responsibilities || ""}`
          )
          .join("\n")
      : "";

    const profileSummary = [
      `Name: ${row.full_name || ""}`,
      `Current title: ${row.current_title || ""}`,
      `Years of experience: ${row.years_experience ?? ""}`,
      `Experience level: ${row.experience_level || ""}`,
      `Skills: ${row.skills?.join(", ") || ""}`,
      workExpText ? `Work experience:\n${workExpText}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY! });

    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      temperature: 0.4,
      max_tokens: 1200,
      response_format: { type: "json_object" },
      messages: [
        {
          role: "system",
          content: `You are a professional resume writer. Given a candidate's profile, produce polished resume content.

Return ONLY valid JSON with this exact shape:
{
  "summary": "A 2-3 sentence professional summary written in third person, specific to their experience and skills.",
  "experiences": [
    {
      "company": "Company name",
      "title": "Job title",
      "dates": "Month YYYY – Month YYYY (or Present)",
      "bullets": ["Strong action-verb bullet", "Another bullet", "Another bullet"]
    }
  ]
}

Rules:
- summary: concise, compelling, specific to this candidate's level and domain
- experiences: one entry per role, same order as input
- bullets: 2-4 per role, start with strong action verbs, quantify where context allows
- Rewrite responsibilities into clean professional bullet points — do not copy verbatim`,
        },
        {
          role: "user",
          content: `Write professional resume content for this candidate:\n\n${profileSummary}`,
        },
      ],
    });

    const raw = response.choices[0].message.content;
    if (!raw) {
      throw new Error("Empty response from GPT-4o");
    }

    const generated = JSON.parse(raw) as GPTOutput;

    const pdfElement = createElement(ResumePDF, {
      profile: {
        full_name: row.full_name ?? "",
        email: row.email ?? "",
        phone: row.phone,
        location: row.location,
        linkedin_url: row.linkedin_url,
        portfolio_url: row.portfolio_url,
        skills: row.skills,
        education: row.education,
      },
      generatedContent: generated,
    }) as unknown as ReactElement<DocumentProps>;

    const pdfBuffer = await renderToBuffer(pdfElement);
    const blob = new Blob([new Uint8Array(pdfBuffer)], { type: "application/pdf" });
    const path = `${userId}/${Date.now()}-resume.pdf`;

    const { error: uploadError } = await insforge.storage
      .from("resumes")
      .upload(path, blob);

    if (uploadError) {
      console.error("[api/resume/generate] storage upload:", uploadError);
      return NextResponse.json(
        { success: false, error: "Failed to upload generated resume" },
        { status: 500 }
      );
    }

    const { error: dbError } = await insforge.database
      .from("profiles")
      .update({ resume_pdf_url: path })
      .eq("id", userId);

    if (dbError) {
      console.error("[api/resume/generate] db update:", dbError);
      return NextResponse.json(
        { success: false, error: "Failed to save resume URL" },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, url: path });
  } catch (err) {
    console.error("[api/resume/generate]", err);
    return NextResponse.json({ success: false, error: "Failed to generate resume" }, { status: 500 });
  }
}
