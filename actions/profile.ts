'use server'

import { revalidatePath } from 'next/cache'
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
