# Memory — Feature 08 Resume PDF Generation (complete + post-review fixes)

Last updated: 2026-07-17

## What was built

**Feature 08 — Resume PDF Generation from Profile (complete)**

- **`components/pdf/ResumePDF.tsx`** (NEW) — server-only `@react-pdf/renderer` component. Props: `profile` + `generatedContent: { summary, experiences[] }`. Layout: Header → Professional Summary → Work Experience (bullets) → Skills (tags) → Education. Accent `#7C5CFC` for section headings, `#F3F0FF` skill tag backgrounds. Sections omitted when no data.
- **`app/api/resume/generate/route.ts`** (NEW) — POST handler. Auth → DB read → GPT-4o (model `gpt-4o`, temp 0.4, max_tokens 1200, `response_format: json_object`) → `renderToBuffer` → InsForge Storage upload → DB update → returns `{ success: true, url: path }`.
- **`app/api/resume/route.ts`** (UPDATED) — GET handler now reads `resume_pdf_url` from `profiles` table and uses it as the storage key (with backward-compat fallback for old full-URL records). No longer uses hardcoded `${userId}/resume.pdf`.
- **`actions/profile.ts`** (UPDATED) — `uploadResume` uses timestamped path `${userId}/${Date.now()}-resume.pdf`, stores the **path** (not full CDN URL) in `profiles.resume_pdf_url`, returns path as `url`.
- **`next.config.ts`** (UPDATED) — `@react-pdf/renderer` added to `serverExternalPackages`.
- **`components/profile/ResumeSection.tsx`** (UPDATED) — Generate section hidden when `hasResume` is true (only shown on empty state). `hasResume = !!resumeUrl` (decoupled from `uploadStatus`). Replace errors show inline in the card. File input reset after every pick. "Replacing..." subtitle while upload in progress.
- **`components/profile/ProfilePageClient.tsx`** (UPDATED) — `handleGenerate` calls `POST /api/resume/generate`, calls `router.refresh()`, returns path string. `canGenerate` guards the button (requires name + skills or work experience).
- **`components/profile/ProfileForm.tsx`** (UPDATED) — `suppressHydrationWarning` on all label+input wrapper divs (LastPass extension injects child nodes causing hydration mismatch).
- **`context/progress-tracker.md`** — Feature 08 complete, all decisions recorded.
- **`context/ui-registry.md`** — `ResumePDF` component entry added.

## Decisions made

- **Unique timestamped storage paths** — every upload and generate uses `${userId}/${Date.now()}-resume.pdf`. InsForge CDN caches by path; overwriting the same path served stale content on View. Unique paths bypass the cache entirely. This fixed the Replace button showing the old PDF.
- **`resume_pdf_url` stores the storage path, not the full CDN URL** — `uploadResume` and the generate route write the relative path to DB. The UI only checks `!!resumeUrl` (truthy) so a path works. The `/api/resume` route uses this path as the SDK download key.
- **`/api/resume` reads key from DB** — backward compat: if stored value starts with `http`, the key is extracted by splitting on `/resumes/`. If it's already a path, it's used directly.
- **Generate button hidden when resume exists** — `{!hasResume && <div>...generate section...</div>}` in `ResumeSection`. Generate is only offered when the drop zone is visible (no existing resume).
- **`hasResume = !!resumeUrl`** — previously included `uploadStatus !== "error"` which collapsed the card on Replace failure. Now card stays visible as long as a URL/path is set.
- **`renderToBuffer` type cast** — `createElement(ResumePDF, props) as unknown as ReactElement<DocumentProps>`. TypeScript only — runtime is correct.
- **InsForge storage `upload()` has no options argument** — do not pass `{ upsert: true }`.
- **`@react-pdf/renderer` in `serverExternalPackages`** — same reason as `pdf-parse`/`pdfjs-dist`: webpack cannot resolve the internal worker paths.
- **Generation is an API route, not a server action** — `renderToBuffer` + large binary payload fits better as a route handler.
- **`suppressHydrationWarning` on input wrapper divs** — LastPass injects a `<div data-lastpass-icon-root>` as a first child of input containers. Added to all wrapper divs in `ProfileForm` to suppress the server/client mismatch.

## Problems solved

- **Replace showed old PDF after upload** — InsForge CDN cached the file at the fixed path. Fixed by switching to unique timestamped paths per upload.
- **Replace card collapsed on failure** — `hasResume` included `uploadStatus !== "error"` which hid the card. Decoupled to `!!resumeUrl`.
- **File input didn't fire onChange for same file twice** — reset `inputRef.current.value = ""` at the start of `handleFile`.
- **`resumeUrl` state didn't update after generate** — `onGenerate` was `void`; changed to `Promise<string>`, `handleGenerate` returns the path, `ResumeSection` calls `setResumeUrl(url)`.
- **Hydration error from LastPass** — `suppressHydrationWarning` on all label+input wrapper divs in `ProfileForm`.
- **`Cache-Control: no-store`** added to `/api/resume` to prevent browser-level caching.

## Current state

- **Features 01–08: all complete**
- Phase 2 (Profile Page) fully done
- Resume upload, extract, replace, and generate all working end to end
- TypeScript clean, no known regressions

## Next session starts with

**Feature 09 — Find Jobs Page — Full UI** (Phase 3 begins).

Run `/remember restore` then `/architect` for Feature 09 before writing any code.

Read `context/build-plan.md` feature 09 for scope.

## Open questions

- Old storage files accumulate (each replace/generate creates a new object). No cleanup yet — acceptable for now, add a purge step later.
- `cover_letter_tone` column exists in DB but is not in the profile form — decide if it belongs in Feature 09 or a later feature.
- **Production redirect URL** — `insforge.toml` only has `http://localhost:3000/api/auth/callback`. Add production URL before deploying.
