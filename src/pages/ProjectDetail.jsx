import { useEffect } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import projects from "../data/projects";
import PlaceholderImage from "../components/PlaceholderImage";

function Field({ fig, title, children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5 }}
      className="border-t border-ink-line py-10 first:border-t-0 first:pt-0"
    >
      <span className="eyebrow">{fig}</span>
      <h3 className="mt-2 font-display text-2xl text-cloud">{title}</h3>
      <div className="mt-4 text-mist leading-relaxed max-w-2xl">{children}</div>
    </motion.div>
  );
}

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!project) {
    return <Navigate to="/" replace />;
  }

  const isDesign = project.type === "design";

  return (
    <article className="bg-ink pt-24">
      {/* Hero image */}
      <div className="relative">
        <PlaceholderImage
          label={project.image.label}
          src={project.image.src}
          dark
          className="h-[45vh] md:h-[55vh] w-full"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent" />
      </div>

      <div className="mx-auto max-w-3xl px-6 md:px-10 -mt-16 relative pb-28">
        <Link
          to="/#projects"
          className="font-mono text-xs uppercase tracking-[0.1em] text-signal hover:text-signal-bright"
        >
          ← All projects
        </Link>

        <div className="mt-6 rounded-card border border-ink-line bg-ink-soft/80 backdrop-blur-md p-6 md:p-10 shadow-soft">
          <span className="eyebrow">
            {project.fig} — {project.subtitle}
          </span>
          <h1 className="mt-3 font-display text-3xl md:text-5xl tracking-tight text-cloud">
            {project.title}
          </h1>
          <p className="mt-2 font-mono text-sm text-signal">{project.role}</p>

          <ul className="mt-5 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <li
                key={t}
                className="rounded-full border border-ink-line px-3 py-1 font-mono text-[11px] text-mist"
              >
                {t}
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-wrap gap-4">
            {project.links.demo && (
              <a
                href={project.links.demo}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-signal px-6 py-3 font-mono text-xs uppercase tracking-[0.12em] text-ink hover:bg-signal-bright transition-colors"
              >
                Live Demo ↗
              </a>
            )}
            {project.links.github && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-ink-line px-6 py-3 font-mono text-xs uppercase tracking-[0.12em] text-cloud hover:border-signal hover:text-signal transition-colors"
              >
                GitHub ↗
              </a>
            )}
            {project.links.behance && (
              <a
                href={project.links.behance}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-signal px-6 py-3 font-mono text-xs uppercase tracking-[0.12em] text-ink hover:bg-signal-bright transition-colors"
              >
                View Full Case Study on Behance ↗
              </a>
            )}
          </div>
        </div>

        <div className="mt-6">
          <Field fig="01 — OVERVIEW" title="Project overview">
            <p>{project.overview}</p>
          </Field>

          <Field fig="02 — PROBLEM & SOLUTION" title="Problem & solution">
            <p>
              <span className="text-cloud font-medium">Problem — </span>
              {project.problem}
            </p>
            <p className="mt-4">
              <span className="text-cloud font-medium">Solution — </span>
              {project.solution}
            </p>
          </Field>

          {project.process && (
            <Field
              fig="03 — PROCESS"
              title={project.processLabel || (isDesign ? "Design process" : "Build process")}
            >
              <ol className="space-y-5">
                {project.process.map((step, i) => (
                  <li key={step.title}>
                    <p className="font-mono text-xs uppercase tracking-[0.1em] text-signal">
                      {String(i + 1).padStart(2, "0")} — {step.title}
                    </p>
                    <p className="mt-1">{step.description}</p>
                  </li>
                ))}
              </ol>
            </Field>
          )}

          <Field fig="04 — SCREENSHOTS" title="Selected screenshots">
            <div className="grid sm:grid-cols-2 gap-4">
              {project.screenshots.map((s, i) => (
                <PlaceholderImage
                  key={i}
                  label={s.label}
                  src={s.src}
                  dark
                  className="h-40 rounded-card"
                />
              ))}
            </div>
          </Field>

          {project.results && (
            <Field fig="05 — OUTCOMES" title="Key outcomes">
              <ul className="space-y-2 list-disc list-inside marker:text-signal">
                {project.results.map((r, i) => (
                  <li key={i}>{r}</li>
                ))}
              </ul>
            </Field>
          )}

          {project.links.behance && (
            <div className="border-t border-ink-line pt-10">
              <a
                href={project.links.behance}
                target="_blank"
                rel="noreferrer"
                className="inline-block rounded-full bg-signal px-6 py-3 font-mono text-xs uppercase tracking-[0.12em] text-ink hover:bg-signal-bright transition-colors"
              >
                View Full Case Study on Behance ↗
              </a>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
