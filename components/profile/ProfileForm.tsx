"use client";

import { Plus, X } from "lucide-react";
import { useState } from "react";

type WorkExperience = {
  id: string;
  company: string;
  jobTitle: string;
  startDate: string;
  endDate: string;
  current: boolean;
  responsibilities: string;
};

type ProfileFormData = {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  linkedIn: string;
  portfolio: string;
  workAuthorization: string;
  currentJobTitle: string;
  experienceLevel: string;
  yearsOfExperience: string;
  skills: string[];
  industries: string[];
  workExperience: WorkExperience[];
  highestDegree: string;
  fieldOfStudy: string;
  institution: string;
  graduationYear: string;
  jobTitlesSeeking: string;
  remotePreference: string;
  salaryExpectation: string;
  preferredLocations: string;
};

const MOCK_DATA: ProfileFormData = {
  fullName: "Faiyun Ali",
  email: "faiyun@yomalery.pro",
  phone: "",
  location: "",
  linkedIn: "https://linkedin.com/in/faiyun",
  portfolio: "https://github.com/ci/faiyun",
  workAuthorization: "Citizen",
  currentJobTitle: "Frontend Engineer",
  experienceLevel: "Junior",
  yearsOfExperience: "4",
  skills: ["React", "TypeScript", "Next.js", "Tailwind CSS"],
  industries: [],
  workExperience: [
    {
      id: "1",
      company: "Vercel",
      jobTitle: "Frontend Engineer",
      startDate: "2023-01",
      endDate: "",
      current: true,
      responsibilities:
        "Built Next.js features and optimized web vitals. Led a team of 3 developers.",
    },
  ],
  highestDegree: "High School",
  fieldOfStudy: "Computer Science",
  institution: "",
  graduationYear: "",
  jobTitlesSeeking: "Frontend Engineer, React Developer",
  remotePreference: "Any",
  salaryExpectation: "",
  preferredLocations: "",
};

const inputClass =
  "w-full px-3 py-2 bg-surface border border-border rounded-md text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-1 focus:ring-accent focus:border-accent transition-colors";

const selectClass =
  "w-full px-3 py-2 bg-surface border border-border rounded-md text-sm text-text-primary focus:outline-none focus:ring-1 focus:ring-accent focus:border-accent transition-colors appearance-none cursor-pointer";

const labelClass = "block text-xs font-medium text-text-secondary uppercase tracking-wide mb-1.5";

const sectionTitleClass = "text-sm font-semibold text-text-primary mb-4";

