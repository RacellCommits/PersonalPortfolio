import Reveal from "./Reveal";

/** Consistent section header: mono eyebrow, display title, optional aside copy. */
export default function SectionHeading({ eyebrow, title, description }) {
  return (
    <Reveal className="mb-10 flex flex-col gap-5 sm:mb-14 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        <p className="eyebrow flex items-center gap-2.5">
          <span aria-hidden="true" className="h-px w-7 bg-glow/50" />
          {eyebrow}
        </p>
        <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.1] tracking-[-0.03em] text-ink sm:text-4xl">
          {title}
        </h2>
      </div>
      {description ? (
        <p className="max-w-sm text-sm leading-relaxed text-muted md:text-right">{description}</p>
      ) : null}
    </Reveal>
  );
}
