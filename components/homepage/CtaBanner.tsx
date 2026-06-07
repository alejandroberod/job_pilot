import Link from "next/link";

export function CtaBanner() {
  return (
    <section
      className="py-24"
      style={{
        background:
          "linear-gradient(125deg, var(--color-accent-dark) 0%, var(--color-accent) 55%, var(--color-accent-light) 100%)",
      }}
    >
      <div className="max-w-[1440px] mx-auto px-8 flex flex-col items-center text-center">
        <h2 className="text-[40px] font-bold text-white leading-tight max-w-lg">
          Your next job search can feel a lot less overwhelming
        </h2>
        <p className="mt-5 text-base leading-6 max-w-md" style={{ color: "rgba(255,255,255,0.8)" }}>
          Set up your profile once. JobPilot handles the discovery, scoring, and research. You
          just decide where to apply.
        </p>
        <div className="mt-10 flex items-center gap-4">
          <Link
            href="/login"
            className="px-6 py-3 bg-white text-text-darkest text-sm font-semibold rounded-md hover:opacity-90 transition-opacity"
          >
            Get Started
          </Link>
          <Link
            href="/find-jobs"
            className="px-6 py-3 text-white text-sm font-medium rounded-md transition-colors"
            style={{ border: "1px solid rgba(255,255,255,0.4)" }}
          >
            Find Your First Match
          </Link>
        </div>
      </div>
    </section>
  );
}
