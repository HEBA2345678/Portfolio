import { motion } from "framer-motion";
import siteConfig from "../data/siteConfig";

const socials = [
  { label: "Email", href: `mailto:${siteConfig.email}`, value: siteConfig.email },
  { label: "LinkedIn", href: siteConfig.social.linkedin, value: "linkedin.com/in/your-handle" },
  { label: "GitHub", href: siteConfig.social.github, value: "github.com/your-handle" },
  { label: "Behance", href: siteConfig.social.behance, value: "behance.net/your-handle" },
];

export default function Contact() {
  return (
    <section id="contact" className="relative bg-ink py-24 md:py-32 overflow-hidden">
      <div
        className="absolute inset-0 bg-blueprint bg-grid opacity-30"
        style={{
          maskImage: "radial-gradient(ellipse at 50% 50%, black 0%, transparent 75%)",
          WebkitMaskImage: "radial-gradient(ellipse at 50% 50%, black 0%, transparent 75%)",
        }}
      />
      <div className="relative mx-auto max-w-6xl px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <span className="eyebrow">FIG. 06 — GET IN TOUCH</span>
          <h2 className="mt-3 font-display text-3xl md:text-5xl font-medium tracking-tight text-cloud">
            Let's build something worth shipping.
          </h2>
          <p className="mt-5 text-mist text-base md:text-lg leading-relaxed">
            Open to front-end, UI/UX, and hybrid design-engineering roles. The fastest way to
            reach me is email.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href={`mailto:${siteConfig.email}`}
              className="rounded-full bg-signal px-6 py-3 font-mono text-xs uppercase tracking-[0.12em] text-ink hover:bg-signal-bright transition-colors shadow-glow"
            >
              Email Me
            </a>
            <a
              href={siteConfig.cvUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-ink-line px-6 py-3 font-mono text-xs uppercase tracking-[0.12em] text-cloud hover:border-signal hover:text-signal transition-colors"
            >
              Download CV
            </a>
          </div>
        </motion.div>

        <div className="mt-16 grid sm:grid-cols-2 md:grid-cols-4 gap-4">
          {socials.map((s, i) => (
            <motion.a
              key={s.label}
              href={s.href}
              target={s.label === "Email" ? undefined : "_blank"}
              rel="noreferrer"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="tick-corners rounded-card border border-ink-line p-5 hover:border-signal/40 transition-colors"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-signal">
                {s.label}
              </p>
              <p className="mt-2 text-sm text-mist truncate">{s.value}</p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
