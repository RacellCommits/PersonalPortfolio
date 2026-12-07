import { useState } from "react";
import Icon from "./Icons";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import CertificateModal from "./CertificateModal";
import { certificates } from "../data/portfolio";

/**
 * Certificate cards that open an accessible glass lightbox.
 * The whole card is a <button>, so it is reachable by Tab and activates with
 * Enter / Space. Inner elements are spans to keep the markup valid.
 */
export default function Certificates() {
  const [selected, setSelected] = useState(null);

  return (
    <section id="certificates" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Certificates"
          title="Credentials & certifications."
          description="Verified, current and relevant. Select any card to see the full credential and verify it at the source."
        />

        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-5 lg:grid-cols-4">
          {certificates.map((certificate, index) => (
            <Reveal key={certificate.id} delay={index * 70} as="li" className="h-full">
              <button
                type="button"
                onClick={() => setSelected(certificate)}
                aria-haspopup="dialog"
                aria-label={`View ${certificate.title} certificate`}
                className="glass glass-hover spotlight group flex h-full w-full flex-col rounded-3xl p-2.5 text-left"
              >
                {/* Mini certificate preview */}
                <span
                  className="relative block overflow-hidden rounded-2xl border border-white/10 p-4"
                  style={{
                    backgroundImage: `linear-gradient(160deg, ${certificate.accent}22, rgba(255,255,255,0.02) 55%)`,
                  }}
                >
                  <span className="flex items-start justify-between">
                    <span
                      className="grid h-8 w-8 place-items-center rounded-lg border border-white/15 bg-white/10 font-display text-[11px] font-bold"
                      style={{ color: certificate.accent }}
                    >
                      {certificate.issuer
                        .split(" ")
                        .slice(0, 2)
                        .map((word) => word[0])
                        .join("")}
                    </span>
                    <span style={{ color: certificate.accent }}>
                      <Icon name="verified" className="h-4 w-4 opacity-70" />
                    </span>
                  </span>

                  <span className="mt-6 block font-mono text-[8px] uppercase tracking-[0.2em] text-haze">
                    Certificate of completion
                  </span>
                  <span className="mt-1.5 line-clamp-2 font-display text-[12.5px] font-semibold leading-snug text-ink">
                    {certificate.title}
                  </span>
                  <span className="mt-3 block border-t border-white/10 pt-2 font-mono text-[9px] tracking-tight text-haze">
                    {certificate.issued}
                  </span>

                  {/* hover sheen */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 block opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    style={{
                      background: `radial-gradient(120% 90% at 0% 0%, ${certificate.accent}18, transparent 60%)`,
                    }}
                  />
                </span>

                {/* Meta */}
                <span className="flex flex-1 flex-col px-2 pb-1 pt-3.5">
                  <span className="block text-[10px] uppercase tracking-[0.14em] text-haze">
                    {certificate.issuer}
                  </span>
                  <span className="mt-1 line-clamp-2 text-[12.5px] font-medium leading-snug text-ink">
                    {certificate.title}
                  </span>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-3 text-[11px] font-medium text-glow">
                    View credential
                    <Icon
                      name="arrowUpRight"
                      className="h-3 w-3 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </span>
                </span>
              </button>
            </Reveal>
          ))}
        </ul>
      </div>

      <CertificateModal certificate={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
