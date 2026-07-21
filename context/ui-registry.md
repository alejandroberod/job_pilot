# UI Registry

Living document. Updated after every component is built. Read this before building any new component — match existing patterns exactly before inventing new ones.

---

## How to Use

Before building any component:

1. Check if a similar component already exists here
2. If yes — match its exact classes
3. If no — build it following ui-rules.md and ui-tokens.md, then add it here

After building any component — update this file with the component name, file path, and exact classes used.

---

## Components

### Navbar
**File:** `components/layout/Navbar.tsx`
```
bg-surface border-b border-border h-16 sticky top-0 z-50
max-w-[1440px] mx-auto px-6 flex items-center justify-between
Logo: Image 36×36 + text-[19px] font-bold text-text-darkest
Nav links: text-sm font-medium text-text-dark hover:text-accent
CTA button: px-4 py-2 bg-overlay text-white rounded-md
```

### Footer
**File:** `components/layout/Footer.tsx`
```
bg-surface border-t border-border py-8
max-w-[1440px] mx-auto px-6 flex items-center justify-between
Logo: same as Navbar
Nav links: text-sm font-medium text-text-secondary hover:text-text-primary
```

### Hero
**File:** `components/homepage/Hero.tsx`
```
pt-20 — background: linear-gradient(180deg, var(--color-accent-light) 0%, var(--color-surface) 65%)
Heading: text-[52px] font-bold text-text-primary leading-[1.15] tracking-tight max-w-2xl
Subtitle: text-base text-text-secondary leading-6 max-w-[480px]
Primary button: px-5 py-2.5 bg-overlay text-white rounded-md
Secondary button: px-5 py-2.5 bg-surface border border-border text-text-primary rounded-md
Dashboard preview: rounded-2xl border border-border shadow-xl overflow-hidden
```

### Features
**File:** `components/homepage/Features.tsx`
```
bg-background py-24
Section grid: grid grid-cols-2 gap-20 items-center
Section heading: text-[32px] font-semibold text-text-primary leading-tight
Feature item title: text-sm font-semibold text-text-primary
Feature item desc: text-sm text-text-secondary leading-5
Screenshot card: rounded-2xl border border-border shadow-lg overflow-hidden
```

### Testimonial
**File:** `components/homepage/Testimonial.tsx`
```
bg-surface-secondary py-24
Quote: text-2xl font-medium text-text-primary leading-9 max-w-2xl mx-auto text-center
Avatar: Image 48×48 rounded-full
Name: text-sm font-semibold text-text-primary
Role: text-xs text-text-muted
```

### CtaBanner
**File:** `components/homepage/CtaBanner.tsx`
```
py-24 — background: linear-gradient(125deg, var(--color-accent-dark) 0%, var(--color-accent) 55%, var(--color-accent-light) 100%)
Heading: text-[40px] font-bold text-white leading-tight max-w-lg
Subtitle: text-base text-white/80 max-w-md
Primary button: px-6 py-3 bg-white text-text-darkest font-semibold rounded-md
Secondary button: px-6 py-3 text-white border border-white/40 rounded-md
```

### HowItWorks
**File:** `components/homepage/HowItWorks.tsx`
```
bg-surface py-24
Section label: text-sm font-medium text-accent mb-3
Heading: text-[32px] font-semibold text-text-primary leading-tight
Subtitle: text-sm text-text-secondary max-w-md mx-auto leading-6
Step grid: grid grid-cols-3 gap-8
Step number badge: w-10 h-10 rounded-full bg-accent-light flex items-center justify-center
Step number text: text-sm font-semibold text-accent
Step title: text-sm font-semibold text-text-primary
Step description: text-sm text-text-secondary leading-6
```

### LogoutButton
**File:** `components/layout/LogoutButton.tsx`
```
text-sm font-medium text-text-dark hover:text-accent transition-colors cursor-pointer
```
Calls posthog.reset() before invoking the signOut Server Action. Styled to match nav link inactive state.

### NavbarAuth
**File:** `components/layout/NavbarAuth.tsx`
```
Server component — renders LogoutButton for authenticated users, "Start for free" Link for guests
Wrapped in Suspense in Navbar with fallback: w-24 h-9 rounded-md bg-overlay/20 animate-pulse
```

### Auth Page Shell
**File:** `app/(auth)/login/page.tsx`
Last updated: 2026-06-08

| Property         | Class                                          |
| ---------------- | ---------------------------------------------- |
| Page background  | `bg-background`                                |
| Card background  | `bg-surface`                                   |
| Card border      | `border border-border`                         |
| Card radius      | `rounded-2xl`                                  |
| Card padding     | `p-8`                                          |
| Card shadow      | `shadow-sm`                                    |
| Heading          | `text-2xl font-semibold text-text-primary text-center` |
| Subtitle         | `text-sm text-text-secondary text-center`      |
| Button gap       | `gap-3` between icon and label                 |
| Back link        | `text-xs text-text-muted hover:text-text-primary transition-colors` |

**Pattern notes:**
Any future auth page (e.g. forgot password, email verify) must use this same shell: `min-h-screen bg-background flex items-center justify-center p-4` wrapping a `max-w-sm` container. Card is always `rounded-2xl p-8 shadow-sm`. Logo block is identical to Navbar (36×36 image + `text-[19px] font-bold text-text-darkest`).

---

### OAuth Button
**File:** `app/(auth)/login/page.tsx`
Last updated: 2026-06-08

