# Rajesh K — Portfolio

Personal portfolio site. Built with **Vite + React 19 + TypeScript + Tailwind CSS v4 + shadcn/ui**.
Fully responsive (phone, tablet, desktop), keyboard accessible, and respects "reduce motion" settings.

All the words on the site live in `src/data/`. You can update your projects, jobs or skills without touching a single component.

---

## Quick start

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview    # serve the production build locally
npm run lint       # oxlint
```

Requires Node 20.19+ (or 22.12+).

---

## Before you deploy (checklist)

| What | Where |
| --- | --- |
| Your real email | `src/data/site.data.ts` → `email` |
| GitHub and Medium URLs | `src/data/site.data.ts` → `socials`, and `src/data/skills.data.ts` → `writing.href` |
| Project GitHub links | `src/data/projects.data.ts` → each `link.href` |
| Cognifyz internship line | `src/data/experience.data.ts` |
| Résumé PDF | put it at `public/resume.pdf` |
| Profile photo (optional) | put it at `public/profile.jpg`, then set `photoUrl: '/profile.jpg'` in `site.data.ts`. Without it, the card shows your initials. |
| Link preview image (optional) | `public/og-image.png`, 1200×630. Shown when the link is shared on LinkedIn or WhatsApp. |
| Page title and description | `index.html` |

Search the project for `your-username` and `you@example.com` to find every placeholder.

---

## Folder structure

```
.
├── index.html                  # Page title, SEO and link-preview meta tags
├── components.json             # shadcn/ui config (lets `npx shadcn add ...` work)
├── vite.config.ts              # Vite + Tailwind plugin + "@" path alias
├── public/                     # Files served as-is: favicon, resume.pdf, profile.jpg, og-image.png
└── src/
    ├── main.tsx                # Entry point: fonts, global CSS, renders <App />
    ├── App.tsx                 # The page: which sections appear, and in what order
    ├── index.css               # Tailwind + design tokens (colours, fonts, radius)
    │
    ├── data/                   # ✏️  ALL SITE CONTENT. Edit these to change the text.
    │   ├── index.ts            #     Re-exports everything: import { site } from '@/data'
    │   ├── site.data.ts        #     Name, role, email, résumé, photo, social links
    │   ├── navigation.data.ts  #     Top nav links
    │   ├── hero.data.ts        #     Headline, intro, buttons, "at a glance" card rows
    │   ├── stack.data.ts       #     "Daily tools" strip
    │   ├── projects.data.ts    #     Selected work cards
    │   ├── experience.data.ts  #     Jobs, newest first
    │   ├── skills.data.ts      #     Skill groups, education, certifications, writing
    │   └── contact.data.ts     #     Contact panel and footer text
    │
    ├── types/
    │   └── index.ts            # TypeScript shapes for every data file
    │
    ├── sections/               # One folder per page section. Each takes data as props.
    │   ├── index.ts
    │   ├── hero/               #     hero.tsx, profile-card.tsx
    │   ├── stack-strip.tsx
    │   ├── work/               #     work.tsx, project-card.tsx
    │   ├── experience/         #     experience.tsx, experience-item.tsx
    │   ├── skills/             #     skills.tsx
    │   └── contact/            #     contact.tsx
    │
    ├── components/
    │   ├── ui/                 # shadcn/ui primitives: button, badge, card, sheet, separator
    │   ├── layout/             # Page frame: navbar, mobile-nav, footer, container, section, skip-link
    │   ├── common/             # Reusable building blocks:
    │   │                       #   section-heading, reveal (fade-in on scroll), status-badge,
    │   │                       #   copy-email-button, social-links, flow-diagram
    │   └── icons/              # LinkedIn, GitHub, Medium icons
    │
    ├── hooks/                  # use-active-section, use-scrolled, use-copy-to-clipboard,
    │                           # use-local-time, use-in-view
    └── lib/
        └── utils.ts            # cn() helper for merging Tailwind classes
```

**How the pieces fit:** `data/` holds the content → `App.tsx` passes it to `sections/` → sections are built from `components/`. Components never import data directly, so any of them can be reused with different content.

---

## Common edits

### Change any text
Open the matching file in `src/data/` and edit the string. TypeScript will flag a typo in a field name.

### Add a project
In `src/data/projects.data.ts`, copy one object in the `projects` array and change it:

```ts
{
  id: 'job-tracker',                    // unique
  title: 'Job application tracker',
  status: 'Live',
  description: 'What it does and why, in two sentences.',
  tags: ['React', 'Supabase', 'Vercel'],
  flow: ['Add job', 'Track status', 'Weekly email'],   // the little diagram
  link: { label: 'Visit live site', href: 'https://...' },
  tint: 'mint',                         // 'indigo' | 'mint' | 'peach' | 'sky'
},
```

To add a new tint colour, add it to the `ProjectTint` type in `src/types/index.ts` and to the `tints` map in `src/sections/work/project-card.tsx`.

### Add a job
Add an object at the **top** of `jobs` in `src/data/experience.data.ts`. Move `current: true` to the new job so it gets the "Now" badge.

### Change colours or fonts
Edit the variables at the top of `src/index.css`. For example, `--brand` is the indigo accent and `--background` is the page grey. Every component reads from these.

### Add a new section (e.g. "Writing" or "Testimonials")
1. **Types:** add an interface in `src/types/index.ts`.
2. **Data:** create `src/data/writing.data.ts` with a `SectionMeta` (`id`, `title`, `description`) and the content, then export it from `src/data/index.ts`.
3. **Component:** create `src/sections/writing/writing.tsx` and wrap its content in `<Section meta={...}>`. That gives you the anchor, heading and fade-in for free.
4. **Page:** place `<Writing ... />` in `src/App.tsx`.
5. **Nav (optional):** add `{ id: 'writing', label: 'Writing' }` to `navigation.data.ts`. Active highlighting works automatically.

### Add more shadcn/ui components
```bash
npx shadcn@latest add tooltip    # or dialog, tabs, accordion, ...
```
They land in `src/components/ui/` and pick up the site colours automatically.

---

## Deploy to Vercel

1. Push this folder to a GitHub repo.
2. On vercel.com → **Add New → Project** → import the repo.
3. Vercel detects Vite. Keep the defaults (build `npm run build`, output `dist`) and click **Deploy**.

Every push to `main` redeploys. To use a custom domain, add it under **Project → Settings → Domains**.

---

## What's built in

- **Responsive** from 320px phones to wide desktops. The nav collapses into a menu on phones.
- **Navigation:** the nav highlights the section in view, firms up on scroll, and has a "Back to top" link.
- **One-click copy email** with "Copied" feedback (announced to screen readers).
- **Live local time** in the profile card (time zone set in `site.data.ts`).
- **Gentle fade-in** as sections scroll into view. Turned off for users who prefer reduced motion.
- **Accessibility:** "Skip to content" link, visible keyboard focus, labelled icon buttons, semantic headings and lists.
- **SEO and link previews:** meta and Open Graph tags in `index.html`.
- **Self-hosted fonts** (Inter and Bricolage Grotesque via Fontsource). No Google Fonts request.
