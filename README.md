# Varun Seemar: portfolio

Live at https://varunseemar.github.io/VarunPortfolio/

A single-page portfolio. Scrolling flies a 3D camera down a stack of software layers (Interface, Services, AI, Data, Systems). A day/night switch plays a sky transition, and night is the default. Further down are a skills globe, experience, project cards and a contact section.

## How it is built

- Everything is in `index.html`: markup, styles and scripts.
- three.js (r128) and GSAP with ScrollTrigger load from cdnjs, so there are no runtime dependencies to install.
- Vite only serves and builds the page. `public/` holds the résumé PDF and favicon.

## Editing content

All text lives in `index.html`:

- **Hero and layers:** the `<section class="stage">` blocks.
- **Experience:** the `jobs` array in the script.
- **Projects:** the `projects` array. An entry without `gh` shows no Code link; `live` changes the demo link's label.
- **AI section, training:** the `ai` and `edu` arrays.
- **Skills globe:** the `cats` array; add colours and letters for new skills to `skillMeta`.
- **Résumé:** replace `public/varun_seemar_resume_Fullstack.pdf`, keeping the same file name.

## Run and deploy

```bash
npm install
npm run dev      # local preview
npm run build    # builds to dist/
```

Pushing to `main` deploys to GitHub Pages through `.github/workflows/deploy.yml`.
