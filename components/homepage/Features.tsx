import Image from "next/image";

const manageFeatures = [
  {
    title: "Find jobs that match your profile",
    description:
      "We score every job 0–100 against your actual skills. High-match roles are highlighted so you always know where to focus.",
  },
  {
    title: "Know the company before you apply",
    description:
      "One click researches the company's site, culture, tech stack, and why this role exists. Walk into every application fully prepared.",
  },
  {
    title: "Keep track of every application",
    description:
      "Every job you find is saved automatically with full details and match score. Filter, sort, and revisit from one clean dashboard.",
  },
];

export function Features() {
  return (
    <div className="bg-background">
      {/* Feature row 1 — text left, image right */}
      <section className="max-w-[1440px] mx-auto px-8 py-24">
        <div className="grid grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="text-[32px] font-semibold text-text-primary leading-tight">
              Manage Your Job Search With Ease
            </h2>
            <div className="mt-10 flex flex-col gap-8">
              {manageFeatures.map((feature) => (
                <div key={feature.title}>
                  <p className="text-sm font-semibold text-text-primary leading-5">
                    {feature.title}
                  </p>
                  <p className="mt-1.5 text-sm text-text-secondary leading-5">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-border shadow-lg overflow-hidden">
            <Image
              src="/images/jobs-lists.png"
              alt="Jobs list with match scores"
              width={640}
              height={480}
              className="w-full h-auto block"
            />
          </div>
        </div>
      </section>

      {/* Feature row 2 — image left, text right */}
      <section className="max-w-[1440px] mx-auto px-8 pb-24">
        <div className="grid grid-cols-2 gap-20 items-center">
          <div className="rounded-2xl border border-border shadow-lg overflow-hidden">
            <Image
              src="/images/agnet-log.png"
              alt="AI company research agent"
              width={640}
              height={480}
              className="w-full h-auto block"
            />
          </div>

          <div>
            <h2 className="text-[32px] font-semibold text-text-primary leading-tight">
              Apply With More Confidence, Every Time
            </h2>
            <p className="mt-6 text-sm text-text-secondary leading-6">
              Our research agent browses the company&apos;s public pages and builds a structured
              briefing — company overview, tech stack, culture signals, and interview prep
              talking points specific to your background.
            </p>
            <p className="mt-4 text-sm text-text-secondary leading-6">
              Know exactly how your skills connect to what they&apos;re building, how to address
              gaps honestly, and which questions will show you did your homework.
            </p>
            <p className="mt-4 text-sm text-text-secondary leading-6">
              Focus on the right roles. Every job is scored against your profile the moment
              it&apos;s found — so you spend time on applications that actually make sense.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
