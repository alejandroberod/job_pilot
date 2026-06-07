import Image from "next/image";
import Link from "next/link";

export function Hero() {
  return (
    <section
      className="pt-20 pb-0"
      style={{
        background:
          "linear-gradient(180deg, var(--color-accent-light) 0%, var(--color-surface) 65%)",
      }}
    >
      <div className="max-w-[1440px] mx-auto px-8 flex flex-col items-center text-center">
        <h1 className="text-[52px] font-bold text-text-primary leading-[1.15] tracking-tight max-w-2xl">
          Job hunting is hard.
          <br />
          Your tools shouldn&apos;t be.
        </h1>

        <p className="mt-5 text-base text-text-secondary leading-6 max-w-[480px]">
          Stop wasting time on jobs that don&apos;t fit. JobPilot finds roles matched to your
          skills, researches every company automatically, and gets you ready to apply — in
          minutes.
        </p>

        <div className="mt-8 flex items-center gap-3">
          <Link
            href="/login"
            className="px-5 py-2.5 bg-overlay text-white text-sm font-medium rounded-md hover:opacity-90 transition-opacity"
          >
            Get Started
          </Link>
          <Link
            href="/find-jobs"
            className="px-5 py-2.5 bg-surface border border-border text-text-primary text-sm font-medium rounded-md hover:bg-surface-secondary transition-colors"
          >
            Find Your First Match
          </Link>
        </div>

        <div className="mt-12 w-full rounded-2xl border border-border shadow-xl overflow-hidden">
          <Image
            src="/images/dashboard-demo.png"
            alt="JobPilot dashboard preview"
            width={1280}
            height={720}
            className="w-full h-auto block"
            priority
          />
        </div>
      </div>
    </section>
  );
}
