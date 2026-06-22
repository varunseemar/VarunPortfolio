import Reveal from "./Reveal.jsx";
import { profile } from "../data/profile.js";

export default function About() {
  return (
    <section id="about" className="section">
      <Reveal>
        <p className="eyebrow mb-4">// about</p>
        <h2 className="max-w-4xl font-display text-2xl font-semibold leading-snug sm:text-4xl">
          {profile.aboutLead}
        </h2>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted">
          {profile.aboutBody}
        </p>
      </Reveal>

      {/* Hard-number proof points */}
      <div className="mt-14 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
        {profile.highlights.map((h, i) => (
          <Reveal key={h.value + i} delay={(i % 4) * 0.06}>
            <div className="h-full rounded-2xl border border-border bg-surface p-6">
              <p className="font-display text-4xl font-bold text-primary sm:text-5xl">
                {h.value}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted">{h.label}</p>
            </div>
          </Reveal>
        ))}
      </div>

      {/* Domain range */}
      <Reveal>
        <h3 className="mt-16 font-display text-xl font-semibold text-muted">
          Range across domains
        </h3>
        <p className="mt-2 max-w-3xl text-muted">{profile.aboutDomainsLead}</p>
      </Reveal>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 sm:gap-6">
        {profile.domains.map((d, i) => (
          <Reveal key={d.area + i} delay={(i % 2) * 0.06}>
            <div className="h-full rounded-2xl border border-border bg-surface p-6">
              <div className="flex items-baseline justify-between gap-3">
                <h4 className="font-display text-lg font-semibold text-primary">{d.area}</h4>
                <span className="font-mono text-xs text-muted">@ {d.where}</span>
              </div>
              <p className="mt-3 leading-relaxed text-muted">{d.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>

      {/* Engineering in the AI era — highlighted panel */}
      <Reveal>
        <div className="relative mt-16 overflow-hidden rounded-3xl border border-primary/30 bg-gradient-to-br from-primary/[0.08] via-surface to-secondary/[0.08] p-8 sm:p-10">
          {/* ambient accent glow */}
          <div
            className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full opacity-40 blur-3xl"
            style={{ background: "radial-gradient(circle, rgb(var(--secondary) / 0.5), transparent 70%)" }}
          />
          <div className="relative">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/40 bg-primary/10 px-3 py-1 font-mono text-xs text-primary">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
                AI-native
              </span>
            </div>
            <h3 className="mt-4 font-display text-2xl font-bold sm:text-3xl">
              {profile.aiEra.title}
            </h3>
            <p className="mt-3 max-w-2xl text-muted">{profile.aiEra.lead}</p>

            <div className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2">
              {profile.aiEra.items.map((it) => (
                <div key={it.head} className="border-l-2 border-primary/40 pl-4">
                  <h4 className="font-display text-base font-semibold">{it.head}</h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{it.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Reveal>

      {/* What I bring — pillars */}
      <Reveal>
        <h3 className="mt-16 font-display text-xl font-semibold text-muted">
          What I bring to the table
        </h3>
      </Reveal>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 sm:gap-6">
        {profile.strengths.map((s, i) => (
          <Reveal key={s.title + i} delay={(i % 2) * 0.06}>
            <div className="group flex h-full gap-4 rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-primary/60">
              <span className="mt-1 font-mono text-sm text-primary">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h4 className="font-display text-lg font-semibold">{s.title}</h4>
                <p className="mt-2 leading-relaxed text-muted">{s.desc}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
