import { redirect } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { ProfileAttentionBanner } from "@/components/profile/ProfileAttentionBanner";
import { ProfileForm } from "@/components/profile/ProfileForm";
import { ResumeSection } from "@/components/profile/ResumeSection";
import { createInsforgeServer } from "@/lib/insforge-server";
import { ProfileFormData, EMPTY_PROFILE } from "@/types/profile";

function calcCompletion(data: ProfileFormData) {
  const checks: [keyof ProfileFormData, string][] = [
    ["fullName", "FULL NAME"],
    ["phone", "PHONE"],
    ["location", "LOCATION"],
    ["currentJobTitle", "CURRENT TITLE"],
    ["experienceLevel", "EXPERIENCE LEVEL"],
    ["highestDegree", "EDUCATION"],
  ]
  const missing: string[] = [
    ...checks.filter(([k]) => !data[k]).map(([, label]) => label),
    ...(data.skills.length === 0 ? ["SKILLS"] : []),
  ]
  const completionPercentage = Math.round(((7 - missing.length) / 7) * 100)
  return { completionPercentage, missingFields: missing }
}

export default async function ProfilePage() {
  const insforge = await createInsforgeServer();
  const { data: authData } = await insforge.auth.getCurrentUser();

  if (!authData?.user) redirect("/login");

  const user = authData.user;

  const { data: profile } = await insforge.database
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  const initialData: ProfileFormData = profile
    ? {
        fullName: profile.full_name ?? "",
        email: user.email ?? "",
        phone: profile.phone ?? "",
        location: profile.location ?? "",
        linkedIn: profile.linkedin_url ?? "",
        portfolio: profile.portfolio_url ?? "",
        workAuthorization: profile.work_authorization ?? "",
        currentJobTitle: profile.current_title ?? "",
        experienceLevel: profile.experience_level ?? "",
        yearsOfExperience:
          profile.years_experience != null ? String(profile.years_experience) : "",
        skills: profile.skills ?? [],
        industries: profile.industries ?? [],
        workExperience: profile.work_experience ?? [],
        highestDegree: profile.education?.degree ?? "",
        fieldOfStudy: profile.education?.field ?? "",
        institution: profile.education?.institution ?? "",
        graduationYear:
          profile.education?.year != null ? String(profile.education.year) : "",
        jobTitlesSeeking: Array.isArray(profile.job_titles_seeking)
          ? profile.job_titles_seeking.join(", ")
          : (profile.job_titles_seeking ?? ""),
        remotePreference: profile.remote_preference ?? "",
        salaryExpectation: profile.salary_expectation ?? "",
        preferredLocations: Array.isArray(profile.preferred_locations)
          ? profile.preferred_locations.join(", ")
          : (profile.preferred_locations ?? ""),
      }
    : { ...EMPTY_PROFILE, email: user.email ?? "" };

  const { completionPercentage, missingFields } = calcCompletion(initialData);

  return (
    <>
      <Navbar />
      <main className="bg-background min-h-screen">
        <div className="max-w-360 mx-auto px-8 py-8">
          <div className="max-w-3xl mx-auto flex flex-col gap-6">
            <ProfileAttentionBanner
              completionPercentage={completionPercentage}
              missingFields={missingFields}
            />
            <ResumeSection initialResumeUrl={profile?.resume_pdf_url ?? null} />
            <ProfileForm initialData={initialData} />
          </div>
        </div>
      </main>
    </>
  );
}
