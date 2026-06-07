import Image from "next/image";

export function Testimonial() {
  return (
    <section className="bg-surface-secondary py-24">
      <div className="max-w-[1440px] mx-auto px-8">
        <div className="max-w-2xl mx-auto text-center">
          <blockquote className="text-2xl font-medium text-text-primary leading-9">
            &ldquo;I used to spend my evenings copy-pasting resumes. Now I open my dashboard to
            see interviews waiting. It feels like cheating. Had 3 offers on the table
            simultaneously.&rdquo;
          </blockquote>

          <div className="mt-8 flex flex-col items-center gap-3">
            <Image
              src="/images/user-icon.png"
              alt="Alex Rivera"
              width={48}
              height={48}
              className="rounded-full"
            />
            <div>
              <p className="text-sm font-semibold text-text-primary">Alex Rivera</p>
              <p className="text-xs text-text-muted mt-0.5">Senior Software Engineer</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
