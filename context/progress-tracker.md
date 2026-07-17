# Progress Tracker

Update this file after every completed feature. Any AI agent reading this should immediately know what is done, what is in progress, and what is next.

---

## Current Status

**Phase:** Phase 2 — Profile Page
**Last completed:** 06 Profile Save Logic
**Next:** 07 AI Profile Extraction from Resume

---

## Progress

### Phase 1 — Foundation

- [x] 01 Homepage
- [x] 02 Auth
- [x] 03 PostHog Initialization
- [x] 04 Database Schema

### Phase 2 — Profile Page

- [x] 05 Profile Page — Full UI
- [x] 06 Profile Save Logic
- [ ] 07 AI Profile Extraction from Resume
- [ ] 08 Resume PDF Generation from Profile

### Phase 3 — Find Jobs Page

- [ ] 09 Find Jobs Page — Full UI
- [ ] 10 Adzuna Job Discovery
- [ ] 11 Filter + Sort + Pagination

### Phase 4 — Job Details Page

- [ ] 12 Job Details Page — Full UI
- [ ] 13 Company Research Agent

### Phase 5 — Dashboard

- [ ] 14 Dashboard Page — Full UI
- [ ] 15 Stats Bar — Real Data
- [ ] 16 Recent Activity — Real Data
- [ ] 17 Analytics Charts — PostHog Data

---

## Decisions Made During Build

- **`max-w-360` over `max-w-[1440px]`** — migrated all layout wrappers to Tailwind v4 canonical class. Applies to Navbar, Footer, Hero, Features, HowItWorks, Testimonial, CtaBanner, and all future pages.
- **NavLinks extracted to client component** — Navbar is a Server Component; active-link highlighting requires `usePathname`, so nav links live in `components/layout/NavLinks.tsx` (client).
- **Profile page form state is client-side only** — Feature 05 is mock data only; `ProfileForm` is a `"use client"` component with local state. Feature 06 wired it to the database.
- **`profiles.id` is the PK and equals `auth.users.id`** — there is no separate `user_id` column. All queries and upserts use `.eq('id', user.id)` and `onConflict: 'id'`.
- **`education` is stored as a single `jsonb` column** — `{ degree, field, institution, year }`. The four form fields (`highestDegree`, `fieldOfStudy`, `institution`, `graduationYear`) are serialised into this object on save and deserialised on load.
- **`job_titles_seeking` and `preferred_locations` are `text[]`** — the form holds them as comma-separated strings; `saveProfile` splits on comma before writing; `page.tsx` joins with `', '` on read.
- **Completion % is calculated in `app/profile/page.tsx`**, not stored in the DB — the schema has only `is_complete boolean`. `calcCompletion()` in the page derives both the percentage and missing-field labels from the loaded `ProfileFormData`.
- **Resume upload is auto-upload** — fires immediately on file pick in `ResumeSection`; `uploadResume` server action uploads to `resumes/{uid}/resume.pdf` bucket and writes the URL back to `profiles.resume_pdf_url`.

---

## Notes

- Profile completion percentage and missing fields are hardcoded in `app/profile/page.tsx` for Feature 05. Feature 06 will derive these from real DB data and pass them as props.
