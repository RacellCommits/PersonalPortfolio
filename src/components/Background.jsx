/**
 * Ambient background: three slow-moving radial gradient orbs behind a frosted
 * grid, giving the glass surfaces something to blur. Purely decorative.
 */
export default function Background() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-night" />

      {/* Ambient orbs — animation + colours live in src/index.css (.orb-*) */}
      <div className="orb orb-a" />
      <div className="orb orb-b" />
      <div className="orb orb-c" />

      {/* Faint technical grid, masked to fade out */}
      <div className="grid-lines absolute inset-0 opacity-60" />

      {/* Soft top light + bottom vignette keep text contrast high */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_45%_at_50%_-5%,rgba(165,180,252,0.12),transparent_70%)]" />
      <div className="absolute inset-x-0 bottom-0 h-72 bg-gradient-to-t from-night via-night/80 to-transparent" />
    </div>
  );
}
