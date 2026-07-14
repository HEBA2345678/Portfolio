import { motion } from "framer-motion";
import siteConfig from "../data/siteConfig";

const domains = [
  { label: "UI / UX", pos: "top-0 left-1/2 -translate-x-1/2" },
  { label: "FRONT-END", pos: "bottom-0 left-0" },
  { label: "AI / ML", pos: "bottom-0 right-0" },
];

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-28 pb-20 overflow-hidden bg-ink"
    >
      {/* blueprint grid backdrop */}
      <div
        className="absolute inset-0 bg-blueprint bg-grid opacity-60"
        style={{
          maskImage: "radial-gradient(ellipse at 50% 30%, black 0%, transparent 70%)",
          WebkitMaskImage: "radial-gradient(ellipse at 50% 30%, black 0%, transparent 70%)",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-6 md:px-10 grid md:grid-cols-[1.1fr_0.9fr] gap-14 items-center w-full">
        <div>
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="eyebrow"
          >
            FIG. 00 — INTRODUCTION
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-5 font-display text-4xl sm:text-5xl md:text-6xl leading-[1.05] tracking-tight text-cloud"
          >
            {siteConfig.name}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-4 font-mono text-sm md:text-base text-signal tracking-tight"
          >
            {siteConfig.role}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-6 max-w-lg text-base md:text-lg text-mist leading-relaxed"
          >
            {siteConfig.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-9 flex flex-wrap gap-4"
          >
            <a
              href="#projects"
              className="rounded-full bg-signal px-6 py-3 font-mono text-xs uppercase tracking-[0.12em] text-ink hover:bg-signal-bright transition-colors shadow-glow"
            >
              View Projects
            </a>
            <a
              href={siteConfig.cvUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-ink-line px-6 py-3 font-mono text-xs uppercase tracking-[0.12em] text-cloud hover:border-signal hover:text-signal transition-colors"
            >
              Download CV
            </a>
            <a
              href="#contact"
              className="rounded-full px-6 py-3 font-mono text-xs uppercase tracking-[0.12em] text-mist hover:text-signal transition-colors"
            >
              Contact Me →
            </a>
          </motion.div>
        </div>

        {/* signature element: three overlapping glass panels, one per discipline */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="relative mx-auto aspect-square w-full max-w-sm"
        >
          <div className="absolute inset-0 rounded-full bg-signal/10 blur-3xl" />

          <span
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-mono text-2xl text-signal/50"
            aria-hidden="true"
          >
            +
          </span>

          {domains.map((d, i) => (
            <motion.div
              key={d.label}
              animate={{ y: [0, -8, 0] }}
              transition={{
                duration: 5 + i,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.4,
              }}
              className={`absolute ${d.pos} tick-corners w-32 md:w-36 rounded-card border border-signal/25 bg-ink-soft/60 backdrop-blur-md px-4 py-3 text-signal shadow-soft`}
            >
              <p className="font-mono text-[10px] tracking-[0.15em] uppercase">{d.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
