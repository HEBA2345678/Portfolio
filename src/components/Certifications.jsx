import { motion } from "framer-motion";
import certifications from "../data/certifications";

export default function Certifications() {
  return (
    <section id="certifications" className="relative bg-paper py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-10 md:mb-14"
        >
          <span className="font-mono text-xs tracking-[0.2em] uppercase text-signal-dim">
            FIG. 05 — CERTIFICATIONS
          </span>
          <h2 className="mt-3 font-display text-3xl md:text-4xl font-medium tracking-tight text-[#14171C]">
            Certifications
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {certifications.map((c, i) => (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="tick-corners rounded-card border border-paper-line bg-white/60 p-5 hover:shadow-soft transition-shadow"
            >
              <p className="font-display text-base text-[#14171C] leading-snug">{c.name}</p>
              <p className="mt-2 font-mono text-xs uppercase tracking-[0.08em] text-graphite">
                {c.issuer}
                {c.year ? ` · ${c.year}` : ""}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
