import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import siteConfig from "../data/siteConfig";

const links = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-ink/70 backdrop-blur-xl border-b border-ink-line" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto max-w-6xl px-6 md:px-10 h-16 flex items-center justify-between">
        <Link to="/" className="font-display text-lg tracking-tight text-cloud">
          {siteConfig.name.split(" ")[0]}
          <span className="text-signal">.</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {isHome &&
            links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="font-mono text-xs tracking-[0.1em] uppercase text-mist hover:text-signal transition-colors"
              >
                {l.label}
              </a>
            ))}
          {!isHome && (
            <Link
              to="/"
              className="font-mono text-xs tracking-[0.1em] uppercase text-mist hover:text-signal transition-colors"
            >
              ← Back home
            </Link>
          )}
          <a
            href={isHome ? "#contact" : "/#contact"}
            className="rounded-full border border-signal/40 px-4 py-2 font-mono text-xs uppercase tracking-[0.1em] text-signal hover:bg-signal hover:text-ink transition-colors"
          >
            Contact
          </a>
        </div>

        <button
          className="md:hidden text-cloud p-2"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <div className="w-6 flex flex-col gap-1.5">
            <span
              className={`h-px bg-current transition-transform ${open ? "translate-y-2 rotate-45" : ""}`}
            />
            <span className={`h-px bg-current transition-opacity ${open ? "opacity-0" : ""}`} />
            <span
              className={`h-px bg-current transition-transform ${open ? "-translate-y-2 -rotate-45" : ""}`}
            />
          </div>
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden overflow-hidden bg-ink/95 backdrop-blur-xl border-b border-ink-line"
          >
            <div className="flex flex-col px-6 py-4 gap-4">
              {isHome &&
                links.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="font-mono text-sm uppercase tracking-[0.1em] text-mist hover:text-signal"
                  >
                    {l.label}
                  </a>
                ))}
              {!isHome && (
                <Link
                  to="/"
                  onClick={() => setOpen(false)}
                  className="font-mono text-sm uppercase tracking-[0.1em] text-mist hover:text-signal"
                >
                  ← Back home
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
