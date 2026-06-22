import { useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Nav from "./components/Nav.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Skills from "./components/Skills.jsx";
import Experience from "./components/Experience.jsx";
import Projects from "./components/Projects.jsx";
import Contact from "./components/Contact.jsx";
import ThemeTransition from "./components/ThemeTransition.jsx";
import { profile } from "./data/profile.js";

function Heart() {
  const reduce = useReducedMotion();
  return (
    <motion.svg
      width="14" height="14" viewBox="0 0 24 24" fill="currentColor"
      className="inline-block text-rose-500"
      aria-label="love"
      animate={reduce ? undefined : { scale: [1, 1.3, 1, 1.3, 1] }}
      transition={reduce ? undefined : { duration: 1.3, repeat: Infinity, repeatDelay: 0.5, ease: "easeInOut", times: [0, 0.12, 0.24, 0.36, 0.5] }}
    >
      <path d="M12 21s-6.7-4.3-9.3-8.2C.9 10.1 1.6 6.6 4.4 5.3 6.4 4.4 8.6 5 10 6.6c.5.6 1 1.2 2 2.4.9-1.1 1.4-1.7 2-2.4 1.4-1.6 3.6-2.2 5.6-1.3 2.8 1.3 3.5 4.8 1.7 7.5C18.7 16.7 12 21 12 21z" />
    </motion.svg>
  );
}

export default function App() {
  // Hide the HTML preloader once fonts are ready and the app has painted.
  useEffect(() => {
    const loader = document.getElementById("app-loader");
    if (!loader) return;
    let hidden = false;
    const hide = () => {
      if (hidden) return;
      hidden = true;
      loader.classList.add("loaded");
      setTimeout(() => loader.remove(), 600);
    };
    const minTime = new Promise((r) => setTimeout(r, 700));
    const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();
    Promise.all([minTime, fontsReady]).then(hide);
    const safety = setTimeout(hide, 3000); // never get stuck
    return () => clearTimeout(safety);
  }, []);

  return (
    <>
      <div className="aurora" aria-hidden />
      <ThemeTransition />
      <Nav />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <footer className="border-t border-border py-8 text-center font-mono text-sm text-muted">
        <span className="inline-flex items-center gap-1.5">
          Built with <Heart /> by {profile.name}
        </span>
      </footer>
    </>
  );
}
