import Reveal from "./Reveal.jsx";
import { experience, certifications, education } from "../data/experience.js";

function Timeline({ items }) {
  return (
    <div className="border-l border-border pl-8">
      {items.map((job, i) => (
        <Reveal key={job.company + i} delay={i * 0.06} className="mb-16 last:mb-0">
          <div className="relative">
            <span className={`absolute -left-[41px] top-1.5 grid h-4 w-4 place-items-center rounded-full border-2 border-bg ${job.current ? "bg-primary" : "bg-muted"}`}>
              {job.current && <span className="absolute h-4 w-4 animate-ping rounded-full bg-primary/60" />}
            </span>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-display text-xl font-semibold">{job.role}</h3>
              <span className="font-mono text-sm text-muted">{job.period}</span>
            </div>
            <p className="mt-1 text-primary">{job.company}{job.location ? ` · ${job.location}` : ""}</p>
            <ul className="mt-4 space-y-2 text-muted">
              {job.points.map((pt, j) => (
                <li key={j} className="flex gap-2"><span className="text-primary">›</span><span>{pt}</span></li>
              ))}
            </ul>
            <div className="mt-4 flex flex-wrap gap-2">
              {job.stack.map((s) => (
                <span key={s} className="rounded-md border border-border bg-surface-2 px-2.5 py-1 font-mono text-xs">{s}</span>
              ))}
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="section">
      <Reveal>
        <p className="eyebrow mb-4">// experience</p>
        <h2 className="font-display text-3xl font-bold sm:text-4xl">Where I've worked</h2>
      </Reveal>
      <div className="mt-12"><Timeline items={experience} /></div>

      <Reveal>
        <h3 className="mt-16 font-display text-2xl font-semibold">Internships & certifications</h3>
      </Reveal>
      <div className="mt-8"><Timeline items={certifications} /></div>

      <Reveal>
        <div className="mt-16 rounded-2xl border border-border bg-surface p-6">
          <p className="eyebrow mb-2">// education</p>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-display text-xl font-semibold">{education.degree}</h3>
            <span className="font-mono text-sm text-muted">{education.period}</span>
          </div>
          <p className="mt-1 text-primary">{education.school}</p>
          <p className="text-sm text-muted">{education.detail}</p>
        </div>
      </Reveal>
    </section>
  );
}
