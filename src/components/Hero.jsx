import { motion } from "framer-motion";
import HeroScene from "./HeroScene.jsx";
import { profile } from "../data/profile.js";

// Full-bleed hero. On laptops/desktops (lg+) the 3D scene fills the section and
// the name + CTAs overlay the left. On tablet and mobile the scene is hidden and
// the text is centered instead (the canvas is heavy and reads small on phones).
export default function Hero() {
  // full URL stays as-is; otherwise serve the file from /public under the base path
  const resumeHref = /^https?:\/\//.test(profile.resumeFile)
    ? profile.resumeFile
    : import.meta.env.BASE_URL + profile.resumeFile;

  return (
    <section id="top" className="relative h-screen min-h-[600px] w-full overflow-hidden">
      {/* 3D scene — laptops/desktops only */}
      <div className="absolute inset-0 hidden lg:block">
        <HeroScene />
      </div>

      {/* readability scrim — only meaningful over the scene, so lg+ only */}
      <div
        className="pointer-events-none absolute inset-0 hidden lg:block"
        style={{
          background:
            "linear-gradient(90deg, rgb(var(--bg) / 0.78) 0%, rgb(var(--bg) / 0.55) 25%, rgb(var(--bg) / 0.2) 45%, transparent 60%)",
        }}
      />

      {/* text overlay — centered on mobile/tablet, left-aligned over the scene on lg+ */}
      <div className="relative z-10 mx-auto flex h-full max-w-6xl items-center justify-center px-6 lg:justify-start">
        <div className="max-w-xl text-center lg:text-left">
          <motion.p
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}
            className="eyebrow mb-4"
          >
            // hello, world — I'm
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.25 }}
            className="font-display text-5xl font-bold leading-[1.0] tracking-tight sm:text-7xl"
          >
            {profile.firstName}<br />{profile.lastName}<span className="text-primary">.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-5 font-mono text-base text-muted sm:text-lg"
          >
            {profile.title}
            <br />
            <span className="text-secondary">{profile.taglines.join(" · ")}</span>
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.55 }}
            className="mt-8 flex flex-wrap justify-center gap-4 lg:justify-start"
          >
            <a
              href={resumeHref}
              download
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-medium text-bg transition-transform hover:scale-105"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              Download Resume
            </a>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-muted">
        <div className="flex flex-col items-center gap-2">
          <span className="font-mono text-xs">scroll</span>
          <span className="h-8 w-px animate-pulse bg-muted" />
        </div>
      </div>
    </section>
  );
}
