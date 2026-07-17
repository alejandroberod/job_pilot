# Memory — Feature 06 Profile Save Logic (complete + post-ship fixes)

Last updated: 2026-07-17

## What was built

- **`types/profile.ts`** (NEW) — shared `WorkExperience` and `ProfileFormData` types + `EMPTY_PROFILE` constant.
- **`actions/profile.ts`** (NEW) — two server actions: `saveProfile` and `uploadResume`.
- **`components/profile/ProfileForm.tsx`** (UPDATED) — imports types from `types/profile`, accepts `initialData` prop, wires Save button to `saveProfile`, shows inline save feedback.
- **`components/profile/ResumeSection.tsx`** (UPDATED) — accepts `initialResumeUrl?: string | null` prop; when truthy, shows a file card with **View** and **Replace** buttons instead of the drop zone. **View** links to `/api/resume` (not the raw storage URL). Auto-uploads on file pick.
- **`components/profile/ProfileAttentionBanner.tsx`** (UPDATED) — at 100% shows green checkmark + "Profile complete" + green ring; below 100% shows warning + missing-field pills + red ring.
- **`app/profile/page.tsx`** (UPDATED) — async, fetches real profile with `.eq('id', user.id)`, maps DB → `ProfileFormData`, calculates completion via `calcCompletion()`, passes `initialData` to `ProfileForm` and `profile?.resume_pdf_url` to `ResumeSection`.
- **`app/api/resume/route.ts`** (NEW) — GET handler that authenticates the user server-side, downloads the resume from private InsForge Storage using `insforge.storage.from('resumes').download(key)`, and streams it to the browser as `application/pdf`.
- **`context/progress-tracker.md`** (UPDATED) — Feature 06 marked complete, key decisions recorded.
- **`context/library-docs.md`** (UPDATED) — corrected InsForge SDK API patterns.

## Decisions made

- **`profiles.id` = auth user UUID** — PK is `id uuid PRIMARY KEY REFERENCES auth.users(id)`. No separate `user_id` column. All queries use `.eq('id', user.id)` and upserts use `onConflict: 'id'`.
- **`education` stored as single `jsonb`** — shape: `{ degree, field, institution, year }`. Four form fields serialised on save, deserialised on load.
- **`job_titles_seeking` and `preferred_locations` are `text[]`** — form holds comma-separated strings; `saveProfile` splits on comma; `page.tsx` joins with `', '` on read.
- **Completion % calculated in `page.tsx`, not stored** — DB only has `is_complete boolean`. `calcCompletion()` derives percentage and missing-field labels from `ProfileFormData`. 7 required fields: fullName, phone, location, currentJobTitle, experienceLevel, highestDegree, skills (non-empty).
- **Resume upload is auto-upload** — fires on file pick in `ResumeSection`, independent of Save Profile button.
- **Resume PDF served via `/api/resume`** — private storage bucket requires auth. The raw URL from `upload()` cannot be opened in the browser directly (returns 401). The API route proxies the download server-side. The stored `resume_pdf_url` in DB is only used as a truthy flag (to know a resume exists); users never navigate to it.

## Problems solved

- **Wrong InsForge SDK methods** — `insforge.auth.getUser()` → `insforge.auth.getCurrentUser()`. `insforge.from()` → `insforge.database.from()`. Fixed in `context/library-docs.md`.
- **Storage upload type** — `StorageBucket.upload()` accepts only `File | Blob`, not `Buffer`. Convert: `new Blob([buffer], { type: 'application/pdf' })`. No options arg.
- **`getPublicUrl()` is synchronous** — returns `string` directly, not `{ data }`.
- **Schema mismatches** — original action used `user_id` column (doesn't exist), `years_of_experience` (wrong), individual education columns (wrong), `completion_percent`/`missing_fields` (don't exist). All fixed by reading the migration SQL.
- **Banner at 100% showed "needs attention"** — fixed with `isComplete` branch in `ProfileAttentionBanner`.
- **Resume not shown on page reload** — `ResumeSection` had no `initialResumeUrl` prop; always rendered the upload UI. Fixed by adding the prop and a file card state.
- **Resume View link returned 401** — raw storage URL requires auth headers; browsers can't send them. Fixed by routing View through `/api/resume` which proxies the download server-side.

## Current state

- **Features 01–06: complete**
- Feature 06 fully working: form pre-fills from DB, Save persists all fields, resume auto-uploads, resume shows on reload with View/Replace, completion % calculated live, banner correct at 0–99% and 100%, TypeScript clean.

## Next session starts with

**Feature 07 — AI Profile Extraction from Resume** (build-plan.md step 07).

Run `/remember restore` then `/architect` for Feature 07 before writing any code.

## Open questions

- The `cover_letter_tone` column exists in DB but is not in the profile form. Feature 08 (Resume PDF Generation) may need it — decide then.
- The `resumes` storage bucket must exist in InsForge before `uploadResume` works. Confirm it was created during Feature 04 setup, or create it with `npx @insforge/cli storage create resumes`.
- **Production redirect URL** — `insforge.toml` only has `http://localhost:3000/api/auth/callback`. Add production URL before deploying.
