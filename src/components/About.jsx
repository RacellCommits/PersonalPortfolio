import Icon from "./Icons";
import Portrait from "./Portrait";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { about, profile } from "../data/portfolio";

/** Bento-style about + experience snapshot. */
export default function About() {
  return (
    <section id="about" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="About"
          title="Keeping a campus running, and building alongside it."
          description="A BS in Information Technology from Laguna State Polytechnic University, two years of campus IT work, and the jobs and courses around it."
        />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-6 md:gap-5">
          {/* Background */}
          <Reveal className="md:col-span-4">
            <article className="glass glass-hover spotlight h-full rounded-3xl p-6 sm:p-8">
              <div className="flex items-center gap-2.5">
                <span className="grid h-8 w-8 place-items-center rounded-lg border border-white/10 bg-white/[0.05] text-glow">
                  <Icon name="layers" className="h-4 w-4" />
                </span>
                <h3 className="font-display text-base font-semibold tracking-tight text-ink">
                  Background
                </h3>
              </div>

              <div className="mt-5 space-y-4 text-[14.5px] leading-relaxed text-muted">
                {about.intro.map((paragraph) => (
                  <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap gap-2">
                {about.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[10.5px] uppercase tracking-[0.12em] text-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          </Reveal>

          {/* Philosophy */}
          <Reveal delay={90} className="md:col-span-2">
            <article className="glass glass-hover spotlight flex h-full flex-col rounded-3xl p-6 sm:p-7">
              <span className="text-glow/60">
                <Icon name="quote" className="h-5 w-5" />
              </span>
              <p className="mt-4 font-display text-[17px] font-medium leading-snug tracking-[-0.01em] text-ink">
                “{about.philosophy}”
              </p>

              <ul className="mt-6 space-y-4 border-t border-white/10 pt-6">
                {about.principles.map((principle, index) => (
                  <li key={principle.title} className="flex gap-3">
                    <span className="mt-0.5 font-mono text-[10px] tracking-widest text-haze">
                      0{index + 1}
                    </span>
                    <div>
                      <p className="text-[13px] font-semibold text-ink">{principle.title}</p>
                      <p className="mt-1 text-[12.5px] leading-relaxed text-muted">
                        {principle.text}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>

          {/* Experience */}
          <Reveal delay={120} className="md:col-span-6">
            <article className="glass glass-hover h-full rounded-3xl p-6 sm:p-8">
              <h3 className="font-display text-base font-semibold tracking-tight text-ink">
                Experience
              </h3>

              <div className="mt-6 grid gap-6 sm:grid-cols-3">
                {about.experience.map((role) => (
                  <div key={role.title}>
                    {role.year ? (
                      <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-glow/90">
                        {role.year}
                      </p>
                    ) : null}
                    <p className="mt-1.5 text-[13.5px] font-semibold text-ink">{role.title}</p>
                    <p className="text-[11.5px] leading-snug text-haze">{role.org}</p>
                    <ul className="mt-3 space-y-2">
                      {role.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex gap-2 text-[12.5px] leading-relaxed text-muted"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-glow/60"
                          />
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </article>
          </Reveal>

          {/* Education */}
          <Reveal delay={140} className="md:col-span-4">
            <article className="glass glass-hover h-full rounded-3xl p-6 sm:p-8">
              <h3 className="font-display text-base font-semibold tracking-tight text-ink">
                Education
              </h3>

              <ol className="relative mt-6 space-y-5 border-l border-white/10 pl-5">
                {about.timeline.map((item, index) => (
                  <li key={item.year + item.title} className="relative">
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[27px] top-1.5 grid h-3 w-3 place-items-center rounded-full border ${
                        index === 0
                          ? "border-glow/60 bg-glow/80 shadow-[0_0_12px_rgba(165,180,252,0.6)]"
                          : "border-white/20 bg-night-soft"
                      }`}
                    />
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <span className="font-mono text-[11px] tracking-widest text-glow/90">
                        {item.year}
                      </span>
                      <span className="text-[13.5px] font-semibold text-ink">{item.title}</span>
                      <span className="text-[11.5px] text-haze">{item.org}</span>
                    </div>
                    {item.text ? (
                      <p className="mt-1 text-[12.5px] leading-relaxed text-muted">{item.text}</p>
                    ) : null}
                  </li>
                ))}
              </ol>
            </article>
          </Reveal>

          {/* Quick facts */}
          <Reveal delay={190} className="md:col-span-2">
            <article className="glass glass-hover h-full rounded-3xl p-6 sm:p-7">
              <div className="flex items-center gap-3.5">
                <Portrait
                  src={profile.photo}
                  initials={profile.initials}
                  alt={`Photo of ${profile.name}`}
                  className="h-16 w-16 rounded-2xl text-lg"
                  imgClassName="object-[center_20%]"
                />
                <div className="min-w-0">
                  <h3 className="font-display text-base font-semibold tracking-tight text-ink">
                    At a glance
                  </h3>
                  <p className="mt-0.5 text-[11.5px] leading-snug text-haze">{profile.role}</p>
                </div>
              </div>
              <dl className="mt-5 space-y-4 border-t border-white/10 pt-5">
                {about.facts.map((fact) => (
                  <div key={fact.label}>
                    <dt className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-haze">
                      {fact.label}
                    </dt>
                    <dd className="mt-1 text-[13px] font-medium text-ink">{fact.value}</dd>
                  </div>
                ))}
              </dl>

              <a
                href="#contact"
                className="mt-6 inline-flex items-center gap-1.5 text-[12.5px] font-medium text-glow transition-colors hover:text-glow-2"
              >
                Let's work together
                <Icon name="arrowRight" className="h-3.5 w-3.5" />
              </a>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
