import Icon from "./Icons";
import { profile, socials } from "../data/portfolio";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-6 border-t border-white/[0.08] py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div>
          <a
            href="#top"
            className="inline-flex items-center gap-2 font-display text-sm font-semibold tracking-tight text-ink transition-opacity hover:opacity-80"
          >
            <span className="grid h-7 w-7 place-items-center rounded-full bg-gradient-to-br from-indigo-200 via-glow to-glow-2 font-display text-[10px] font-bold text-night">
              {profile.initials}
            </span>
            {profile.name}
          </a>
          <p className="mt-2.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-haze">
            © {year} — Designed &amp; built from scratch
          </p>
        </div>

        <div className="flex items-center gap-5">
          <ul className="flex items-center gap-1" aria-label="Social profiles">
            {socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target={social.href.startsWith("http") ? "_blank" : undefined}
                  rel={social.href.startsWith("http") ? "noreferrer noopener" : undefined}
                  aria-label={social.label}
                  className="grid h-8 w-8 place-items-center rounded-full text-haze transition-colors hover:bg-white/[0.06] hover:text-ink"
                >
                  <Icon name={social.icon} className="h-3.5 w-3.5" />
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#top"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[11.5px] text-muted transition-colors hover:border-glow/30 hover:text-ink"
          >
            Back to top
            <Icon name="arrowUp" className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
