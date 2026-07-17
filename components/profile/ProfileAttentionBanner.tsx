type Props = {
  completionPercentage: number;
  missingFields: string[];
};

export function ProfileAttentionBanner({ completionPercentage, missingFields }: Props) {
  const r = 38;
  const circumference = 2 * Math.PI * r;
  const offset = circumference * (1 - completionPercentage / 100);
  const isComplete = completionPercentage === 100;

  return (
    <div className="bg-surface border border-border rounded-2xl p-6 shadow-[0px_1px_3px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] flex items-center justify-between gap-6">
      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-2">
          {isComplete ? (
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <circle cx="8" cy="8" r="6.5" stroke="var(--color-success)" strokeWidth="1.5" />
              <path
                d="M5 8.5L7 10.5L11 6"
                stroke="var(--color-success)"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M8 1.5L14.5 13H1.5L8 1.5Z"
                stroke="var(--color-warning)"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              <path d="M8 6V9" stroke="var(--color-warning)" strokeWidth="1.5" strokeLinecap="round" />
              <circle cx="8" cy="11" r="0.75" fill="var(--color-warning)" />
            </svg>
          )}
          <span className="text-sm font-semibold text-text-primary">
            {isComplete ? "Profile complete" : "Profile needs attention"}
          </span>
        </div>

        <p className="text-sm text-text-secondary max-w-lg">
          {isComplete
            ? "Great job! Your profile is fully filled out and ready for tailored matches."
            : "Complete the missing fields to improve your chance of getting tailored matches and generating quality resumes."}
        </p>

        {!isComplete && (
          <div className="flex items-center gap-2 flex-wrap">
            {missingFields.map((field) => (
              <span
                key={field}
                className="px-2.5 py-0.5 rounded-full text-xs font-semibold"
                style={{
                  background: "var(--color-error)",
                  color: "var(--color-error-foreground)",
                  opacity: 0.85,
                }}
              >
                {field}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="relative shrink-0 w-20 h-20">
        <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
          <circle
            cx="50"
            cy="50"
            r={r}
            fill="none"
            stroke="var(--color-border)"
            strokeWidth="9"
          />
          <circle
            cx="50"
            cy="50"
            r={r}
            fill="none"
            stroke={isComplete ? "var(--color-success)" : "var(--color-error)"}
            strokeWidth="9"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
          />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center text-base font-semibold text-text-primary">
          {completionPercentage}%
        </span>
      </div>
    </div>
  );
}
