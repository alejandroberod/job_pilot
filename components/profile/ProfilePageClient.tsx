"use client";

import { useState } from "react";
import { ResumeSection } from "./ResumeSection";
import { ProfileForm } from "./ProfileForm";
import { ProfileFormData } from "@/types/profile";

type Props = {
  initialData?: ProfileFormData;
  initialResumeUrl?: string | null;
};

export function ProfilePageClient({ initialData, initialResumeUrl }: Props) {
  const [mergedData, setMergedData] = useState<ProfileFormData | undefined>(initialData);
  const [formKey, setFormKey] = useState(0);

  function handleExtracted(data: Partial<ProfileFormData>) {
    setMergedData((prev) => ({ ...(prev ?? {}), ...data } as ProfileFormData));
    setFormKey((k) => k + 1);
  }

  return (
    <>
      <ResumeSection initialResumeUrl={initialResumeUrl} onExtracted={handleExtracted} />
      <ProfileForm key={formKey} initialData={mergedData} />
    </>
  );
}
