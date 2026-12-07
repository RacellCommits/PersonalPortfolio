import Icon from "./Icons";
import Reveal from "./Reveal";
import TiltCard from "./TiltCard";
import { currentFocus, heroStats, profile, socials } from "../data/portfolio";

/**
 * Hero — name, role, two-sentence value proposition, primary CTAs, socials,
 * and a frosted profile card with quick stats.
 */
export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pb-20 pt-32 sm:pt-40 md:pb-28">
      <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] items-center gap-14 px-4 sm:px-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16">
        {/* ---------------- Copy ---------------- */}
        <div className="min-w-0">
          <Reveal>
            <span className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] py-1.5 pl-2.5 pr-4 text-[11.5px] font-medium text-muted backdrop-blur">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              {profile.availability}
            </span>
          </Reveal>

          <Reveal delay={70}>
            <h1 className="mt-6 font-display text-[clamp(2.75rem,7.2vw,4.75rem)] font-bold leading-[0.94] tracking-[-0.045em] text-ink">
              {profile.firstName}
              <br />
              <span className="bg-gradient-to-r from-indigo-200 via-slate-100 to-cyan-200 bg-clip-text text-transparent">
                {profile.lastName}
              </span>
              <span className="text-glow">.</span>
            </h1>
          </Reveal>

          <Reveal delay={130}>
            <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[11.5px] uppercase tracking-[0.2em] text-slate-400 sm:text-xs">
              <span aria-hidden="true" className="h-px w-6 bg-glow/60" />
              {profile.role}
            </p>
          </Reveal>

          <Reveal delay={190}>
            <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-muted sm:text-base">
              {profile.valueProp}
            </p>
          </Reveal>

          <Reveal delay={250}>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a href="#projects" className="btn btn-primary">
                View Work
                <Icon name="arrowDown" className="h-4 w-4" />
              </a>
              <a href="#contact" className="btn btn-ghost">
                Contact Me
                <Icon name="arrowRight" className="h-4 w-4" />
              </a>
            </div>
          </Reveal>

          <Reveal delay={310}>
            <ul className="mt-9 flex items-center gap-2.5" aria-label="Social profiles">
              {socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target={social.href.startsWith("http") ? "_blank" : undefined}
                    rel={social.href.startsWith("http") ? "noreferrer noopener" : undefined}
                    aria-label={social.label}
                    className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-glow/40 hover:bg-white/[0.08] hover:text-ink"
                  >
                    <Icon name={social.icon} className="h-[17px] w-[17px]" />
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* ---------------- Profile card ---------------- */}
        <Reveal delay={200} className="relative mx-auto w-full min-w-0 max-w-md lg:max-w-none">
          {/* halo */}
          <div
            aria-hidden="true"
            className="absolute -inset-8 -z-10 rounded-[3rem] bg-[radial-gradient(circle_at_50%_35%,rgba(129,140,248,0.22),transparent_70%)] blur-2xl"
          />

          <TiltCard className="glass spotlight rounded-[1.75rem] p-6 sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <span className="relative grid h-14 w-14 place-items-center rounded-2xl border border-white/15 bg-gradient-to-br from-white/15 to-white/[0.03] font-display text-lg font-bold tracking-tight text-ink">
                  {profile.initials}
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-1 -right-1 h-3.5 w-3.5 rounded-full border-2 border-night bg-emerald-400"
                  />
                </span>
                <div>
                  <p className="font-display text-base font-semibold tracking-tight text-ink">
                    {profile.name}
                  </p>
                  <p className="mt-0.5 text-[12.5px] text-muted">{profile.role}</p>
                </div>
              </div>

              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/10 bg-white/[0.05] text-glow">
                <Icon name="spark" className="h-4 w-4" />
              </span>
            </div>

            <dl className="mt-7 grid grid-cols-3 gap-3 border-t border-white/10 pt-6">
              {heroStats.map((stat) => (
                <div key={stat.label}>
                  <dt className="min-h-6 font-mono text-[9.5px] uppercase leading-tight tracking-[0.14em] text-haze">
                    {stat.label}
                  </dt>
                  <dd className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-ink">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-6 space-y-3 border-t border-white/10 pt-6 text-[13px]">
              <p className="flex items-center gap-2.5 text-muted">
                <Icon name="pin" className="h-4 w-4 text-haze" />
                {profile.location}
              </p>
              <p className="flex items-center gap-2.5 text-muted">
                <Icon name="briefcase" className="h-4 w-4 text-haze" />
                <span className="truncate">{currentFocus}</span>
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-haze">
                Now
              </span>
              <span className="flex items-center gap-2 text-[12px] text-ink">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                Building in public
              </span>
            </div>
          </TiltCard>
        </Reveal>
      </div>
    </section>
  );
}
