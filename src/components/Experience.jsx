import { motion } from "framer-motion";
import { experience, education } from "../data/experience";
import SectionLabel from "./SectionLabel";

function Timeline({ items }) {
  return (
    <ol className="space-y-8 border-l border-ink-line pl-8">
      {items.map((item, i) => (
        <motion.li
          key={item.id}
          initial={{ opacity: 0, x: -12 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, delay: i * 0.08 }}
          className="relative"
        >
          <span className="absolute -left-[2.35rem] top-1.5 h-2.5 w-2.5 rounded-full bg-signal shadow-glow" />
          <p className="font-mono text-xs tracking-[0.1em] uppercase text-mist">{item.period}</p>
          <h4 className="mt-1 font-display text-lg text-cloud">{item.role || item.degree}</h4>
          <p className="text-sm text-signal-dim">{item.org}</p>
          <p className="mt-2 text-sm text-mist leading-relaxed max-w-md">{item.summary}</p>
        </motion.li>
      ))}
    </ol>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="relative bg-ink py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionLabel fig="FIG. 04 — TIMELINE" title="Experience & Education" />

        <div className="grid md:grid-cols-2 gap-14">
          <div>
            <h3 className="mb-6 font-mono text-xs uppercase tracking-[0.15em] text-mist">
              Experience
            </h3>
            <Timeline items={experience} />
          </div>
          <div>
            <h3 className="mb-6 font-mono text-xs uppercase tracking-[0.15em] text-mist">
              Education
            </h3>
            <Timeline items={education} />
          </div>
        </div>
      </div>
    </section>
  );
}
