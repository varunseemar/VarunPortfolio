import Reveal from "./Reveal.jsx";
import SkillGlobe from "./SkillGlobe.jsx";
import { skillCategories } from "../data/skills.js";

export default function Skills() {
  return (
    <section id="skills" className="section">
      <Reveal>
        <p className="eyebrow mb-4">// skills</p>
        <h2 className="font-display text-3xl font-bold sm:text-4xl">
          A world of tools I build with
        </h2>
        <p className="mt-3 max-w-xl text-muted">
          Drag the globe to spin it. It picks the rotation back up on its own
          after a few seconds.
        </p>
      </Reveal>

      <Reveal delay={0.1}>
        <div className="mt-8">
          <SkillGlobe />
        </div>
      </Reveal>

      <Reveal delay={0.15}>
        <div className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2">
          {skillCategories.map((cat) => (
            <span key={cat.name} className="flex items-center gap-2 font-mono text-sm text-muted">
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: cat.color }} />
              {cat.name}
            </span>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
