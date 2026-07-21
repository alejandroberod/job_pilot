"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ResumeSection } from "./ResumeSection";
import { ProfileForm } from "./ProfileForm";
import { ProfileFormData } from "@/types/profile";

type Props = {
  initialData?: ProfileFormData;
  initialResumeUrl?: string | null;
};

export function ProfilePageClient({ initialData, initialResumeUrl }: Props) {
  const router = useRouter();
  const [mergedData, setMergedData] = useState<ProfileFormData | undefined>(initialData);
  const [formKey, setFormKey] = useState(0);

  function handleExtracted(data: Partial<ProfileFormData>) {
    setMergedData((prev) => ({ ...(prev ?? {}), ...data } as ProfileFormData));
    setFormKey((k) => k + 1);
  }

  const canGenerate = !!(
    initialData?.fullName &&
    ((initialData.skills?.length ?? 0) > 0 || (initialData.workExperience?.length ?? 0) > 0)
  );

  async function handleGenerate(): Promise<string> {
    const res = await fetch("/api/resume/generate", { method: "POST" });
    const data = await res.json();
    if (!data.success) throw new Error(data.error ?? "Generation failed");
    router.refresh();
    return data.url as string;
  }

  return (
    <>
      <ResumeSection
        initialResumeUrl={initialResumeUrl}
        onExtracted={handleExtracted}
        onGenerate={handleGenerate}
        canGenerate={canGenerate}
      />
      <ProfileForm key={formKey} initialData={mergedData} />
    </>
  );
}
