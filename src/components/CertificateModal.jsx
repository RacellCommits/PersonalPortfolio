import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Icon from "./Icons";
import { profile } from "../data/portfolio";

const FOCUSABLE =
  'a[href], button:not([disabled]), input, textarea, select, [tabindex]:not([tabindex="-1"])';

/**
 * Glass lightbox for a certificate.
 * Accessibility: role="dialog" + aria-modal, Escape closes, focus is trapped
 * inside the panel, body scroll is locked and focus returns to the card.
 */
export default function CertificateModal({ certificate, onClose }) {
  const panelRef = useRef(null);
  const closeRef = useRef(null);
  const isOpen = Boolean(certificate);

  /* The scan is used only while its file loads, so a missing file quietly
     leaves the drawn certificate panel in place. */
  const [scanOk, setScanOk] = useState(true);
  useEffect(() => setScanOk(true), [certificate?.id]);

  const handleKeyDown = useCallback(
    (event) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        onClose();
        return;
      }

      // Keep Tab focus inside the dialog
      if (event.key !== "Tab" || !panelRef.current) return;
      const nodes = Array.from(panelRef.current.querySelectorAll(FOCUSABLE)).filter(
        (node) => node.offsetParent !== null
      );
      if (nodes.length === 0) return;

      const first = nodes[0];
      const last = nodes[nodes.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    },
    [onClose]
  );

  useEffect(() => {
    if (!isOpen) return;

    const previouslyFocused = document.activeElement;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    // Move focus into the dialog once it has mounted.
    const frame = window.requestAnimationFrame(() => closeRef.current?.focus());

    return () => {
      window.cancelAnimationFrame(frame);
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = originalOverflow;
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus();
    };
  }, [isOpen, handleKeyDown]);

  return (
    <AnimatePresence>
      {isOpen ? (
        <div className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-6">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="absolute inset-0 bg-night/75 backdrop-blur-md"
            aria-hidden="true"
          />

          {/* Panel */}
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="certificate-modal-title"
            aria-describedby="certificate-modal-desc"
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="glass relative flex max-h-[90dvh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl shadow-2xl lg:max-w-6xl"
          >
            <div className="flex shrink-0 items-start justify-between gap-4 p-5 pb-4 sm:p-7 sm:pb-4">
              <div>
                {/* Below the sm breakpoint the decorative panel is hidden, so the
                    monogram moves up here to keep the same visual cue. */}
                <div className="flex items-center gap-2.5 sm:hidden">
                  <span
                    className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-white/15 bg-white/10 font-display text-[11px] font-bold"
                    style={{ color: certificate.accent }}
                  >
                    {certificate.monogram}
                  </span>
                  <p className="eyebrow">{certificate.kind}</p>
                </div>
                <p className="eyebrow hidden sm:block">{certificate.kind}</p>
                <h3
                  id="certificate-modal-title"
                  className="mt-2 font-display text-lg font-semibold leading-snug tracking-[-0.02em] text-ink sm:text-xl"
                >
                  {certificate.title}
                </h3>
              </div>

              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close certificate"
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/10 bg-white/[0.05] text-muted transition-colors hover:border-white/25 hover:text-ink"
              >
                <Icon name="close" className="h-4 w-4" />
              </button>
            </div>

            {/* On a laptop the scan gets the wider column, so the print is
                readable without opening the file. The phone layout stays one
                column. */}
            <div className="grid min-h-0 flex-1 auto-rows-max gap-5 overflow-y-auto px-5 pb-5 sm:grid-cols-2 sm:items-start sm:px-7 sm:pb-7 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
              {/* Real scan of the certificate, when the file exists. */}
              {certificate.image && scanOk ? (
                <a
                  href={certificate.image}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={`Open the full scan of ${certificate.title}`}
                  className="group block self-start overflow-hidden rounded-2xl border border-white/12 bg-white shadow-xl"
                >
                  <img
                    src={certificate.image}
                    alt={`Scanned certificate: ${certificate.title}`}
                    onError={() => setScanOk(false)}
                    className="block h-auto max-h-[120px] w-full object-contain sm:max-h-[52vh] lg:max-h-[68vh]"
                  />
                  <span className="flex items-center justify-center gap-1.5 bg-night/85 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-haze transition-colors group-hover:text-ink">
                    Open full size
                    <Icon name="arrowUpRight" className="h-2.5 w-2.5" />
                  </span>
                </a>
              ) : null}

              {/* Drawn panel, used only while no scan file is present. */}
              {certificate.image && scanOk ? null : (
              <div
                className="relative hidden self-start overflow-hidden rounded-2xl border border-white/12 p-5 sm:block"
                style={{
                  backgroundImage: `linear-gradient(155deg, ${certificate.accent}26, rgba(255,255,255,0.03) 55%), radial-gradient(120% 100% at 100% 100%, ${certificate.accent}18, transparent 60%)`,
                }}
              >
                <div className="flex items-start justify-between">
                  <span
                    className="grid h-11 w-11 place-items-center rounded-xl border border-white/15 bg-white/10 font-display text-sm font-bold"
                    style={{ color: certificate.accent }}
                  >
                    {certificate.monogram}
                  </span>
                  <Icon name="check" className="h-5 w-5" style={{ color: certificate.accent }} />
                </div>

                <p className="mt-7 font-mono text-[9px] uppercase tracking-[0.2em] text-haze">
                  On record for
                </p>
                <p className="mt-1.5 font-display text-xl font-semibold tracking-tight text-ink">
                  {profile.name}
                </p>
                <p className="mt-3 font-display text-[14px] font-medium leading-snug text-ink">
                  {certificate.title}
                </p>

                <div className="mt-7 flex items-end justify-between gap-3 border-t border-white/10 pt-3.5">
                  <div>
                    <p className="font-mono text-[8px] uppercase tracking-[0.18em] text-haze">
                      Date
                    </p>
                    <p className="mt-1 font-mono text-[10px] text-ink">{certificate.date}</p>
                  </div>
                </div>
              </div>
              )}

              {/* Details */}
              <div className="flex flex-col">
                <dl className="space-y-3.5">
                  {certificate.issuer ? (
                    <div>
                      <dt className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-haze">
                        Issued by
                      </dt>
                      <dd className="mt-1 text-[13px] text-ink">{certificate.issuer}</dd>
                    </div>
                  ) : null}
                  <div>
                    <dt className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-haze">
                      Date
                    </dt>
                    <dd className="mt-1 flex items-center gap-2 text-[13px] text-ink">
                      <Icon name="calendar" className="h-3.5 w-3.5 text-haze" />
                      {certificate.date}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-haze">
                      Type
                    </dt>
                    <dd className="mt-1 text-[13px] text-ink">{certificate.kind}</dd>
                  </div>
                  {certificate.hours || certificate.format ? (
                    <div className="grid grid-cols-2 gap-x-4 gap-y-3.5">
                      {certificate.hours ? (
                        <div>
                          <dt className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-haze">
                            Duration
                          </dt>
                          <dd className="mt-1 text-[13px] leading-snug text-ink">
                            {certificate.hours}
                          </dd>
                        </div>
                      ) : null}
                      {certificate.format ? (
                        <div>
                          <dt className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-haze">
                            Held
                          </dt>
                          <dd className="mt-1 text-[13px] leading-snug text-ink">
                            {certificate.format}
                          </dd>
                        </div>
                      ) : null}
                    </div>
                  ) : null}
                  {certificate.reference ? (
                    <div>
                      <dt className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-haze">
                        Certificate no.
                      </dt>
                      <dd className="mt-1 break-all font-mono text-[12px] text-ink">
                        {certificate.reference}
                      </dd>
                    </div>
                  ) : null}
                  {certificate.signatory ? (
                    <div>
                      <dt className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-haze">
                        Signed by
                      </dt>
                      <dd className="mt-1 text-[13px] leading-snug text-ink">
                        {certificate.signatory}
                      </dd>
                    </div>
                  ) : null}
                </dl>

                <p id="certificate-modal-desc" className="mt-5 text-[12px] leading-relaxed text-muted">
                  {certificate.note}
                </p>
              </div>
            </div>

            {/* Only shown when the CV actually gives a place to verify it. */}
            {certificate.verifyUrl ? (
              <div className="flex shrink-0 border-t border-white/10 bg-white/[0.02] p-4 sm:justify-end sm:px-7">
                <a
                  href={certificate.verifyUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="btn btn-primary btn-sm w-full sm:w-auto"
                >
                  Verify Credential
                  <Icon name="external" className="h-3.5 w-3.5" />
                </a>
              </div>
            ) : null}
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
