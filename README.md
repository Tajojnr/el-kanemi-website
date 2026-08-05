# El-Kanemi Website — Phase 1

Next.js + TypeScript + Tailwind scaffold. Matches the team roles/tasks doc.

## Getting started

```bash
npm install
cp .env.local.example .env.local   # fill in Supabase keys once Backend shares them
npm run dev
```

## Branch strategy

- `main` — protected, no direct pushes. All work lands via PR.
- One feature branch per section, named `frontend/<section>`:
  `frontend/homepage`, `frontend/our-story`, `frontend/leadership-legacy`,
  `frontend/academics`, `frontend/campus-life`, `frontend/alumni`,
  `frontend/admissions`, `frontend/news-events`, `frontend/contact`,
  `frontend/diploma`.
- Merge a section to `main` only after QA has checked it off the Deliverables
  checklist — not just when it looks visually finished.

## Build order

Matches the order Design is delivering mockups in:

1. Home (`/`) — includes 3D hero + prayer times widget
2. Our Story (`/our-story`)
3. Leadership & Legacy (`/leadership-legacy`)
4. Academics (`/academics`)
5. Campus Life (`/campus-life`)
6. Alumni (`/alumni`) — submission form, connects to Backend's `alumni_submissions` table
7. Admissions (`/admissions`)
8. News & Events (`/news-events`)
9. Contact (`/contact`) — form connects to Backend's `contact_inquiries` table
10. Diploma Programme intro (`/diploma`)

A section is only picked up for build once Design's **mobile version** is
ready — not just the desktop mockup.

## Structure

```
app/
  layout.tsx          shared root layout
  globals.css          Tailwind + brand CSS variables
  components/
    NavBar.tsx
    PrayerTimesWidget.tsx   client-side Aladhan API call, no backend involved
  page.tsx             Home
  our-story/page.tsx
  leadership-legacy/page.tsx
  academics/page.tsx
  campus-life/page.tsx
  alumni/page.tsx
  admissions/page.tsx
  news-events/page.tsx
  contact/page.tsx
  diploma/page.tsx
lib/
  supabase.ts          Supabase client + table name constants
tailwind.config.ts      brand palette tokens (emerald / gold / ink / cream)
```

## Brand tokens (already wired into Tailwind)

| Token     | Hex       | Tailwind class examples          |
|-----------|-----------|-----------------------------------|
| emerald   | `#0F5A42` | `bg-emerald`, `text-emerald`      |
| gold      | `#C9A03D` | `bg-gold`, `text-gold`            |
| ink       | `#080C0A` | `bg-ink`, `text-ink`              |
| cream     | `#F0EDE8` | `bg-cream`, `text-cream`          |

Fonts are placeholder stacks in `tailwind.config.ts` / `globals.css` — swap
in the real typefaces via `next/font` once Design confirms them, then update
`--font-display` / `--font-body` in one place.

## Things intentionally NOT built yet

- Real section layouts (each page is a labeled placeholder — build against
  Design's mockups as they land, in the order above).
- Alumni + Contact form logic (UI stubs only; wire up once Backend's table
  fields are confirmed).
- 3D hero content (Three.js/React Three Fiber deps are installed; keep it
  light enough to run on slower phones — test on an actual device, not just
  desktop, before marking a section done).
- Supabase project itself — this repo only reads `NEXT_PUBLIC_SUPABASE_URL`
  / `NEXT_PUBLIC_SUPABASE_ANON_KEY` from env, Backend provisions the project
  and shares keys securely, never through the repo.

## Handoff reminders

- Design → Frontend: mobile version done = ready for build, desktop alone isn't.
- Frontend → Backend: agree exact form fields before building form UI.
- Any role → QA: "done" = checked off the Deliverables checklist.
