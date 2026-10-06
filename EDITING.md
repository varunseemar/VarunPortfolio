# Editing Guide

This portfolio is built to be reused. Almost all your content lives in a few plain files under **`src/data/`** plus **`src/index.css`** for colors — you rarely need to touch component or 3D code.

Each section below is self-contained: find the part of the page you want to change and follow the steps.

**After any edit:** if `npm run dev` is running, the page updates automatically. To publish: commit and push (GitHub Actions auto-deploys) or run `npm run deploy`.

Note: changes to `vite.config.js` (the `base` path) are the one exception — you need to stop and restart `npm run dev` for those.

---

## 0. Reusing this as a template — the checklist

If you're starting from this template, do these in order. Each links to the detailed section below.

1. **Identity & hero** → [Section 1](#1-identity--the-hero)
2. **About section** (your pitch + stats) → [Section 2](#2-the-about-section)
3. **Skills** → [Section 3](#3-skills-on-the-globe)
4. **Experience** → [Section 4](#4-experience-certifications-education)
5. **Projects** → [Section 5](#5-projects-carousel-from-github)
6. **Contact** → [Section 6](#6-contact)
7. **Resume file** → [Section 1.3](#13-the-resume-button)
8. **Deploy path** (`base`) → [Section 11](#11-deploying--the-base-path)
9. (Optional) **Colors / fonts** → [Section 8](#8-colors--theme-day--night) / [Section 9](#9-fonts)

---

## 1. Identity & the hero

**File:** `src/data/profile.js`

### 1.1 Name, title, taglines

```js
firstName: "Varun",          // stacked line 1 of the big hero name
lastName: "Seemar",          // stacked line 2
title: "Full-Stack Software Engineer",
taglines: ["MERN", "Spring Boot", "C++", "PostgreSQL"],  // shown under the name + cycled on the 3D monitor
name: "Varun Seemar",        // used in the nav logo and footer
```

### 1.2 The hero is desktop-only by design

On **laptops/desktops** (≥1024px wide) the 3D Spartan scene fills the hero. On **tablet and phone** the 3D canvas is hidden (it's heavy and reads small) and the text is centered instead. This is automatic — no setup. If you ever want to change the breakpoint, it's the `lg:` prefixes in `src/components/Hero.jsx`.

### 1.3 The resume button

The hero has a single **Download Resume** button.

1. Put your resume file in the **`public/`** folder. It can be a **PDF or a Word doc** — any filename (e.g. `resume.pdf`, `My-CV.docx`, `Jane-Doe-Resume.pdf`).
2. In `profile.js`, set `resumeFile` to that exact filename:
   ```js
   resumeFile: "resume.pdf",     // or "My-CV.docx"
   ```
3. Done. The button downloads that file, keeping its original filename.

The file downloads with whatever you named it, so name it how you want it to appear on someone's computer. You can also paste a full external link (e.g. a Google Drive URL) as `resumeFile` and it opens that instead.

---

## 2. The About section

**File:** `src/data/profile.js`

This section is built to read like a confident, recruiter-facing pitch. It has **five parts**, all edited in `profile.js`. Change the text in each to match you.

### 2.1 The headline + supporting line

```js
aboutLead: "With 2+ years building production software, I work end to end …",  // the big bold statement
aboutBody: "I started in C and C++ doing systems-level work …",                // the muted paragraph under it
```
- Lead with your experience and your biggest, most measurable wins.
- Keep `aboutLead` punchy (1–3 sentences); `aboutBody` adds supporting context.

### 2.2 Impact stat cards

The four big-number cards. Use **real, defensible numbers** from your work.

```js
highlights: [
  { value: "60%",  label: "Onboarding effort cut via automated workflows" },
  { value: "10,000+", label: "Transactions supported with 100% calculation accuracy" },
  // add or remove cards freely
],
```
- `value` — the big number (e.g. `"30%"`, `"500+"`, `"3 yrs"`).
- `label` — a short phrase explaining it.

### 2.3 Domain range

Two cards showing the industries/problem-spaces you've shipped in.

```js
aboutDomainsLead: "I've shipped production work across very different problem spaces …",
domains: [
  { area: "SaaS & Data Analytics", where: "Taghash", desc: "Org-wide analytics dashboards …" },
  { area: "Media & Video Tech", where: "Venera Technologies", desc: "Rule-driven validation engines …" },
],
```
- `area` — the domain name. `where` — the company. `desc` — one line of what you did there.

### 2.4 The "AI era" highlight panel

The eye-catching gradient panel that signals you're AI-native. Edit the title, lead, and the four items.

```js
aiEra: {
  title: "Engineering in the AI era",
  lead: "AI is part of how I ship — not a buzzword. …",
  items: [
    { head: "AI-accelerated delivery", body: "I ship features fast with Claude Code and Cline …" },
    // …
  ],
},
```
- Each item is a `head` (short title) + `body` (one or two sentences).
- This is where to mention AI tools you use, prompting, automation, and system design.

### 2.5 Capability pillars

The numbered "What I bring to the table" cards.

```js
strengths: [
  { title: "Ships end to end", desc: "Owns features from schema and API to React UI …" },
  // …
],
```
- `title` — the strength. `desc` — a sentence backing it up. Add/remove freely.

---

## 3. Skills on the globe

**Files:** `src/data/skills.js` (which skills) and `src/components/skillIcons.jsx` (logo + color for each)

### 3.1 Add, remove, or recategorize a skill

In `skills.js`, each category has an `items` array. Add the skill's **exact display name** to the category you want:

```js
{ name: "Backend", color: "#6DB33F", items: ["Node.js", "Express", "Spring Boot", "GraphQL"] },
```
- Reorder categories or items by reordering the arrays.
- `color` on the category feeds the colored dot in the legend below the globe.
- Long names automatically **wrap onto two lines** and shrink to fit the tile — no manual tuning.

### 3.2 Give a skill its real logo + color

Open `src/components/skillIcons.jsx` and add an entry keyed by the **exact same name** you used in `skills.js`:

```js
"GraphQL": { color: "#E10098", letter: "GQ", path: "M12 …(svg path)…" },
```
- `color` — the brand color (any hex). Fills the tile box.
- `path` — the **real logo**, as a single SVG path on a `0 0 24 24` viewBox.
- `letter` — a 1–3 char fallback shown if you omit `path`.

**Where to get the `path`:** use [Simple Icons](https://simpleicons.org) (free, CC0). Find your tech, open its `.svg`, and copy the `d="…"` value into `path`. Most major technologies are available. The logo is drawn in a contrasting color automatically, so it stays readable on both themes.

> If you skip `skillIcons.jsx` entirely, the skill still appears — just with a grey tile and the first two letters of its name. So real logos are optional but look much better.

---

## 4. Experience, certifications, education

**File:** `src/data/experience.js`

Three lists: `experience` (jobs), `certifications` (internships/courses), and `education`.

**To add a job**, copy an existing block and edit it (newest first):

```js
{
  role: "Your Role",
  company: "Company Name",
  period: "2024 – Present",
  current: true,                  // true adds a pulsing "now" dot
  location: "City",
  stack: ["React", "Node.js"],    // become little tag chips
  points: [
    "An achievement — lead with the outcome and a number if you can.",
    "Another bullet.",
  ],
},
```

- Delete a block to remove it.
- `certifications` uses the same shape.
- Edit the `education` object for your degree/school/CGPA.
- The vertical spacing between entries is set in `src/components/Experience.jsx` (the `mb-16` on the `Reveal`) if you want it tighter or looser.

---

## 5. Projects carousel (from GitHub)

**File:** `src/data/projects.js`

You list the repos you want featured; the build fetches each one's live details (stars, language, description) from GitHub and bakes them in. The result shows as an **auto-playing carousel** (advances every 7s, pauses on hover, arrows on each side, dots auto-match the count). Each card has a **Code** button (the repo) and, if you provide one, a **Live** button (the demo).

```js
export const featuredRepos = [
  { repo: "my-cool-app", tags: ["MERN"] },
  {
    repo: "another-repo",
    title: "Nicer Name",                 // optional display-name override
    blurb: "Custom description.",        // optional; overrides the GitHub description
    demo: "https://live-demo.com",       // optional; adds the "Live" button
    tags: ["React", "Node.js"],          // optional extra chips
    cover: "/covers/app.png",            // optional image (put it in public/covers/)
  },
];
```

- `repo` (**required**) — the **exact** repo name on your GitHub.
- Order in the array = order in the carousel.
- **You must set `githubUsername` in `profile.js`** for the fetch to work.
- **To refresh stars/descriptions, just rebuild/redeploy** (`npm run build` re-fetches).
- If a repo is **private**, GitHub returns nothing for it — feature public repos, or add a fallback entry in the `projectFallback` object at the bottom of `projects.js`.

---

## 6. Contact

**File:** `src/data/profile.js`

The contact section shows **email + phone** as buttons and **GitHub + LinkedIn** as icons.

```js
email: "you@example.com",          // email button (mailto:)
phone: "+91 7011991313",           // phone button (tel: — auto-stripped to digits)
location: "Delhi, India",          // shown at the bottom
socials: {
  github:   "https://github.com/yourname",
  linkedin: "https://www.linkedin.com/in/yourname",
  twitter:  "",                    // leave "" to hide
},
```

- Leave any field as `""` to hide that button/icon.
- Placeholder URLs (containing `your-handle`, `your-username`, etc.) are auto-hidden, so a half-finished link never renders.

---

## 7. The footer

**File:** `src/App.jsx`

The footer reads **"Built with ❤️ by {name}"** with a small beating-heart animation (it respects reduced-motion and goes still for those users). Change the wording in the `<footer>` near the bottom of `App.jsx`. The heart's size/beat live in the small `Heart()` component just above it.

---

## 8. Colors & theme (day & night)

**File:** `src/index.css`

Near the top are two blocks: `[data-theme="light"]` and `[data-theme="dark"]`. Each defines the same color tokens. Change a value in **both** to keep day and night in sync.

```css
[data-theme="dark"] {
  --primary: 110 180 255;   /* accent — values are R G B, space-separated (not hex) */
  --bg: 8 10 18;            /* page background */
  /* … */
}
```

Tokens: `--bg`, `--surface`, `--surface-2`, `--border`, `--text`, `--muted`, `--primary`, `--secondary`. Everything (including the 3D floor and globe tiles) reads from these, so changing them re-skins the whole site.

**Default theme on first visit** is dark; after that, the visitor's manual toggle is remembered. To change the default, edit the fallback in `src/context/ThemeContext.jsx` (`localStorage.getItem("theme") || "dark"`).

---

## 9. Fonts

**Files:** `src/index.css` (the `@import` line at the top) and `tailwind.config.js` (the `fontFamily` block). Swap the Google Fonts URL and the family names together.

---

## 10. The 3D hero animation

**File:** `src/components/HeroScene.jsx` — the one advanced area.

Easy, safe tweaks near the top of the file:
- **Timing of each phase** — the `T` object (seconds): `{ enter: 2.0, MERN: 1.5, … wait: 5.0 }`.
- **The code shown on the monitor** — the `SNIPPETS` object.
- **The order of stacks** — the `ORDER` array.
- **How far right the scene sits** — the `CAM_LOOK_X` constant (more negative = further right).

Deeper changes (the character model, poses) are further down and need some Three.js familiarity. The scene shows a calm static frame for visitors who prefer reduced motion, and is hidden entirely on tablet/mobile.

---

## 11. Deploying & the `base` path

**File:** `vite.config.js`

`base` must match where your site is served from:

| Site URL | `base` |
|---|---|
| Custom domain (`yoursite.com`) | `"/"` |
| GitHub user site (`username.github.io`) | `"/"` |
| GitHub project site (`username.github.io/repo/`) | `"/repo/"` |

If assets 404 after deploying, this is almost always the cause. **Restart `npm run dev` after changing it.** The resume link and all assets resolve against this automatically.

---

## 12. Section order, adding/removing a section

**File:** `src/App.jsx` lists the sections in order (`Hero`, `About`, `Skills`, `Experience`, `Projects`, `Contact`). Reorder or delete lines to change the page.

If you **remove** a section, also remove its link from the `links` array in `src/components/Nav.jsx`.

Note on nav behavior: clicking a nav link smooth-scrolls to the section without adding `#section` to the URL (handled in `Nav.jsx`). A new section + nav link inherits this automatically as long as the section's `id` matches the link `id`.

---

## Quick reference

| I want to change… | Edit this file |
|---|---|
| Name, title, taglines | `src/data/profile.js` |
| Resume download | `public/` (the file) + `resumeFile` in `profile.js` |
| About: pitch, stats, domains, AI panel, pillars | `src/data/profile.js` |
| Email, phone, socials, location | `src/data/profile.js` |
| Jobs, certifications, education | `src/data/experience.js` |
| Skills on the globe | `src/data/skills.js` (+ `skillIcons.jsx` for logo/color) |
| Featured projects | `src/data/projects.js` |
| Footer text / heart | `src/App.jsx` |
| Theme colors | `src/index.css` |
| Fonts | `src/index.css` + `tailwind.config.js` |
| Hero animation timing/code | `src/components/HeroScene.jsx` |
| Section order | `src/App.jsx` + `src/components/Nav.jsx` |
| Deploy URL path | `vite.config.js` (`base`) |
