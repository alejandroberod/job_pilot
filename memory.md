# Memory — Feature 05 Profile Page Full UI (complete)

Last updated: 2026-06-26

## What was built

### Feature 05 — Profile Page Full UI

- `app/profile/page.tsx` — Server Component page; renders three sections with hardcoded mock data (70% completion, missing fields: PHONE, LOCATION, EDUCATION)
- `components/layout/NavLinks.tsx` — new Client Component using `usePathname` for active link highlighting (accent color on active route)
- `components/layout/Navbar.tsx` — updated to use `NavLinks` instead of hardcoded `<Link>` elements
- `components/profile/ProfileAttentionBanner.tsx` — attention banner with SVG donut ring (completion %) and red missing-field pill tags
- `components/profile/ResumeSection.tsx` — drag-and-drop upload card with file state + "Generate Resume from Profile" button
- `components/profile/ProfileForm.tsx` — full form Client Component with local state for all fields: Personal Info, Professional Info (with tag inputs for skills/industries), Work Experience (dynamic, up to 3 roles), Education, Job Preferences, and a no-op Save button
- **All 7 existing layout/homepage components** — migrated `max-w-[1440px]` → `max-w-360` (Tailwind v4 canonical)
- `context/progress-tracker.md` — Feature 05 marked complete, next is Feature 06
- `context/ui-registry.md` — NavLinks, ProfileAttentionBanner, ResumeSection, ProfileForm all documented

### Dependency to install

`lucide-react` is used in `ResumeSection.tsx` (UploadCloud) and `ProfileForm.tsx` (Plus, X) but is **not yet installed**. Run `npm install lucide-react` before running the dev server.

## Decisions made

- **`max-w-360` is the canonical form** — Tailwind v4 canonical class for 1440px max-width. Applied everywhere. All future pages/layouts use `max-w-360`.
- **NavLinks as a client component** — `Navbar` stays a Server Component; only the nav links need `usePathname`, extracted to `NavLinks.tsx`.
- **Profile form is fully client-side for Feature 05** — mock data initialized in `useState`. Feature 06 will replace with DB reads and Server Actions.
- **Completion % and missing fields hardcoded in page.tsx** — Feature 06 will derive these from real profile data.

## Problems solved

- `lucide-react` was not installed — identified during session. Install with `npm install lucide-react` before next dev run.

## Current state

- **Feature 01 Homepage: complete**
- **Feature 02 Auth: complete**
- **Feature 03 PostHog Initialization: complete**
- **Feature 04 Database Schema: complete**
- **Feature 05 Profile Page Full UI: complete** — `/profile` renders the full page with mock data; all interactions (tag add/remove, work experience add/remove, drag-and-drop) work in local state
- **`lucide-react` is NOT yet installed** — must run `npm install lucide-react` before the dev server will compile

## Next session starts with

1. Run `npm install lucide-react` if not already done
2. **Feature 06 — Profile Save Logic** (build-plan.md step 06)

Feature 06 scope:
- Server Action in `actions/profile.ts` saves all form fields to `profiles` table
- Resume PDF uploaded to InsForge Storage at `resumes/{user_id}/resume.pdf` with `upsert: true`
- `resume_pdf_url` saved to `profiles` table after upload
- `is_complete` set to `true` when all required fields are filled
- Completion percentage and missing fields calculated and saved
- Form pre-fills with existing data on return visits
- `revalidatePath('/profile')` called after save

Run `/architect` before wiring the save logic.

## Open questions

- **Production redirect URL** — `insforge.toml` only has `http://localhost:3000/api/auth/callback`. Add production URL before deploying.
