import { defineConfig } from "vite";

// The site is a single index.html; three.js and GSAP load from a CDN.
// base: "/" for a custom domain or user site; "/repo/" for a project page.
export default defineConfig({
  base: "/VarunPortfolio/",
});