export function ProfileForm() {
  const [form, setForm] = useState<ProfileFormData>(MOCK_DATA);
  const [skillInput, setSkillInput] = useState("");
  const [industryInput, setIndustryInput] = useState("");

  function updateField<K extends keyof ProfileFormData>(key: K, value: ProfileFormData[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function addSkill() {
    const trimmed = skillInput.trim();
    if (trimmed && !form.skills.includes(trimmed)) {
      updateField("skills", [...form.skills, trimmed]);
    }
    setSkillInput("");
  }

  function removeSkill(skill: string) {
    updateField(
      "skills",
      form.skills.filter((s) => s !== skill),
    );
  }

  function addIndustry() {
    const trimmed = industryInput.trim();
    if (trimmed && !form.industries.includes(trimmed)) {
      updateField("industries", [...form.industries, trimmed]);
    }
    setIndustryInput("");
  }

  function removeIndustry(industry: string) {
    updateField(
      "industries",
      form.industries.filter((i) => i !== industry),
    );
  }

  function addWorkExperience() {
    const newEntry: WorkExperience = {
      id: String(Date.now()),
      company: "",
      jobTitle: "",
      startDate: "",
      endDate: "",
      current: false,
      responsibilities: "",
    };
    updateField("workExperience", [...form.workExperience, newEntry]);
  }

  function updateWorkExperience<K extends keyof WorkExperience>(
    id: string,
    key: K,
    value: WorkExperience[K],
  ) {
    updateField(
      "workExperience",
      form.workExperience.map((entry) => (entry.id === id ? { ...entry, [key]: value } : entry)),
    );
  }

  function removeWorkExperience(id: string) {
    updateField(
      "workExperience",
      form.workExperience.filter((e) => e.id !== id),
    );
  }

  function handleSave() {
    // Feature 06 will wire this to the database
  }

  return (
    <div className="bg-surface border border-border rounded-2xl p-6 shadow-[0px_1px_3px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)]">
      <h2 className="text-base font-semibold text-text-primary">Profile Information</h2>
      <p className="mt-1 text-sm text-text-secondary">
        This context is used to accurately represent you in agent interactions.
      </p>

      {/* ── Personal Info ── */}
      <div className="mt-6">
        <p className={sectionTitleClass}>Personal Info</p>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Full Name</label>
            <input
              type="text"
              value={form.fullName}
              onChange={(e) => updateField("fullName", e.target.value)}
              placeholder="Your full name"
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Email</label>
            <input
              type="email"
              value={form.email}
              disabled
              className={`${inputClass} opacity-60 cursor-not-allowed`}
            />
          </div>
          <div>
            <label className={labelClass}>Phone Number</label>
            <input
              type="tel"
              value={form.phone}
              onChange={(e) => updateField("phone", e.target.value)}
              placeholder="(+1)888-888-8888"
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Location</label>
            <input
              type="text"
              value={form.location}
              onChange={(e) => updateField("location", e.target.value)}
              placeholder="City, Country"
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>LinkedIn URL</label>
            <input
              type="url"
              value={form.linkedIn}
              onChange={(e) => updateField("linkedIn", e.target.value)}
              placeholder="https://linkedin.com/in/yourname"
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Portfolio / GitHub</label>
            <input
              type="url"
              value={form.portfolio}
              onChange={(e) => updateField("portfolio", e.target.value)}
              placeholder="https://github.com/yourname"
              className={inputClass}
            />
          </div>
          <div className="col-span-2">
            <label className={labelClass}>Work Authorization</label>
            <div className="relative">
              <select
                value={form.workAuthorization}
                onChange={(e) => updateField("workAuthorization", e.target.value)}
                className={selectClass}
              >
                <option value="">Select authorization</option>
                <option value="Citizen">Citizen</option>
                <option value="Green Card">Green Card</option>
                <option value="H1B">H1B</option>
                <option value="OPT/CPT">OPT/CPT</option>
                <option value="Other">Other</option>
              </select>
              <svg
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted"
                viewBox="0 0 16 16"
                fill="none"
              >
                <path
                  d="M4 6l4 4 4-4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>

      <div className="my-6 border-t border-border" />

      {/* ── Professional Info ── */}
      <div>
        <p className={sectionTitleClass}>Professional Info</p>
        <div className="flex flex-col gap-4">
          <div>
            <label className={labelClass}>Current / Recent Job Title</label>
            <input
              type="text"
              value={form.currentJobTitle}
              onChange={(e) => updateField("currentJobTitle", e.target.value)}
              placeholder="e.g. Frontend Engineer"
              className={inputClass}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Experience Level</label>
              <div className="relative">
                <select
                  value={form.experienceLevel}
                  onChange={(e) => updateField("experienceLevel", e.target.value)}
                  className={selectClass}
                >
                  <option value="">Select level</option>
                  <option value="Entry Level">Entry Level</option>
                  <option value="Junior">Junior</option>
                  <option value="Mid-Level">Mid-Level</option>
                  <option value="Senior">Senior</option>
                  <option value="Lead">Lead</option>
                  <option value="Director">Director</option>
                </select>
                <svg
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted"
                  viewBox="0 0 16 16"
                  fill="none"
                >
                  <path
                    d="M4 6l4 4 4-4"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>
            <div>
              <label className={labelClass}>Years of Experience</label>
              <input
                type="number"
                min="0"
                max="50"
                value={form.yearsOfExperience}
                onChange={(e) => updateField("yearsOfExperience", e.target.value)}
                placeholder="0"
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label className={labelClass}>Skills</label>
            <div className="flex gap-2">
              <div className="flex-1 flex items-center gap-2 flex-wrap border border-border rounded-md px-3 py-2 min-h-[42px] focus-within:ring-1 focus-within:ring-accent focus-within:border-accent transition-colors">
                {form.skills.map((skill) => (
                  <span
                    key={skill}
                    className="flex items-center gap-1 px-2 py-0.5 bg-accent-light text-accent text-xs font-medium rounded-full"
                  >
                    {skill}
                    <button
                      type="button"
                      onClick={() => removeSkill(skill)}
                      className="hover:opacity-70 transition-opacity"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
                <input
                  type="text"
                  value={skillInput}
                  onChange={(e) => setSkillInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      addSkill();
                    }
                  }}
                  placeholder={form.skills.length === 0 ? "Add a skill..." : ""}
                  className="flex-1 min-w-24 text-sm text-text-primary placeholder:text-text-muted outline-none bg-transparent"
                />
              </div>
              <button
                type="button"
                onClick={addSkill}
                className="px-4 py-2 bg-surface border border-border text-text-primary text-sm font-medium rounded-md hover:bg-surface-secondary transition-colors"
              >
                Add
              </button>
            </div>
          </div>

          <div>
            <label className={labelClass}>
              Industries <span className="normal-case font-normal text-text-muted">(optional)</span>
            </label>
            <div className="flex gap-2">
              <div className="flex-1 flex items-center gap-2 flex-wrap border border-border rounded-md px-3 py-2 min-h-[42px] focus-within:ring-1 focus-within:ring-accent focus-within:border-accent transition-colors">
                {form.industries.map((industry) => (
                  <span
                    key={industry}
                    className="flex items-center gap-1 px-2 py-0.5 bg-accent-light text-accent text-xs font-medium rounded-full"
                  >
                    {industry}
                    <button
                      type="button"
                      onClick={() => removeIndustry(industry)}
                      className="hover:opacity-70 transition-opacity"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
                <input
                  type="text"
                  value={industryInput}
                  onChange={(e) => setIndustryInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      addIndustry();
                    }
                  }}
                  placeholder={form.industries.length === 0 ? "e.g. FinTech, Healthcare" : ""}
                  className="flex-1 min-w-32 text-sm text-text-primary placeholder:text-text-muted outline-none bg-transparent"
                />
              </div>
              <button
                type="button"
                onClick={addIndustry}
                className="px-4 py-2 bg-surface border border-border text-text-primary text-sm font-medium rounded-md hover:bg-surface-secondary transition-colors"
              >
                Add
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="my-6 border-t border-border" />

      {/* ── Work Experience ── */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <p className={sectionTitleClass} style={{ marginBottom: 0 }}>
            Work Experience
          </p>
          {form.workExperience.length < 3 && (
            <button
              type="button"
              onClick={addWorkExperience}
              className="flex items-center gap-1 text-sm font-medium text-accent hover:opacity-70 transition-opacity"
            >
              <Plus className="w-4 h-4" />
              Add role
            </button>
          )}
        </div>

        <div className="flex flex-col gap-6">
          {form.workExperience.map((exp, index) => (
            <div key={exp.id} className="flex flex-col gap-4">
              {index > 0 && <div className="border-t border-border-light pt-4" />}
              {form.workExperience.length > 1 && (
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => removeWorkExperience(exp.id)}
                    className="text-xs text-text-muted hover:text-error transition-colors"
                  >
                    Remove
                  </button>
                </div>
              )}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Company Name</label>
                  <input
                    type="text"
                    value={exp.company}
                    onChange={(e) => updateWorkExperience(exp.id, "company", e.target.value)}
                    placeholder="Company name"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Job Title</label>
                  <input
                    type="text"
                    value={exp.jobTitle}
                    onChange={(e) => updateWorkExperience(exp.id, "jobTitle", e.target.value)}
                    placeholder="Your job title"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Start Date</label>
                  <input
                    type="month"
                    value={exp.startDate}
                    onChange={(e) => updateWorkExperience(exp.id, "startDate", e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>End Date</label>
                  <div className="flex flex-col gap-2">
                    <input
                      type="month"
                      value={exp.endDate}
                      onChange={(e) => updateWorkExperience(exp.id, "endDate", e.target.value)}
                      disabled={exp.current}
                      className={`${inputClass} ${exp.current ? "opacity-40 cursor-not-allowed" : ""}`}
                    />
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={exp.current}
                        onChange={(e) => {
                          updateWorkExperience(exp.id, "current", e.target.checked);
                          if (e.target.checked) {
                            updateWorkExperience(exp.id, "endDate", "");
                          }
                        }}
                        className="w-4 h-4 rounded border-border accent-accent cursor-pointer"
                      />
                      <span className="text-xs text-text-secondary">Currently working here</span>
                    </label>
                  </div>
                </div>
              </div>
              <div>
                <label className={labelClass}>Key Responsibilities</label>
                <textarea
                  value={exp.responsibilities}
                  onChange={(e) =>
                    updateWorkExperience(exp.id, "responsibilities", e.target.value)
                  }
                  placeholder="Describe your key responsibilities and achievements..."
                  rows={3}
                  className={`${inputClass} resize-none`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="my-6 border-t border-border" />

      {/* ── Education ── */}
      <div>
        <p className={sectionTitleClass}>Education</p>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Highest Degree</label>
            <div className="relative">
              <select
                value={form.highestDegree}
                onChange={(e) => updateField("highestDegree", e.target.value)}
                className={selectClass}
              >
                <option value="">Select degree</option>
                <option value="High School">High School</option>
                <option value="Associate's">Associate&apos;s</option>
                <option value="Bachelor's">Bachelor&apos;s</option>
                <option value="Master's">Master&apos;s</option>
                <option value="PhD">PhD</option>
                <option value="Bootcamp">Bootcamp</option>
                <option value="Other">Other</option>
              </select>
              <svg
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted"
                viewBox="0 0 16 16"
                fill="none"
              >
                <path
                  d="M4 6l4 4 4-4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
          <div>
            <label className={labelClass}>Field of Study</label>
            <input
              type="text"
              value={form.fieldOfStudy}
              onChange={(e) => updateField("fieldOfStudy", e.target.value)}
              placeholder="e.g. Computer Science"
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Institution Name</label>
            <input
              type="text"
              value={form.institution}
              onChange={(e) => updateField("institution", e.target.value)}
              placeholder="E.g. State University"
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Graduation Year</label>
            <input
              type="text"
              value={form.graduationYear}
              onChange={(e) => updateField("graduationYear", e.target.value)}
              placeholder="YYYY"
              className={inputClass}
            />
          </div>
        </div>
      </div>

      <div className="my-6 border-t border-border" />

      {/* ── Job Preferences ── */}
      <div>
        <p className={sectionTitleClass}>Job Preferences</p>
        <div className="flex flex-col gap-4">
          <div>
            <label className={labelClass}>Job Titles Seeking</label>
            <input
              type="text"
              value={form.jobTitlesSeeking}
              onChange={(e) => updateField("jobTitlesSeeking", e.target.value)}
              placeholder="Frontend Engineer, React Developer"
              className={inputClass}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Remote Preference</label>
              <div className="relative">
                <select
                  value={form.remotePreference}
                  onChange={(e) => updateField("remotePreference", e.target.value)}
                  className={selectClass}
                >
                  <option value="">Select preference</option>
                  <option value="Remote Only">Remote Only</option>
                  <option value="Hybrid">Hybrid</option>
                  <option value="On-site">On-site</option>
                  <option value="Any">Any</option>
                </select>
                <svg
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted"
                  viewBox="0 0 16 16"
                  fill="none"
                >
                  <path
                    d="M4 6l4 4 4-4"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>
            <div>
              <label className={labelClass}>
                Salary Expectation{" "}
                <span className="normal-case font-normal text-text-muted">(optional)</span>
              </label>
              <input
                type="text"
                value={form.salaryExpectation}
                onChange={(e) => updateField("salaryExpectation", e.target.value)}
                placeholder="E.g. $120k"
                className={inputClass}
              />
            </div>
          </div>
          <div>
            <label className={labelClass}>
              Preferred Locations{" "}
              <span className="normal-case font-normal text-text-muted">(optional)</span>
            </label>
            <input
              type="text"
              value={form.preferredLocations}
              onChange={(e) => updateField("preferredLocations", e.target.value)}
              placeholder="E.g. New York, London"
              className={inputClass}
            />
          </div>
        </div>
      </div>

      {/* ── Save Button ── */}
      <button
        type="button"
        onClick={handleSave}
        className="mt-8 w-full py-3 bg-accent text-accent-foreground text-sm font-medium rounded-md hover:opacity-90 transition-opacity"
      >
        Save Profile
      </button>
    </div>
  );
}
