# Memory — Feature 07 AI Profile Extraction from Resume (complete + post-review fixes)

Last updated: 2026-07-17

## What was built

- **`actions/profile.ts`** (UPDATED) — added `extractFromResume()` server action: downloads stored resume from InsForge Storage using `${user.id}/resume.pdf`, parses text with `pdf-parse` v2 (`PDFParse` class), sends to GPT-4o (`model: 'gpt-4o'`, `temperature: 0.3`, `max_tokens: 800`, `response_format: json_object`), returns `Partial<ProfileFormData>`.
- **`components/profile/ResumeSection.tsx`** (UPDATED) — added `onExtracted?: (data) => void` prop; added "Extract" button (Sparkles/Loader2 icons, loading + error state) in the file card, visible only when a resume exists.
- **`components/profile/ProfilePageClient.tsx`** (NEW) — thin `"use client"` wrapper bridging `ResumeSection` and `ProfileForm`. Holds `mergedData` state and `formKey` counter; increments `formKey` on extraction to remount `ProfileForm` with merged data.
- **`app/profile/page.tsx`** (UPDATED) — renders `<ProfilePageClient initialData={...} initialResumeUrl={...} />` instead of `<ResumeSection>` + `<ProfileForm>` directly.
- **`next.config.ts`** (UPDATED) — added `serverExternalPackages: ['pdf-parse', 'pdfjs-dist']` to prevent webpack from bundling these packages for the server, which broke the pdfjs worker resolution.
- **`context/progress-tracker.md`** (UPDATED) — Feature 07 marked complete, three key decisions recorded.
- **`context/library-docs.md`** (UPDATED) — pdf-parse section corrected to v2 class-based API with destroy() requirement.
- Installed: `pdf-parse` (v2.4.5) and `openai`.

## Decisions made

- **`serverExternalPackages: ['pdf-parse', 'pdfjs-dist']` in `next.config.ts` is required** — pdfjs-dist uses `new URL('./pdf.worker.mjs', import.meta.url)` to resolve its worker. Webpack bundles the path relative to the SSR chunk, not the original file, causing a runtime "Cannot find module" error. Marking them external makes Next.js resolve them via native Node `require()`, bypassing webpack entirely.
- **`pdf-parse` v2 named import** — `import { PDFParse } from 'pdf-parse'`. No default export. API: `new PDFParse({ data: buffer })` → `.getText()` → `.destroy()`.
- **Extraction uses `key`-based remount, not `useEffect`** — calling `setForm` inside `useEffect` in `ProfileForm` triggered a lint error ("calling setState synchronously within an effect"). The fix: `ProfilePageClient` increments `formKey` on each extraction, causing `ProfileForm` to remount fresh with the merged `initialData`.
- **Extract button lives in `ResumeSection` file card** — only shown when `hasResume` is true. Styled with accent background to distinguish it from View/Replace.

## Problems solved

- **pdfjs worker resolution failed in Next.js SSR** — `Setting up fake worker failed: Cannot find module '.next/dev/server/chunks/ssr/pdf.worker.mjs'`. Fixed by `serverExternalPackages` in `next.config.ts`. Do not remove this.
- **`pdf-parse` has no default export in v2** — `import pdf from 'pdf-parse'` and `import * as pdfParse` + `.default()` both fail. Must use `{ PDFParse }` named import.
- **`setForm` in `useEffect` lint error** — replaced with `formKey` remount pattern in `ProfilePageClient`.

## Current state

- **Features 01–07: complete**
- Feature 07 fully working after dev server restart: Extract button appears on resume card, calls server action, GPT-4o populates all matching profile fields, TypeScript clean, Next.js build clean.
- Known open issues from /review (not yet fixed):
  - `handleExtract` in `ResumeSection` is not wrapped in `useTransition` (unlike `uploadResume`)
  - `max_tokens: 800` in GPT-4o call may truncate dense resumes, causing a silent `JSON.parse` failure — consider raising to 1500

## Next session starts with

**Feature 08 — Resume PDF Generation from Profile** (build-plan.md step 08).

Run `/remember restore` then `/architect` for Feature 08 before writing any code.

Before starting Feature 08, also fix the two open issues from Feature 07's review:
1. Wrap `handleExtract` in `startTransition` in `ResumeSection.tsx`
2. Raise `max_tokens` from `800` to `1500` in `extractFromResume` in `actions/profile.ts`

## Open questions

- The `cover_letter_tone` column exists in DB but is not in the profile form. Feature 08 may need it — decide then.
- The `resumes` storage bucket must exist in InsForge before `uploadResume` or `extractFromResume` works. Confirm it was created during Feature 04 setup, or create with `npx @insforge/cli storage create resumes`.
- **Production redirect URL** — `insforge.toml` only has `http://localhost:3000/api/auth/callback`. Add production URL before deploying.
