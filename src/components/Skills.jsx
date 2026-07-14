import { motion } from "framer-motion";
import skills from "../data/skills";
import SectionLabel from "./SectionLabel";

export default function Skills() {
  return (
    <section id="skills" className="relative bg-ink py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionLabel fig="FIG. 02 — CAPABILITIES" title="What I work with" />

        <div className="grid md:grid-cols-3 gap-6">
          {skills.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="tick-corners rounded-card border border-ink-line bg-ink-soft/60 p-6 text-signal hover:border-signal/40 transition-colors"
            >
              <span className="eyebrow">{cat.fig}</span>
              <h3 className="mt-2 font-display text-xl text-cloud">{cat.label}</h3>
              <p className="mt-1 text-sm text-mist">{cat.note}</p>

              <ul className="mt-6 flex flex-wrap gap-2">
                {cat.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-ink-line px-3 py-1.5 font-mono text-xs text-mist"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
