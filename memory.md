# Memory — Homepage (Feature 01)

Last updated: 2026-06-07

## What was built

### app/layout.tsx — updated
- Replaced Geist fonts with Inter via `next/font/google`
- Variable set to `--font-sans` (matches the `@theme` token already in globals.css)
- Updated metadata: title "JobPilot — AI-Powered Job Search"
- Applied `inter.variable` to `<html>` tag, removed Geist variable classes

### components/layout/Navbar.tsx — created
- Sticky top navbar, white bg, border-bottom
- Logo: `public/logo.png` (36×36) + "jobpilot" text
- Three nav links: Dashboard, Find Jobs, Profile — all link to their respective routes
- "Start for free" CTA button linking to `/login` — dark (`bg-overlay`) style

### components/layout/Footer.tsx — created
- Same logo pattern as Navbar
- Nav links: Dashboard, Find Jobs, Profile (text-secondary style)

### components/homepage/Hero.tsx — created
- Light purple-to-white vertical gradient background (`accent-light` → `surface` at 65%)
- Heading: "Job hunting is hard. Your tools shouldn't be." at 52px
- Subtitle paragraph
- Two buttons: "Get Started" (`bg-overlay`, dark) → `/login` | "Find Your First Match" (outlined) → `/find-jobs`
- Full-width dashboard screenshot card: `public/images/dashboard-demo.png` in rounded card with shadow

### components/homepage/Features.tsx — created
- Two alternating two-column sections on `bg-background`
- Row 1: "Manage Your Job Search With Ease" — text left, `public/images/jobs-lists.png` right — 3 feature bullets
- Row 2: "Apply With More Confidence, Every Time" — `public/images/agnet-log.png` left, paragraphs right
- Screenshots in `rounded-2xl border border-border shadow-lg` cards

### components/homepage/Testimonial.tsx — created
- `bg-surface-secondary` section
- Quote, `public/images/user-icon.png` (48×48 rounded-full), name + role

### components/homepage/CtaBanner.tsx — created
- 3-stop diagonal gradient: `accent-dark` (0%) → `accent` (55%) → `accent-light` (100%) at 125deg
- "Your next job search can feel a lot less overwhelming"
- "Get Started" white button → `/login` | "Find Your First Match" outlined → `/find-jobs`

### app/page.tsx — updated
- Replaced placeholder with full page assembly: Navbar + Hero + Features + Testimonial + CtaBanner + Footer

## Decisions made

- **No shadcn/ui or lucide-react installed yet** — homepage built with pure Tailwind + design tokens. These will be needed from Feature 05 (Profile Page) onward when interactive components are required.
- **Dark buttons use `bg-overlay` (#111827)** — not `bg-accent`. The primary CTA style on the homepage is dark/navy, not purple. Purple (`bg-accent`) is reserved for in-app interactive elements.
- **CTA gradient uses 3 stops** — `accent-dark → accent → accent-light` at 125deg. Single-stop `accent → accent-dark` was too subtle and didn't match the design.
- **Hero background uses inline `style` prop** — Tailwind v4 doesn't have a built-in gradient utility that references CSS variables, so inline style with `var(--color-*)` references is the correct approach for gradients.
- **All components are Server Components** — no `"use client"` needed for the homepage, everything is static markup.
- **HowItWorks.tsx not created** — the design doesn't show a "How It Works" section. Architecture.md lists it but it's not in the landing-page.png design. Created Testimonial.tsx and CtaBanner.tsx instead.

## Problems solved

- **Inter font variable**: `layout.tsx` was using Geist. Changed to Inter with `variable: "--font-sans"` which plugs into the existing `@theme` token in globals.css — no config change needed.
- **Hero background**: First implementation used `bg-surface` (white). Design clearly shows a light lavender gradient. Fixed to `linear-gradient(180deg, var(--color-accent-light) 0%, var(--color-surface) 65%)`.
- **CTA gradient**: First implementation used nearly identical purple shades (`accent` → `accent-dark`), gradient was invisible. Fixed to 3-stop spanning `accent-dark` → `accent` → `accent-light` which gives the visible blue-to-lavender shift matching the design.

## Current state

- **Feature 01 Homepage: complete** — all sections built, design matched, TypeScript clean.
- No logic wired — all links are static (`/login`, `/find-jobs`, `/dashboard`, `/profile`). These will be functional once auth and routing are built.
- No packages installed beyond the initial scaffold (next, react, react-dom, tailwindcss). No shadcn/ui, no lucide-react, no InsForge client yet.
- globals.css has all design tokens correctly defined — no changes needed there.
- ui-registry.md is populated with all 6 homepage components and their exact classes.

## Next session starts with

**Feature 02 — Auth** (build-plan.md step 02):
- Login page UI: `/app/(auth)/login/page.tsx` — Google OAuth button + GitHub OAuth button
- OAuth callback handler: `/app/(auth)/callback/page.tsx`
- Middleware: `middleware.ts` — protect `/dashboard`, `/profile`, `/find-jobs`, `/find-jobs/[id]`
- InsForge client setup: `lib/insforge-client.ts` + `lib/insforge-server.ts`
- After login → redirect to `/dashboard`

Before building auth, check AGENTS.md for an installed InsForge skill and read `context/library-docs.md` InsForge section.

## Open questions

- The `HowItWorks.tsx` file listed in architecture.md was not created because it doesn't appear in the landing page design. Confirm with user if it's needed or if the architecture listing should be updated.
- `public/images/user-icon.png` is used in Testimonial — confirm this image contains a real person's photo or if it should be replaced with a generated avatar before demo.
