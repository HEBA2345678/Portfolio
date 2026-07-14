import siteConfig from "../data/siteConfig";

const iconLinks = [
  { label: "Email", href: `mailto:${siteConfig.email}` },
  { label: "LinkedIn", href: siteConfig.social.linkedin },
  { label: "GitHub", href: siteConfig.social.github },
  { label: "Behance", href: siteConfig.social.behance },
];

export default function Footer() {
  return (
    <footer className="bg-ink border-t border-ink-line py-10">
      <div className="mx-auto max-w-6xl px-6 md:px-10 flex flex-col sm:flex-row items-center justify-between gap-6">
        <p className="font-mono text-xs text-mist">
          © {new Date().getFullYear()} {siteConfig.name}. Built with React &amp; Tailwind.
        </p>

        <div className="flex items-center gap-6">
          {iconLinks.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target={l.label === "Email" ? undefined : "_blank"}
              rel="noreferrer"
              className="font-mono text-xs uppercase tracking-[0.1em] text-mist hover:text-signal transition-colors"
            >
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
