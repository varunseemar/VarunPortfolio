import { useRef, useState, useEffect, useCallback } from "react";
import Reveal from "./Reveal.jsx";
import { featuredRepos, projectFallback } from "../data/projects.js";
import githubData from "../data/github-data.json";

// Merge the featured list with the GitHub data baked in at build time.
function buildProjects() {
  return featuredRepos.map((item) => {
    const gh = githubData[item.repo] || projectFallback[item.repo] || {};
    return {
      title: item.title || gh.name || item.repo,
      blurb: item.blurb || gh.description || "No description yet.",
      language: gh.language,
      stars: gh.stars ?? gh.stargazers_count ?? 0,
      url: gh.url || gh.html_url || "#",
      demo: item.demo || gh.homepage || "",
      tags: [...new Set([...(item.tags || []), ...(gh.topics || [])])],
      cover: item.cover || "",
    };
  });
}

function ProjectCard({ p }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-colors hover:border-primary/60">
      {p.cover && <img src={p.cover} alt="" className="h-40 w-full object-cover" />}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-xl font-semibold">{p.title}</h3>
          {p.stars > 0 && (
            <span className="flex shrink-0 items-center gap-1 font-mono text-sm text-muted">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2l3 6.5 7 .9-5 4.7 1.3 7L12 17.8 5.4 21l1.3-7-5-4.7 7-.9z" />
              </svg>
              {p.stars}
            </span>
          )}
        </div>

        <p className="mt-3 flex-1 text-muted">{p.blurb}</p>

        {p.tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {p.language && (
              <span className="rounded-md border border-border bg-surface-2 px-2.5 py-1 font-mono text-xs text-primary">
                {p.language}
              </span>
            )}
            {p.tags.map((t) => (
              <span
                key={t}
                className="rounded-md border border-border bg-surface-2 px-2.5 py-1 font-mono text-xs"
              >
                {t}
              </span>
            ))}
          </div>
        )}

        <div className="mt-6 flex gap-4">
          <a
            href={p.url}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-border bg-surface-2 px-4 py-2 font-mono text-sm text-text transition-colors hover:border-primary/60 hover:text-primary"
          >
            Code →
          </a>
          {p.demo && (
            <a
              href={p.demo}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-primary px-4 py-2 font-mono text-sm text-bg transition-transform hover:scale-105"
            >
              Live →
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

function ArrowButton({ dir, onClick, className = "" }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={dir === "prev" ? "Previous project" : "Next project"}
      className={`flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface/90 text-text shadow-lg backdrop-blur transition-colors hover:border-primary/60 hover:text-primary ${className}`}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {dir === "prev" ? <path d="M15 18l-6-6 6-6" /> : <path d="M9 18l6-6-6-6" />}
      </svg>
    </button>
  );
}

const AUTO_MS = 7000; // auto-advance interval

export default function Projects() {
  const projects = buildProjects();
  const trackRef = useRef(null);
  const [active, setActive] = useState(0);
  const [pages, setPages] = useState(projects.length);
  const paused = useRef(false);

  // Distance to scroll for one "page" = width of the first card + the gap.
  const pageWidth = useCallback(() => {
    const track = trackRef.current;
    if (!track) return 0;
    const card = track.children[0];
    if (!card) return track.clientWidth;
    const gap = parseFloat(getComputedStyle(track).columnGap || "0") || 0;
    return card.clientWidth + gap;
  }, []);

  const updateState = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const step = pageWidth() || 1;
    setActive(Math.round(track.scrollLeft / step));
    // Reachable positions = cards minus those always visible alongside the first.
    const visible = Math.max(1, Math.round(track.clientWidth / step));
    setPages(Math.max(1, projects.length - visible + 1));
  }, [pageWidth, projects.length]);

  const scrollTo = useCallback((i) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollTo({ left: i * pageWidth(), behavior: "smooth" });
  }, [pageWidth]);

  // Step by one card, wrapping around at the ends.
  const step = useCallback((dir) => {
    const track = trackRef.current;
    if (!track) return;
    const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
    const atStart = track.scrollLeft <= 2;
    if (dir > 0 && atEnd) return scrollTo(0);
    if (dir < 0 && atStart) return scrollTo(projects.length - 1);
    track.scrollBy({ left: dir * pageWidth(), behavior: "smooth" });
  }, [pageWidth, scrollTo, projects.length]);

  useEffect(() => {
    updateState();
    window.addEventListener("resize", updateState);
    return () => window.removeEventListener("resize", updateState);
  }, [updateState]);

  // Auto-advance every AUTO_MS, paused while the user hovers/focuses the carousel.
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const id = setInterval(() => {
      if (!paused.current) step(1);
    }, AUTO_MS);
    return () => clearInterval(id);
  }, [step]);

  const pause = () => (paused.current = true);
  const resume = () => (paused.current = false);

  return (
    <section id="projects" className="section">
      <Reveal>
        <p className="eyebrow mb-4">// projects</p>
        <h2 className="font-display text-3xl font-bold sm:text-4xl">Selected work</h2>
        <p className="mt-3 text-muted">Pulled from GitHub — handpicked, not everything.</p>
      </Reveal>

      <Reveal>
        <div
          className="relative mt-12"
          onMouseEnter={pause}
          onMouseLeave={resume}
          onFocusCapture={pause}
          onBlurCapture={resume}
        >
          {/* Arrows overlaying the left/right edges */}
          <ArrowButton
            dir="prev"
            onClick={() => step(-1)}
            className="absolute left-0 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2"
          />
          <ArrowButton
            dir="next"
            onClick={() => step(1)}
            className="absolute right-0 top-1/2 z-10 translate-x-1/2 -translate-y-1/2"
          />

          <div
            ref={trackRef}
            onScroll={updateState}
            className="no-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-2"
          >
            {projects.map((p, i) => (
              <div
                key={p.title + i}
                className="w-[88%] shrink-0 snap-start sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
              >
                <ProjectCard p={p} />
              </div>
            ))}
          </div>
        </div>

        {/* Dots — one per reachable scroll position */}
        <div className="mt-8 flex items-center justify-center gap-2">
          {Array.from({ length: pages }).map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => scrollTo(i)}
              aria-label={`Go to project ${i + 1}`}
              className={`h-2 rounded-full transition-all ${
                i === active ? "w-6 bg-primary" : "w-2 bg-border hover:bg-muted"
              }`}
            />
          ))}
        </div>
      </Reveal>
    </section>
  );
}
