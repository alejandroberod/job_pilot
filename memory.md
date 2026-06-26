# Memory — Feature 04 Database Schema (complete)

Last updated: 2026-06-26

## What was built

### Database Schema (Feature 04 — complete)

- `migrations/20260626144744_feature-04-database-schema.sql` — single migration file, applied successfully via `npx @insforge/cli db migrations up --all`
- **4 tables created:** `profiles`, `agent_runs`, `jobs`, `agent_logs` — full column spec from `architecture.md`
- **2 triggers created:**
  - `profiles_set_updated_at` — `BEFORE UPDATE` on `profiles`, auto-sets `updated_at = now()`
  - `on_auth_user_created` — `AFTER INSERT ON auth.users`, auto-inserts minimal profile row (`id`, `email`, `created_at`, `updated_at`) on registration. Lives in `auth` schema so not visible in `db triggers` output — this is expected.
- **16 RLS policies** — 4 per table (SELECT / INSERT / UPDATE / DELETE), all scoped to `auth.uid()`. `profiles` uses `id = auth.uid()`; `agent_runs`, `jobs`, `agent_logs` use `user_id = auth.uid()`
- **`resumes` storage bucket** — created private (no public access) via `npx @insforge/cli storage create-bucket resumes --private`
- `context/progress-tracker.md` — Feature 04 marked complete, next is Feature 05

## Decisions made

- **Schema via CLI migrations** — applied with `db migrations up --all`. Migration file is the source of truth. Future schema changes use the same migrations workflow.
- **Auto-create profile on registration** — `on_auth_user_created` trigger on `auth.users` inserts a minimal profile row immediately on user signup. This prevents FK violations if a user reaches Find Jobs or any agent feature before completing their profile page.
- **`updated_at` automated via trigger** — `profiles_set_updated_at` keeps `updated_at` current automatically. Server Actions do not need to set it manually.
- **FK chain** — `profiles.id` → `auth.users(id)`. `agent_runs.user_id` and `jobs.user_id` → `profiles(id)`. `jobs.run_id` → `agent_runs(id)` (nullable). `agent_logs.job_id` → `jobs(id)` (nullable). A profile row always exists before any agent run or job can be inserted.

## Problems solved

None — clean migration, no issues.

## Current state

- **Feature 01 Homepage: complete**
- **Feature 02 Auth: complete**
- **Feature 03 PostHog Initialization: complete**
- **Feature 04 Database Schema: complete** — all 4 tables, triggers, RLS, and resumes bucket live in the InsForge backend
- `progress-tracker.md`: Feature 04 marked complete, next is Feature 05
- No open issues

## Next session starts with

**Feature 05 — Profile Page Full UI** (build-plan.md step 05). Pure UI with mock data — no save logic yet.

Run `/architect` before building. The UI spec in `build-plan.md` is detailed:
- Profile needs attention banner (completion % ring + missing field tags)
- Resume section (drag-and-drop upload area)
- Profile Information form — Personal Info, Professional Info, Work Experience (up to 3 roles), Education, Job Preferences sections
- Save Profile button at bottom

## Open questions

- **`max-w-[1440px]` vs `max-w-360`** — Tailwind v4 canonical form is `max-w-360`. All components currently use `max-w-[1440px]`. Decide whether to migrate all at once.
- **Production redirect URL** — `insforge.toml` only has `http://localhost:3000/api/auth/callback`. Add production URL before deploying.
- **No `/dashboard` page** — Stub at `app/dashboard/page.tsx` returns placeholder `<div>page</div>`. Expected — Feature 14 builds it.
