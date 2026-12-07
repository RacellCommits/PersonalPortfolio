import Icon from "./Icons";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { projects } from "../data/portfolio";

/** Featured projects in a bento grid — hover zooms the thumbnail and lifts the border. */
export default function Projects() {
  return (
    <section id="projects" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Projects"
          title="Selected work."
          description="A few builds that show how I think about product, performance and data."
        />

        <div className="grid grid-cols-1 gap-4 md:gap-5 lg:grid-cols-6">
          {projects.map((project, index) => (
            <Reveal
              key={project.id}
              delay={index * 80}
              className={`group relative ${project.span ?? "lg:col-span-3"}`}
            >
              <article className="glass glass-hover spotlight flex h-full flex-col overflow-hidden rounded-3xl">
                {/* Thumbnail */}
                <div
                  className={`relative overflow-hidden ${
                    project.featured
                      ? "aspect-[16/9]"
                      : "aspect-[16/10] lg:grow"
                  }`}
                >
                  <img
                    src={project.image}
                    alt={`${project.title} preview`}
                    loading="lazy"
                    decoding="async"
                    width="1392"
                    height="752"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.06]"
                  />
                  {/* Readability + hover sheen */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-night/85 via-night/25 to-transparent"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[linear-gradient(120deg,rgba(165,180,252,0.18),transparent_45%)] opacity-0 transition-opacity duration-700 group-hover:opacity-100"
                  />

                  {project.featured ? (
                    <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-night/60 px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.16em] text-ink backdrop-blur">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                      Featured · {project.year}
                    </span>
                  ) : null}
                </div>

                {/* Body */}
                <div className={`flex flex-col p-5 sm:p-6 ${project.featured ? "flex-1" : ""}`}>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3
                        className={`font-display font-semibold tracking-[-0.02em] text-ink ${
                          project.featured ? "text-xl sm:text-2xl" : "text-base sm:text-lg"
                        }`}
                      >
                        {project.title}
                      </h3>
                      <p className="mt-1 text-[12.5px] text-glow/80">{project.tagline}</p>
                    </div>

                    {/* Only shown when the card actually links somewhere — an arrow implies a link */}
                    {project.live || project.repo ? (
                      <span
                        aria-hidden="true"
                        className="mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-muted transition-all duration-300 group-hover:border-glow/40 group-hover:text-ink"
                      >
                        <Icon name="arrowUpRight" className="h-3.5 w-3.5" />
                      </span>
                    ) : null}
                  </div>

                  <p className="mt-3 text-[13px] leading-relaxed text-muted">
                    {project.description}
                  </p>

                  {/* Tech pills */}
                  <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Tech stack">
                    {project.tech.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] tracking-tight text-slate-300"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>

                  {/* Links — an action only renders when the project has a real URL */}
                  {project.live || project.repo ? (
                    <div className="mt-auto flex items-center gap-4 pt-5">
                      {project.live ? (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-ink transition-colors hover:text-glow"
                        >
                          Live Demo
                          <Icon name="external" className="h-3.5 w-3.5" />
                        </a>
                      ) : null}
                      {project.live && project.repo ? (
                        <span aria-hidden="true" className="h-3 w-px bg-white/15" />
                      ) : null}
                      {project.repo ? (
                        <a
                          href={project.repo}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-muted transition-colors hover:text-ink"
                        >
                          <Icon name="github" className="h-3.5 w-3.5" />
                          GitHub
                        </a>
                      ) : null}
                    </div>
                  ) : null}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
