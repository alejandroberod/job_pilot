const steps = [
  {
    number: "01",
    title: "Set up your profile",
    description:
      "Upload your resume and let GPT-4o extract your skills, experience, and preferences in seconds. Edit anything before saving.",
  },
  {
    number: "02",
    title: "Search and match jobs",
    description:
      "Enter a job title and location. JobPilot searches Adzuna, scores every result 0–100 against your profile, and surfaces the best fits.",
  },
  {
    number: "03",
    title: "Research and apply",
    description:
      "One click researches the company — tech stack, culture, and interview prep tailored to your background. Apply with confidence.",
  },
];

export function HowItWorks() {
  return (
    <section className="bg-surface py-24">
      <div className="max-w-[1440px] mx-auto px-8">
        <div className="text-center mb-16">
          <p className="text-sm font-medium text-accent mb-3">How it works</p>
          <h2 className="text-[32px] font-semibold text-text-primary leading-tight">
            From profile to application in minutes
          </h2>
          <p className="mt-4 text-sm text-text-secondary max-w-md mx-auto leading-6">
            Three steps is all it takes to go from blank slate to fully prepared candidate.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-8">
          {steps.map((step) => (
            <div key={step.number} className="flex flex-col gap-4">
              <div className="w-10 h-10 rounded-full bg-accent-light flex items-center justify-center">
                <span className="text-sm font-semibold text-accent">{step.number}</span>
              </div>
              <div>
                <p className="text-sm font-semibold text-text-primary">{step.title}</p>
                <p className="mt-2 text-sm text-text-secondary leading-6">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
