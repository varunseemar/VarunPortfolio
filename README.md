# Developer Portfolio — React + Three.js + Tailwind

A fast, animated, fully responsive developer portfolio with a custom 3D hero (a little Spartan who walks in, codes through MERN → Java → C++ → deploy, celebrates with his axe, rests, and loops), an interactive 3D skills globe with **real brand logos**, an auto-playing **projects carousel** powered by your GitHub repos, a recruiter-focused About section (impact stats, domain range, and an "AI era" highlight), scroll-reveal animations, and a fully-designed day/night theme.

Built to be **easy to edit and reuse as a template** — almost everything you'd want to change lives in a handful of plain config files under `src/data/`. You rarely need to touch component or 3D code.

> **New here / reusing this as a template?** Jump straight to **[EDITING.md](EDITING.md)** — it has step-by-step instructions for every section.

---

## Tech stack

- **Vite + React** — build tooling and UI
- **Tailwind CSS** — styling, theming, responsiveness
- **Framer Motion** — scroll-reveal + entrance animations (and the beating-heart footer)
- **React Three Fiber + Three.js** — the 3D hero scene and skills globe
- **GitHub REST API** — pulls live details for featured projects at build time
- **Simple Icons** (CC0) — the real technology logos on the skills globe

## Features

- Custom 3D hero animation that loops a full "code → ship → celebrate → rest" story
  - **Laptop/desktop only** — on tablet and mobile the heavy 3D canvas is hidden and the text is centered instead
  - A single **Download Resume** call-to-action (PDF or Word, drop-in replaceable)
- Interactive **skills globe** — drag to spin (auto-rotates again after a few seconds), showing **real brand logos** with labels that wrap and stay readable in both themes
- **Projects carousel** — auto-advances every 7s (pauses on hover), arrows on each side, dots that auto-match the number of projects; each card has a **Code** (GitHub) and **Live** (demo) button. Project data is pulled from your real GitHub repos — you just pick which ones.
- **Recruiter-focused About** — a value-pitch headline, hard-number impact stats, a "range across domains" block, an **"Engineering in the AI era"** highlight panel, and capability pillars
- **Day/night theme** with both modes fully designed — every surface, accent, the 3D floor, and the globe tiles recolor; defaults to dark on first visit and remembers the visitor's choice after that
- Scroll-triggered reveal animations that respect `prefers-reduced-motion`
- Clean URLs — clicking a nav link smooth-scrolls **without** writing `#section` to the address bar
- Responsive from mobile to desktop

---

## Running locally

You need Node.js 18+.

```bash
npm install      # install dependencies
npm run dev      # start the dev server (prints a localhost URL)
```

Open the URL it prints. Edits hot-reload.

## Building

```bash
npm run build    # fetches GitHub data, then builds into dist/
npm run preview  # preview the production build locally
```

`npm run build` automatically runs `fetch-github.mjs` first (the `prebuild` step), which reads your featured repo list and writes their live details to `src/data/github-data.json`.

---

## Deploying

The one setting that matters is **`base` in `vite.config.js`** — it must match the URL your site is served from:

| Your site lives at… | Set `base` to |
|---|---|
| A custom domain (e.g. `yoursite.com`) | `"/"` |
| A GitHub **user** site (`username.github.io`) | `"/"` |
| A GitHub **project** site (`username.github.io/repo/`) | `"/repo/"` |

If your styles/scripts 404 after deploy, this is almost always why.

**Deploy options:**
- **GitHub Actions** — push to `main`, then **Settings → Pages → Source → GitHub Actions**. The included `.github/workflows/deploy.yml` builds and deploys on every push.
- **Manual** — `npm run deploy` builds and pushes `dist/` to a `gh-pages` branch, then set **Settings → Pages → Source → Deploy from branch → gh-pages**.

---

## Where things live — which file to edit for each section

```
src/
  data/              ← EDIT THESE — almost all your content
    profile.js         identity, hero, the ENTIRE About section, contact, socials, resume, GitHub username
    experience.js      work history, certifications, education
    skills.js          skills shown on the globe (grouped by category)
    projects.js        which GitHub repos to feature (+ titles, blurbs, demo links)
    github-data.json   auto-generated at build time (don't edit by hand)
  components/
    skillIcons.jsx     brand colors + real logo paths for each skill
    Hero, About, Skills, Experience, Projects, Contact, Nav, HeroScene, SkillGlobe …
  index.css            the two theme palettes (day + night design tokens)
  App.jsx              section order + the footer
public/                your resume file (and any project cover images) live here
fetch-github.mjs       build-time GitHub fetch (runs automatically)
vite.config.js         the `base` path setting for deployment
```

| Page section | Edit this file |
|---|---|
| Hero (name, title, resume button) | `src/data/profile.js` (+ `public/` for the resume file) |
| About (pitch, stats, domains, AI panel, pillars) | `src/data/profile.js` |
| Skills globe | `src/data/skills.js` (+ `src/components/skillIcons.jsx` for logos/colors) |
| Experience / certifications / education | `src/data/experience.js` |
| Projects carousel | `src/data/projects.js` |
| Contact (email, phone, socials, location) | `src/data/profile.js` |
| Footer | `src/App.jsx` |
| Theme colors | `src/index.css` |
| Section order | `src/App.jsx` + `src/components/Nav.jsx` |
| Deploy URL path | `vite.config.js` (`base`) |

**For detailed, explained steps for every one of these, see [EDITING.md](EDITING.md).**

---

## Using this as a template

You're welcome to reuse this for your own portfolio. The structure, animations, carousel, and theming all carry over — you only swap content. The short version:

1. Edit `src/data/profile.js` — your name, title, About content, contact, socials, and `githubUsername`.
2. Edit `src/data/experience.js` and `src/data/skills.js`.
3. Edit `src/data/projects.js` — the GitHub repos you want featured.
4. Drop your resume into `public/` and set `resumeFile` in `profile.js`.
5. Set `base` in `vite.config.js` to match where you'll deploy.
6. (Optional) Recolor in `src/index.css`.

Every step is explained in detail in **[EDITING.md](EDITING.md)**.

---

## Credits

The 3D Spartan is a stylized character built from Three.js primitives. Technology logos from [Simple Icons](https://simpleicons.org). Fonts: Space Grotesk, Inter, JetBrains Mono.
