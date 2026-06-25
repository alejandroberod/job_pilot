# Memory — Feature 03 PostHog Initialization + Homepage fixes (complete)

Last updated: 2026-06-25

## What was built

### PostHog initialization (Feature 03 — complete + reviewed + all issues fixed)

- `app/posthog-identify.tsx` — async server component, calls `client.auth.getCurrentUser()`, renders `PostHogIdentifyClient`
- `app/posthog-identify-client.tsx` — `"use client"`, calls `posthog.identify(userId, { email })` in useEffect
- `lib/use-track-event.ts` — typed `TrackEventHooks`, all four project events ready to wire into future pages
- `app/layout.tsx` — `<PostHogIdentify />` added in its own `<Suspense>` block
- `app/providers.tsx` — refactored to call `initPostHog()` from `lib/posthog-client` (no more inline init)
- `lib/posthog-client.ts` — guards missing key with `console.warn`, no `!` assertion
- `lib/posthog-server.ts` — guards missing key with `console.warn`, falls back to empty string

### HowItWorks (Feature 01 gap — now complete)

- `components/homepage/HowItWorks.tsx` — 3-step section: "Set up your profile", "Search and match jobs", "Research and apply"
- `app/page.tsx` — `<HowItWorks />` added between `<Hero />` and `<Features />`

### Logout + posthog.reset() (Feature 03 gap — now complete)

- `actions/auth.ts` — `signOut()` Server Action added: calls `client.auth.signOut()`, `clearAuthCookies(cookieStore)`, then `redirect('/login')`
- `components/layout/LogoutButton.tsx` — `"use client"`, calls `posthog.reset()` then `signOut()` on click
- `components/layout/NavbarAuth.tsx` — async server component: returns `<LogoutButton />` for authenticated users, `<Link href="/login">Start for free</Link>` for guests
- `components/layout/Navbar.tsx` — hardcoded "Start for free" link replaced with `<Suspense><NavbarAuth /></Suspense>`

### Context updated
- `context/ui-registry.md` — HowItWorks, LogoutButton, NavbarAuth registered

## Decisions made

- **Canonical PostHog init in `lib/posthog-client.ts`** — `providers.tsx` calls `initPostHog()` from there. Never inline `posthog.init()` elsewhere.
- **Identity pattern: server → client handoff** — `PostHogIdentify` (server) fetches user via `getCurrentUser()`, passes `userId`/`email` as props to `PostHogIdentifyClient` (client) which calls `posthog.identify()`.
- **`posthog.reset()` fires client-side before the server redirect** — `LogoutButton` calls `posthog.reset()` first, then awaits the `signOut()` Server Action which clears cookies and redirects.
- **`clearAuthCookies` from `@insforge/sdk/ssr`** — confirmed exported at `ssr.d.ts:55`. Same API shape as `setAuthCookies`. Used in `signOut()` to wipe auth cookies server-side.
- **NavbarAuth uses same server→client pattern as PostHogIdentify** — async server component checks auth, client component handles interactive behavior.
- **`max-w-[1440px]` kept as-is** — Tailwind v4 suggests `max-w-360` but all existing components use `max-w-[1440px]`. Consistency takes precedence. Change all at once if desired.

## Problems solved

- **`auth.getUser()` does not exist on server client** — correct method is `auth.getCurrentUser()` (async, returns `{ data: { user }, error }`). `getUser()` is synchronous and browser-only (`SessionManager`).
- **Duplicate PostHog init** — `providers.tsx` was inlining `posthog.init()` independently. Fixed by importing `initPostHog()` from `lib/posthog-client`.

## Current state

- **Feature 01 Homepage: fully complete** — HowItWorks added, all five sections present
- **Feature 03 PostHog Initialization: fully complete** — init, pageview, identify, reset, all four events
- **No open review issues** — all items from the Feature 03 review are resolved
- `progress-tracker.md`: Feature 03 marked complete, next is Feature 04
- `ui-registry.md`: HowItWorks, LogoutButton, NavbarAuth registered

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

- **`max-w-[1440px]` vs `max-w-360`** — Tailwind v4 canonical form is `max-w-360`. All components currently use `max-w-[1440px]`. Decide whether to migrate all at once.
- **Production redirect URL** — `insforge.toml` only has `http://localhost:3000/api/auth/callback`. Add production URL before deploying.
- **No `/dashboard` page** — Stub at `app/dashboard/page.tsx` returns placeholder `<div>page</div>`. Expected — Feature 14 builds it.
