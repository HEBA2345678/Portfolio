import { motion } from "framer-motion";
import siteConfig from "../data/siteConfig";

export default function About() {
  return (
    <section id="about" className="relative bg-paper py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6 md:px-10 grid md:grid-cols-[0.9fr_1.1fr] gap-12 items-start">
        <div>
          <span className="font-mono text-xs tracking-[0.2em] uppercase text-signal-dim">
            FIG. 00.1 — ABOUT
          </span>
          <h2 className="mt-3 font-display text-3xl md:text-4xl font-medium tracking-tight text-[#14171C]">
            {siteConfig.about.heading}
          </h2>
        </div>

        <div className="space-y-6">
          {siteConfig.about.paragraphs.map((p, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="text-graphite text-base md:text-lg leading-relaxed"
            >
              {p}
            </motion.p>
          ))}
        </div>
      </div>
    </section>
  );
}
