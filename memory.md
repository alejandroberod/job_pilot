# Memory — Feature 03 PostHog Initialization (complete + reviewed)

Last updated: 2026-06-25

## What was built

### app/posthog-identify.tsx — created
- Async server component
- Calls `client.auth.getCurrentUser()` (the correct async method — see Problems Solved)
- If user present, renders `PostHogIdentifyClient` passing `userId` and `email`
- `catch (error)` logs `console.error("[PostHogIdentify]", error)` before returning null

### app/posthog-identify-client.tsx — created
- `"use client"` component
- Calls `posthog.identify(userId, { email })` inside `useEffect` once PostHog instance is ready
- Fires on every page load — PostHog deduplicates repeated identify calls internally

### lib/use-track-event.ts — created
- `"use client"` hook
- Declares explicit `TrackEventHooks` return type
- Exposes all four project-defined events:
  - `jobSearchStarted(userId, jobTitle, location)` → `job_search_started`
  - `jobFound(userId, source, matchScore)` → `job_found`
  - `profileCompleted(userId)` → `profile_completed`
  - `companyResearched(userId, jobId, company)` → `company_researched`
- Safe: uses optional chaining on posthog instance

### app/layout.tsx — updated
- Added `<PostHogIdentify />` wrapped in its own `<Suspense>` block alongside `<PostHogPageView />`

### app/providers.tsx — refactored
- Removed inline `posthog.init()` call
- Now imports `initPostHog` and `posthog` from `@/lib/posthog-client`
- Single canonical init source

### lib/posthog-client.ts — updated
- Guards against missing `NEXT_PUBLIC_POSTHOG_KEY` with `console.warn` and early return
- No more non-null assertion (`!`)

### lib/posthog-server.ts — updated
- Guards against missing `NEXT_PUBLIC_POSTHOG_KEY` with `console.warn`
- Falls back to empty string key instead of asserting with `!`

## Decisions made

- **Canonical PostHog init lives in `lib/posthog-client.ts`** — `providers.tsx` calls `initPostHog()` from there. Never inline `posthog.init()` anywhere else.
- **Identity pattern: server → client handoff** — `PostHogIdentify` (server) calls `getCurrentUser()` server-side, passes `userId`/`email` as props to `PostHogIdentifyClient` (client) which calls `posthog.identify()`. Avoids a redundant client-side auth request.
- **`posthog.reset()` deferred** — No logout flow exists yet. Must be added to the logout Server Action when it is built.
- **`useTrackEvent` lives in `lib/`** — Architecture has no `hooks/` folder; the hook is a thin PostHog wrapper that belongs alongside other lib utilities.

## Problems solved

- **`auth.getUser()` does not exist on the server client** — TypeScript error `Property 'getUser' does not exist on type 'Auth'`. The correct method is `auth.getCurrentUser()` — async, returns `{ data: { user: UserSchema | null }, error }`. `getUser()` is on `SessionManager` (in-memory, browser only).
- **Duplicate PostHog init** — `providers.tsx` was calling `posthog.init()` independently of `lib/posthog-client.ts`, making the lib file dead code. Fixed by importing `initPostHog()` from the lib.

## Current state

- **Feature 03 PostHog Initialization: complete** — implemented, reviewed, and all review issues resolved
- PostHog browser client initialized and wrapping the entire app
- Pageview tracking (`$pageview`) active on every route change
- User identity tracking active on every authenticated page load
- All four project events wired and ready in `useTrackEvent()` — will be called from Find Jobs, Profile, and Job Details pages when those are built
- Server-side PostHog client (`getPostHogServer()`) ready for API routes
- `progress-tracker.md` updated: Feature 03 marked complete, next is Feature 04

## Next session starts with

**Feature 04 — Database Schema** (build-plan.md step 04). Use the `insforge-cli` skill before touching any SQL.

Create in this order:
1. `profiles` table — all columns from `architecture.md`
2. `agent_runs` table
3. `jobs` table — include `company_research jsonb` column and all structured fields
4. `agent_logs` table
5. `resumes` storage bucket — authenticated access only
6. RLS policies on all four tables — always filter by `user_id`

## Open questions

- **`posthog.reset()` on logout** — Must be added when a logout action/button is built. Reminder: call `posthog.reset()` inside the logout Server Action or handler.
- **HowItWorks.tsx** — Listed in `architecture.md` but skipped in Feature 01. Confirm with user whether to build it or remove it from the architecture doc.
- **Production redirect URL** — `insforge.toml` only has `http://localhost:3000/api/auth/callback`. Add production URL before deploying.
- **No `/dashboard` page** — Stub at `app/dashboard/page.tsx` returns placeholder `<div>page</div>`. Expected — Feature 14 builds it.