| Property      | Class                                                                                               |
| ------------- | --------------------------------------------------------------------------------------------------- |
| Background    | `bg-surface`                                                                                        |
| Border        | `border border-border`                                                                              |
| Radius        | `rounded-md`                                                                                        |
| Padding       | `px-4 py-2.5`                                                                                       |
| Text          | `text-sm font-medium text-text-primary`                                                             |
| Icon size     | 18×18 inline SVG                                                                                    |
| Icon gap      | `gap-3`                                                                                             |
| Hover state   | `hover:bg-surface-secondary`                                                                        |
| Transition    | `transition-colors`                                                                                 |
| Full width    | `w-full flex items-center justify-center`                                                           |

**Pattern notes:**
OAuth buttons are always outlined (not filled). `bg-surface` + `border-border` — never `bg-accent`. Provider icon is 18×18 inline SVG at the left with `gap-3` before the label. Buttons are wrapped in `<form action={serverAction}>` for progressive enhancement. Stack multiple OAuth buttons with `gap-3` between them.

---

### NavLinks
**File:** `components/layout/NavLinks.tsx`
```
"use client" — usePathname for active detection
Active link: text-accent
Inactive link: text-text-dark hover:text-accent transition-colors
Gap between links: gap-8
```

### ProfileAttentionBanner
**File:** `components/profile/ProfileAttentionBanner.tsx`
```
Card: bg-surface border border-border rounded-2xl p-6 shadow-sm flex items-center justify-between gap-6
Warning icon: inline SVG, stroke var(--color-warning)
Title: text-sm font-semibold text-text-primary
Subtitle: text-sm text-text-secondary max-w-lg
Missing field tags: bg-error text-error-foreground px-2.5 py-0.5 rounded-full text-xs font-semibold
Completion ring: SVG viewBox="0 0 100 100" w-20 h-20, -rotate-90, r=38
Ring track: stroke var(--color-border) strokeWidth="9"
Ring fill: stroke var(--color-error) strokeWidth="9" strokeLinecap="round"
Percentage text: absolute inset-0 flex items-center justify-center text-base font-semibold text-text-primary
```

### ResumeSection
**File:** `components/profile/ResumeSection.tsx`
```
"use client" — drag-and-drop state
Card: bg-surface border border-border rounded-2xl p-6 shadow-sm
Title: text-base font-semibold text-text-primary
Subtitle: mt-1 text-sm text-text-secondary
Drop zone: border-2 border-dashed rounded-xl p-10 flex flex-col items-center gap-2 cursor-pointer
Drop zone idle: border-border hover:border-accent/50
Drop zone active: border-accent bg-accent-muted
Upload icon: UploadCloud w-10 h-10 text-text-muted
Drop text: text-sm font-medium text-text-primary
Sub-text: text-xs text-text-muted
Select Resume btn: secondary style (bg-surface border border-border)
Footer: mt-4 pt-4 border-t border-border flex items-center justify-between
Generate button: bg-accent text-accent-foreground px-4 py-2 rounded-md text-sm font-medium
```

### ProfileForm
**File:** `components/profile/ProfileForm.tsx`
```
"use client" — full form state (all fields + tag arrays + work experience array)
Card: bg-surface border border-border rounded-2xl p-6 shadow-sm
Section divider: my-6 border-t border-border
Field label: text-xs font-medium text-text-secondary uppercase tracking-wide mb-1.5
Section title: text-sm font-semibold text-text-primary mb-4
Input: px-3 py-2 border border-border rounded-md text-sm focus:ring-1 ring-accent
Select: same as input + appearance-none + custom chevron SVG overlay (absolute right-3)
Tag container: flex-1 flex items-center gap-2 flex-wrap border border-border rounded-md px-3 py-2 min-h-[42px] focus-within:ring-1 ring-accent
Tag pill: px-2 py-0.5 bg-accent-light text-accent text-xs font-medium rounded-full + X button
Add button (tags): secondary style bg-surface border border-border
Work experience row: grid grid-cols-2 gap-4
Checkbox label: flex items-center gap-2 text-xs text-text-secondary accent-accent
Textarea: same as input + resize-none
Save button: mt-8 w-full py-3 bg-accent text-accent-foreground rounded-md text-sm font-medium
```

### ResumePDF
**File:** `components/pdf/ResumePDF.tsx`
```
Server-only @react-pdf/renderer component — no "use client"
Page: A4, Helvetica font, paddingHorizontal 48, paddingVertical 40
Header: name (22px bold) + contact row (9px muted dots separator)
Section heading: 9px bold uppercase, letterSpacing 1, color accent #7C5CFC, 0.5px bottom border
Summary: 10px body text, lineHeight 1.5
Experience entry: title (bold) + company below, dates right-aligned, bullets with purple dot
Skill tags: 9px, bg #F3F0FF (accent-light), borderRadius 4, paddingHorizontal 7
Education: degree + field (bold), institution + year (muted)
Sections omitted when no data (no work experience → skip; no skills → skip; no education → skip)
```

### Inline Error Banner
**File:** `app/(auth)/login/page.tsx`
Last updated: 2026-06-08

| Property   | Class                                                      |
| ---------- | ---------------------------------------------------------- |
| Background | `bg-error/10`                                              |
| Border     | `border border-error/20`                                   |
| Radius     | `rounded-md`                                               |
| Padding    | `px-4 py-3`                                                |
| Text       | `text-sm text-error text-center`                           |

**Pattern notes:**
Used for auth-level errors surfaced via URL `?error=` params. For form field errors (future profile/job forms), use inline field-level text instead. Error text always comes from a keyed `ERROR_MESSAGES` map — never render raw query param values.
