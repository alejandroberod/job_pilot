'use server'

import { revalidatePath } from 'next/cache'
import OpenAI from 'openai'
import { PDFParse } from 'pdf-parse'
import { createInsforgeServer } from '@/lib/insforge-server'
import { ProfileFormData } from '@/types/profile'

const FIELD_LABELS: Record<string, string> = {
  full_name: 'FULL NAME',
  phone: 'PHONE',
  location: 'LOCATION',
  current_title: 'CURRENT TITLE',
  experience_level: 'EXPERIENCE LEVEL',
  skills: 'SKILLS',
  education: 'EDUCATION',
}

export async function saveProfile(
  data: ProfileFormData,
): Promise<{ success: boolean; error?: string }> {
  try {
    const insforge = await createInsforgeServer()
    const { data: authData, error: authError } = await insforge.auth.getCurrentUser()

    if (authError || !authData?.user) {
      return { success: false, error: 'Not authenticated' }
    }

    const user = authData.user

    const education = {
      degree: data.highestDegree || null,
      field: data.fieldOfStudy || null,
      institution: data.institution || null,
      year: data.graduationYear ? parseInt(data.graduationYear, 10) : null,
    }

    const jobTitlesSeeking = data.jobTitlesSeeking
      ? data.jobTitlesSeeking.split(',').map((s) => s.trim()).filter(Boolean)
      : []

    const preferredLocations = data.preferredLocations
      ? data.preferredLocations.split(',').map((s) => s.trim()).filter(Boolean)
      : []

    const mapped = {
      id: user.id,
      full_name: data.fullName || null,
      phone: data.phone || null,
      location: data.location || null,
      linkedin_url: data.linkedIn || null,
      portfolio_url: data.portfolio || null,
      work_authorization: data.workAuthorization || null,
      current_title: data.currentJobTitle || null,
      experience_level: data.experienceLevel || null,
      years_experience: data.yearsOfExperience ? parseInt(data.yearsOfExperience, 10) : null,
      skills: data.skills,
      industries: data.industries,
      work_experience: data.workExperience,
      education,
      job_titles_seeking: jobTitlesSeeking,
      remote_preference: data.remotePreference || null,
      salary_expectation: data.salaryExpectation || null,
      preferred_locations: preferredLocations,
      updated_at: new Date().toISOString(),
    }

    const missingLabels: string[] = [
      ...(['full_name', 'phone', 'location', 'current_title', 'experience_level'] as const)
        .filter((f) => !mapped[f])
        .map((f) => FIELD_LABELS[f]),
      ...(data.skills.length === 0 ? [FIELD_LABELS.skills] : []),
      ...(!data.highestDegree ? [FIELD_LABELS.education] : []),
    ]

    const isComplete = missingLabels.length === 0

    const { error } = await insforge.database
      .from('profiles')
      .upsert([{ ...mapped, is_complete: isComplete }], { onConflict: 'id' })

    if (error) {
      console.error('[actions/profile] saveProfile:', error)
      return { success: false, error: 'Failed to save profile' }
    }

    revalidatePath('/profile')
    return { success: true }
  } catch (err) {
    console.error('[actions/profile] saveProfile:', err)
    return { success: false, error: 'Failed to save profile' }
  }
}

export async function uploadResume(
  formData: FormData,
): Promise<{ success: boolean; url?: string; error?: string }> {
  try {
    const insforge = await createInsforgeServer()
    const { data: authData, error: authError } = await insforge.auth.getCurrentUser()

    if (authError || !authData?.user) {
      return { success: false, error: 'Not authenticated' }
    }

    const user = authData.user
    const file = formData.get('resume') as File | null
    if (!file) {
      return { success: false, error: 'No file provided' }
    }

    const buffer = Buffer.from(await file.arrayBuffer())
    const blob = new Blob([buffer], { type: 'application/pdf' })
    const path = `${user.id}/resume.pdf`

    const { data: uploadData, error: uploadError } = await insforge.storage
      .from('resumes')
      .upload(path, blob)

    if (uploadError || !uploadData?.url) {
      console.error('[actions/profile] uploadResume storage:', uploadError)
      return { success: false, error: 'Failed to upload resume' }
    }

    const { error: dbError } = await insforge.database
      .from('profiles')
      .update({ resume_pdf_url: uploadData.url })
      .eq('id', user.id)

    if (dbError) {
      console.error('[actions/profile] uploadResume db update:', dbError)
      return { success: false, error: 'Failed to save resume URL' }
    }

    revalidatePath('/profile')
    return { success: true, url: uploadData.url }
  } catch (err) {
    console.error('[actions/profile] uploadResume:', err)
    return { success: false, error: 'Failed to upload resume' }
  }
}

export async function extractFromResume(): Promise<{
  success: boolean
  data?: Partial<ProfileFormData>
  error?: string
}> {
  try {
    const insforge = await createInsforgeServer()
    const { data: authData, error: authError } = await insforge.auth.getCurrentUser()

    if (authError || !authData?.user) {
      return { success: false, error: 'Not authenticated' }
    }

    const user = authData.user
    const key = `${user.id}/resume.pdf`

    const { data: blob, error: downloadError } = await insforge.storage
      .from('resumes')
      .download(key)

    if (downloadError || !blob) {
      return { success: false, error: 'No resume found. Please upload one first.' }
    }

    const buffer = Buffer.from(await blob.arrayBuffer())
    const parser = new PDFParse({ data: buffer })
    const pdfData = await parser.getText()
    await parser.destroy()

    if (!pdfData.text || pdfData.text.trim().length < 50) {
      return {
        success: false,
        error: 'Could not extract text from this PDF. Please try a different file.',
      }
    }

    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY! })

    const response = await openai.chat.completions.create({
      model: 'gpt-4o',
      response_format: { type: 'json_object' },
      temperature: 0.3,
      max_tokens: 800,
      messages: [
        {
          role: 'system',
          content: `You are a resume parser. Extract structured profile information from the resume text and return ONLY valid JSON with these fields (omit any you cannot determine):
{
  "fullName": string,
  "phone": string,
  "location": string,
  "linkedIn": string,
  "portfolio": string,
  "currentJobTitle": string,
  "experienceLevel": string (one of: "Entry Level","Junior","Mid-Level","Senior","Lead","Director"),
  "yearsOfExperience": string (number as string e.g. "5"),
  "skills": string[],
  "industries": string[],
  "workExperience": [{"id":string,"company":string,"jobTitle":string,"startDate":string (YYYY-MM),"endDate":string (YYYY-MM or ""),"current":boolean,"responsibilities":string}],
  "highestDegree": string (one of: "High School","Associate's","Bachelor's","Master's","PhD","Bootcamp","Other"),
  "fieldOfStudy": string,
  "institution": string,
  "graduationYear": string,
  "jobTitlesSeeking": string,
  "preferredLocations": string
}
Extract up to 3 most recent work experience entries. Generate a unique numeric string id for each.`,
        },
        {
          role: 'user',
          content: `Extract profile data from this resume:\n\n${pdfData.text}`,
        },
      ],
    })

    const extracted = JSON.parse(response.choices[0].message.content!) as Partial<ProfileFormData>
    return { success: true, data: extracted }
  } catch (err) {
    console.error('[actions/profile] extractFromResume:', err)
    return { success: false, error: 'Failed to extract profile data from resume.' }
  }
}
