import { Navbar } from "@/components/layout/Navbar";
import { ProfileAttentionBanner } from "@/components/profile/ProfileAttentionBanner";
import { ProfileForm } from "@/components/profile/ProfileForm";
import { ResumeSection } from "@/components/profile/ResumeSection";

export default function ProfilePage() {
  return (
    <>
      <Navbar />
      <main className="bg-background min-h-screen">
        <div className="max-w-360 mx-auto px-8 py-8">
          <div className="max-w-3xl mx-auto flex flex-col gap-6">
            <ProfileAttentionBanner
              completionPercentage={70}
              missingFields={["PHONE", "LOCATION", "EDUCATION"]}
            />
            <ResumeSection />
            <ProfileForm />
          </div>
        </div>
      </main>
    </>
  );
}
