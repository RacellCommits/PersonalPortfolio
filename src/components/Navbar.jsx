import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Icon from "./Icons";
import Portrait from "./Portrait";
import { navLinks, profile } from "../data/portfolio";

/**
 * Floating glass navbar.
 * - Pill indicator tracks the section currently in view (IntersectionObserver).
 * - Desktop links + a "Download Resume" CTA; mobile gets an animated panel.
 */
export default function Navbar() {
  const [active, setActive] = useState(navLinks[0].id);
  const [open, setOpen] = useState(false);

  // Scroll-spy: a section is "active" while it crosses the middle of the viewport.
  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Close the mobile panel when the viewport grows past the lg breakpoint.
  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px)");
    const handleChange = (event) => {
      if (event.matches) setOpen(false);
    };
    query.addEventListener("change", handleChange);
    return () => query.removeEventListener("change", handleChange);
  }, []);

  // Escape closes the mobile panel.
  useEffect(() => {
    if (!open) return;
    const handleKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto max-w-6xl px-4 pt-4 sm:px-6">
        <nav
          aria-label="Primary"
          className="glass flex items-center justify-between gap-2 rounded-2xl py-2 pl-2 pr-2 sm:rounded-full sm:pl-3"
        >
          {/* Brand */}
          <a
            href="#top"
            className="flex shrink-0 items-center gap-2.5 rounded-full py-1 pr-2 transition-opacity hover:opacity-85"
          >
            <Portrait
              src={profile.photo}
              initials={profile.initials}
              alt={`Photo of ${profile.name}`}
              className="h-9 w-9 rounded-full text-[13px]"
              imgClassName="object-[center_20%]"
            />
            <span className="hidden font-display text-sm font-semibold tracking-[-0.01em] text-ink sm:block">
              {profile.name}
            </span>
          </a>

          {/* Desktop links */}
          <ul className="hidden items-center gap-0.5 lg:flex">
            {navLinks.map((link) => {
              const isActive = active === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    aria-current={isActive ? "true" : undefined}
                    className={`relative flex rounded-full px-3.5 py-2 text-[13.5px] font-medium transition-colors duration-300 ${
                      isActive ? "text-ink" : "text-muted hover:text-ink"
                    }`}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="nav-indicator"
                        aria-hidden="true"
                        className="absolute inset-0 rounded-full border border-white/10 bg-white/[0.07] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
                        transition={{ type: "spring", stiffness: 420, damping: 36 }}
                      />
                    ) : null}
                    <span className="relative z-10">{link.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>

          {/* CTA + mobile toggle */}
          <div className="flex items-center gap-1.5">
            <a
              href={profile.resumeUrl}
              download
              className="btn btn-primary btn-sm hidden sm:inline-flex"
            >
              <Icon name="download" className="h-4 w-4" />
              <span className="hidden md:inline">Download Resume</span>
              <span className="md:hidden">Resume</span>
            </a>

            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close navigation menu" : "Open navigation menu"}
              className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-ink transition-colors hover:bg-white/10 lg:hidden"
            >
              <Icon name={open ? "close" : "menu"} className="h-5 w-5" />
            </button>
          </div>
        </nav>

        {/* Mobile panel */}
        <AnimatePresence>
          {open ? (
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="glass mt-2 overflow-hidden rounded-2xl p-2 lg:hidden"
            >
              <ul className="flex flex-col">
                {navLinks.map((link) => (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      onClick={() => setOpen(false)}
                      aria-current={active === link.id ? "true" : undefined}
                      className={`block rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                        active === link.id
                          ? "bg-white/[0.08] text-ink"
                          : "text-muted hover:bg-white/[0.05] hover:text-ink"
                      }`}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
              <a
                href={profile.resumeUrl}
                download
                onClick={() => setOpen(false)}
                className="btn btn-primary btn-sm mt-2 w-full"
              >
                <Icon name="download" className="h-4 w-4" />
                Download Resume
              </a>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </header>
  );
}
