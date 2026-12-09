import { useEffect, useState } from "react";

/**
 * Square or round portrait photo.
 * Falls back to the "RC" monogram when the file is missing or fails to load, so
 * the layout never shows a broken image.
 */
export default function Portrait({
  src,
  initials,
  alt,
  className = "",
  imgClassName = "",
}) {
  const [failed, setFailed] = useState(false);

  // A new file must get a new chance, so clear the error when src changes.
  useEffect(() => {
    setFailed(false);
  }, [src]);

  const showPhoto = Boolean(src) && !failed;

  return (
    <span
      className={`relative grid shrink-0 place-items-center overflow-hidden border border-white/15 bg-gradient-to-br from-white/15 to-white/[0.03] font-display font-bold tracking-tight text-ink ${className}`}
    >
      {showPhoto ? (
        <img
          src={src}
          alt={alt || ""}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          className={`absolute inset-0 h-full w-full object-cover ${imgClassName}`}
        />
      ) : (
        <span aria-hidden={alt ? undefined : true}>{initials}</span>
      )}
    </span>
  );
}
