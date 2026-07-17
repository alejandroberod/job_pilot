export type WorkExperience = {
  id: string
  company: string
  jobTitle: string
  startDate: string
  endDate: string
  current: boolean
  responsibilities: string
}

export type ProfileFormData = {
  fullName: string
  email: string
  phone: string
  location: string
  linkedIn: string
  portfolio: string
  workAuthorization: string
  currentJobTitle: string
  experienceLevel: string
  yearsOfExperience: string
  skills: string[]
  industries: string[]
  workExperience: WorkExperience[]
  highestDegree: string
  fieldOfStudy: string
  institution: string
  graduationYear: string
  jobTitlesSeeking: string
  remotePreference: string
  salaryExpectation: string
  preferredLocations: string
}

export const EMPTY_PROFILE: ProfileFormData = {
  fullName: '',
  email: '',
  phone: '',
  location: '',
  linkedIn: '',
  portfolio: '',
  workAuthorization: '',
  currentJobTitle: '',
  experienceLevel: '',
  yearsOfExperience: '',
  skills: [],
  industries: [],
  workExperience: [],
  highestDegree: '',
  fieldOfStudy: '',
  institution: '',
  graduationYear: '',
  jobTitlesSeeking: '',
  remotePreference: '',
  salaryExpectation: '',
  preferredLocations: '',
}
