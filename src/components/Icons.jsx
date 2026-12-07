/**
 * Tiny inline icon set — no icon dependency, no network requests.
 * Add a new entry to `icons` to make it available by name.
 */

const strokeProps = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

const icons = {
  // --- Brands (filled paths) ---
  github: {
    fill: "currentColor",
    d: "M12 .5C5.73.5.5 5.74.5 12.02c0 5.03 3.26 9.29 7.79 10.79.57.1.78-.25.78-.55v-2.1c-3.17.69-3.84-1.53-3.84-1.53-.52-1.32-1.27-1.67-1.27-1.67-1.04-.71.08-.69.08-.69 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.68 1.25 3.33.96.1-.74.4-1.25.72-1.54-2.53-.29-5.19-1.27-5.19-5.65 0-1.25.45-2.27 1.18-3.07-.12-.29-.51-1.45.11-3.02 0 0 .96-.31 3.15 1.18a10.9 10.9 0 0 1 5.74 0c2.19-1.49 3.15-1.18 3.15-1.18.62 1.57.23 2.73.11 3.02.74.8 1.18 1.82 1.18 3.07 0 4.39-2.67 5.36-5.21 5.64.41.36.78 1.06.78 2.14v3.17c0 .3.2.66.79.55A11.53 11.53 0 0 0 23.5 12C23.5 5.74 18.27.5 12 .5Z",
  },
  linkedin: {
    fill: "currentColor",
    d: "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h3.96v12H3V9Zm6.5 0h3.8v1.64h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.88 2.65 4.88 6.1V21h-3.96v-5.6c0-1.34-.02-3.06-1.86-3.06-1.87 0-2.15 1.46-2.15 2.96V21H9.5V9Z",
  },
  x: {
    fill: "currentColor",
    d: "M18.9 2H22l-6.77 7.74L23 22h-6.9l-4.9-6.4L5.6 22H2.5l7.2-8.2L2 2h6.9l4.5 5.95L18.9 2Zm-1.2 18h1.9L7.4 3.9H5.4L17.7 20Z",
  },

  // --- UI icons (stroked) ---
  mail: { d: "M3 7.5A2.5 2.5 0 0 1 5.5 5h13A2.5 2.5 0 0 1 21 7.5v9a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 16.5v-9Z M3.6 7.6 12 13.1l8.4-5.5" },
  arrowUpRight: { d: "M7 17 17 7 M8.6 7H17v8.4" },
  arrowRight: { d: "M5 12h14 M13 6l6 6-6 6" },
  arrowDown: { d: "M12 5v14 M6 13l6 6 6-6" },
  arrowUp: { d: "M12 19V5 M6 11l6-6 6 6" },
  download: { d: "M12 4v11 M7.5 10.5 12 15l4.5-4.5 M5 19h14" },
  copy: { d: "M8 8V6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2 M4 8h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2Z" },
  check: { d: "M4.5 12.5 9.5 17.5 19.5 6.5" },
  close: { d: "M6 6l12 12 M18 6 6 18" },
  menu: { d: "M4 7h16 M4 12h16 M4 17h16" },
  external: { d: "M14 4h6v6 M20 4l-8 8 M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" },
  calendar: { d: "M7 3v3 M17 3v3 M4 9h16 M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z" },
  verified: { d: "M12 3l7 3v5.4c0 4.2-2.9 7.7-7 9.6-4.1-1.9-7-5.4-7-9.6V6l7-3Z M8.8 12l2.2 2.2 4.2-4.4" },
  spark: { d: "M12 3.5l1.7 4.6 4.6 1.7-4.6 1.7L12 16.1l-1.7-4.6L5.7 9.8l4.6-1.7L12 3.5Z M18.6 15l.7 1.9 1.9.7-1.9.7-.7 1.9-.7-1.9-1.9-.7 1.9-.7.7-1.9Z" },
  pin: { d: "M12 21s6.5-5.2 6.5-10.5a6.5 6.5 0 1 0-13 0C5.5 15.8 12 21 12 21Z M12 12.6a2.3 2.3 0 1 0 0-4.6 2.3 2.3 0 0 0 0 4.6Z" },
  briefcase: { d: "M4 8h16a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Z M9 8V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2" },
  code: { d: "M9 8l-4 4 4 4 M15 8l4 4-4 4" },
  layers: { d: "M12 3l9 5-9 5-9-5 9-5Z M3 13l9 5 9-5" },
  send: { d: "M20.5 3.5 3.8 10.2a.6.6 0 0 0 .05 1.12l6.3 2.3 2.3 6.3a.6.6 0 0 0 1.12.05L20.5 3.5Z M10.2 13.8 20.5 3.5" },
  filter: { d: "M4 6h16 M7 12h10 M10 18h4" },
  quote: { d: "M9 6.5C6.5 7.6 5 10 5 12.8 5 15.6 6.5 17.5 8.8 17.5c1.9 0 3.3-1.4 3.3-3.3 0-1.8-1.3-3.1-3-3.1h-.5c.2-1.3 1-2.4 2.2-3L9 6.5Zm8 0c-2.5 1.1-4 3.5-4 6.3 0 2.8 1.5 4.7 3.8 4.7 1.9 0 3.3-1.4 3.3-3.3 0-1.8-1.3-3.1-3-3.1h-.5c.2-1.3 1-2.4 2.2-3L17 6.5Z" },
};

export function Icon({ name, className = "h-4 w-4", ...props }) {
  const icon = icons[name];
  if (!icon) return null;

  const isFilled = Boolean(icon.fill);
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      className={className}
      {...(isFilled ? {} : strokeProps)}
      {...props}
    >
      <path d={icon.d} fill={icon.fill ?? "none"} />
    </svg>
  );
}

export default Icon;
