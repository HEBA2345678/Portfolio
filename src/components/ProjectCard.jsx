import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import PlaceholderImage from "./PlaceholderImage";

export default function ProjectCard({ project, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay: index * 0.08 }}
      className="tick-corners group rounded-card border border-paper-line bg-white/60 overflow-hidden hover:shadow-soft transition-shadow"
    >
      <Link to={`/projects/${project.slug}`} aria-label={`View case study: ${project.title}`}>
        <PlaceholderImage label={project.image.label} src={project.image.src} className="h-52 w-full" />
      </Link>

      <div className="p-6">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[11px] tracking-[0.15em] uppercase text-signal-dim">
            {project.fig} — {project.subtitle}
          </span>
        </div>

        <h3 className="mt-2 font-display text-xl md:text-2xl text-[#14171C] group-hover:text-signal-dim transition-colors">
          {project.title}
        </h3>

        <p className="mt-1 font-mono text-xs text-graphite">{project.role}</p>

        <p className="mt-2 text-sm text-graphite leading-relaxed">{project.description}</p>

        <ul className="mt-4 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <li
              key={t}
              className="rounded-full border border-paper-line px-2.5 py-1 font-mono text-[11px] text-graphite"
            >
              {t}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap gap-3 font-mono text-xs uppercase tracking-[0.1em]">
          {project.links.demo && (
            <a
              href={project.links.demo}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="text-[#14171C] hover:text-signal-dim transition-colors"
            >
              Live Demo ↗
            </a>
          )}
          {project.links.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="text-[#14171C] hover:text-signal-dim transition-colors"
            >
              GitHub ↗
            </a>
          )}
          {project.links.behance && (
            <a
              href={project.links.behance}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="text-[#14171C] hover:text-signal-dim transition-colors"
            >
              View on Behance ↗
            </a>
          )}
          <Link
            to={`/projects/${project.slug}`}
            className="text-signal-dim hover:text-[#14171C] transition-colors"
          >
            Case Study →
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
