/* ==========================================================================
   PORTFOLIO CONTENT — this is the only file you need to edit.
   --------------------------------------------------------------------------
   Everything rendered on the page comes from the exports below, so you can
   add / remove / reorder items without touching a single component.
   ========================================================================== */

/* Public-folder assets (the project images and the resume PDF) are copied out
   of /public untouched, so Vite cannot rewrite their URLs the way it does for
   files in index.html. BASE_URL keeps them working when the site is served
   from a subpath — GitHub Pages serves this one from /PersonalPortfolio/. */
const publicUrl = (path) => `${import.meta.env.BASE_URL}${path}`;

/* --------------------------------------------------------------------------
   1. PROFILE  →  name, role, links, resume
   -------------------------------------------------------------------------- */
export const profile = {
  name: "Racell M. Celerio",
  firstName: "Racell M.",
  lastName: "Celerio",
  initials: "RC",
  role: "Full-Stack Developer & Data Analyst",
  // Two sentences max — this is the hero value proposition.
  valueProp:
    "I build fast, accessible web products and turn messy data into decisions that ship. Four years of shipping interfaces people actually enjoy using, backed by a decade of curiosity about how things work.",
  email: "racell.celerio@lspu.edu.ph",
  location: "Remote · UTC+2",
  availability: "Open to new opportunities",
  // Drop your PDF in /public and point here (a sample resume.pdf ships with the project).
  resumeUrl: publicUrl("resume.pdf"),
};

/* Quick numbers shown in the hero card */
export const heroStats = [
  { label: "Years building", value: "4+" },
  { label: "Projects shipped", value: "30+" },
  { label: "Certifications", value: "4" },
];

/* The "Currently" line in the hero card */
export const currentFocus = "Leading the analytics platform at a Series A fintech";

/* --------------------------------------------------------------------------
   2. SOCIAL LINKS  →  icon must match a key in src/components/Icons.jsx
   -------------------------------------------------------------------------- */
export const socials = [
  { label: "GitHub", href: "https://github.com/RacellCommits", icon: "github" },
  // Add these back once the profiles exist — until then no icon is shown, because a link to a
  // guessed handle is worse than no link at all. Uncomment and drop in the real URL:
  // { label: "LinkedIn", href: "https://www.linkedin.com/in/YOUR-HANDLE", icon: "linkedin" },
  // { label: "X / Twitter", href: "https://x.com/YOUR-HANDLE", icon: "x" },
  { label: "Email", href: "mailto:racell.celerio@lspu.edu.ph", icon: "mail" },
];

/* --------------------------------------------------------------------------
   3. ABOUT + EXPERIENCE SNAPSHOT  →  bento grid
   -------------------------------------------------------------------------- */
export const about = {
  intro: [
    "I'm a product-minded engineer who sits comfortably between design and data. My work usually starts with a messy spreadsheet or a half-finished Figma file and ends with something in production that quietly saves a team hours every week.",
    "Today I focus on front-end architecture and analytics tooling: design systems that stay consistent, dashboards that answer questions in one glance, and interfaces that stay fast on a mid-range phone.",
  ],
  // Pulled out as a pull-quote in the philosophy card
  philosophy: "Good software feels inevitable. If someone has to think about the interface, the interface has failed.",
  principles: [
    { title: "Clarity over cleverness", text: "Readable code, obvious layouts, no mystery buttons." },
    { title: "Performance is a feature", text: "Ship less JavaScript and measure before optimising." },
    { title: "Accessible by default", text: "Keyboard paths and contrast are part of the spec, not the polish." },
  ],
  // Small key/value list in the facts card
  facts: [
    { label: "Based in", value: "Remote — UTC+2" },
    { label: "Focus", value: "Product engineering & analytics" },
    { label: "Experience", value: "4+ years professional" },
    { label: "Languages", value: "English, Hebrew" },
  ],
  // Vertical timeline — add or remove milestones freely
  timeline: [
    {
      year: "2026",
      title: "Senior Product Engineer",
      org: "Fintech · Analytics platform",
      text: "Leading the self-serve reporting suite used by 12k+ merchants.",
    },
    {
      year: "2024",
      title: "Full-stack Developer",
      org: "Product studio",
      text: "Shipped eight client products end-to-end; introduced the design system.",
    },
    {
      year: "2023",
      title: "Front-end Developer",
      org: "Digital agency",
      text: "Built marketing sites and internal tools; fell for data visualisation.",
    },
    {
      year: "2022",
      title: "First production release",
      org: "Self-taught → professional",
      text: "Turned a side project into a paid contract and never looked back.",
    },
  ],
};

/* --------------------------------------------------------------------------
   4. SKILLS  →  filter tabs + proficiency meters
   `category` must match one of the ids below.
   `abbr` is the 2–3 character monogram shown on the card.
   `level` is a 0–100 proficiency value used by the meter.
   -------------------------------------------------------------------------- */
export const skillCategories = [
  { id: "all", label: "All", accent: "#e2e8f0" },
  { id: "frontend", label: "Frontend", accent: "#a5b4fc" },
  { id: "backend", label: "Backend", accent: "#67e8f9" },
  { id: "data", label: "Data", accent: "#6ee7b7" },
  { id: "tools", label: "Tools & Cloud", accent: "#fcd34d" },
];

export const skills = [
  // Frontend
  { name: "React", category: "frontend", abbr: "Re", level: 94 },
  { name: "TypeScript", category: "frontend", abbr: "TS", level: 91 },
  { name: "Next.js", category: "frontend", abbr: "Nx", level: 88 },
  { name: "Tailwind CSS", category: "frontend", abbr: "Tw", level: 93 },
  { name: "Framer Motion", category: "frontend", abbr: "Fm", level: 84 },
  // Backend
  { name: "Node.js", category: "backend", abbr: "Nd", level: 89 },
  { name: "Python", category: "backend", abbr: "Py", level: 86 },
  { name: "PostgreSQL", category: "backend", abbr: "Pg", level: 84 },
  { name: "GraphQL", category: "backend", abbr: "Gq", level: 78 },
  { name: "FastAPI", category: "backend", abbr: "Fa", level: 82 },
  // Data
  { name: "SQL", category: "data", abbr: "SQL", level: 92 },
  { name: "Pandas", category: "data", abbr: "Pd", level: 85 },
  { name: "Power BI", category: "data", abbr: "BI", level: 80 },
  { name: "dbt", category: "data", abbr: "dbt", level: 74 },
  { name: "Data Viz", category: "data", abbr: "Dv", level: 87 },
  // Tools & Cloud
  { name: "Git & GitHub", category: "tools", abbr: "Git", level: 92 },
  { name: "Docker", category: "tools", abbr: "Dk", level: 80 },
  { name: "AWS", category: "tools", abbr: "AWS", level: 77 },
  { name: "Vercel", category: "tools", abbr: "Vc", level: 88 },
  { name: "Figma", category: "tools", abbr: "Fg", level: 85 },
];

/* --------------------------------------------------------------------------
   5. PROJECTS  →  bento grid
   `image`  : put thumbnails in /public/img and reference them from the root.
   `span`   : how many columns the card takes on the lg bento grid (6 columns).
   `featured`: marks the large card (bigger type, image on top).
   `live` / `repo`: real URLs, or null to hide that button (no placeholder links ship).
   -------------------------------------------------------------------------- */
export const projects = [
  {
    id: "northwind",
    title: "Northwind Analytics",
    tagline: "Self-serve analytics for product teams",
    description:
      "A warehouse-native reporting suite that turns 40M+ daily events into sub-second dashboards. Includes a query builder, saved views and role-based access behind one typed API.",
    image: publicUrl("img/northwind.jpg"),
    tech: ["Next.js", "TypeScript", "D3.js", "ClickHouse"],
    live: null, // TODO: deployed URL, e.g. "https://northwind.app" — null hides the button
    repo: null, // TODO: repository URL — null hides the button
    span: "lg:col-span-4",
    featured: true,
    year: "2026",
  },
  {
    id: "pulse",
    title: "Pulse",
    tagline: "Real-time team health, without the meetings",
    description:
      "A live workspace where squads log focus, blockers and wins. Realtime presence plus a weekly digest keeps managers out of the way.",
    image: publicUrl("img/pulse.jpg"),
    tech: ["React", "Socket.IO", "Redis", "Node.js"],
    live: null, // TODO: deployed URL, e.g. "https://northwind.app" — null hides the button
    repo: null, // TODO: repository URL — null hides the button
    span: "lg:col-span-2",
  },
  {
    id: "atlas",
    title: "Atlas UI",
    tagline: "A 60-component design system",
    description:
      "Accessible, themeable React primitives with tokens, docs and visual regression tests. Adopted by four internal products and cut new-screen build time roughly in half.",
    image: publicUrl("img/atlas.jpg"),
    tech: ["React", "TypeScript", "Storybook", "Vitest"],
    live: null, // TODO: deployed URL, e.g. "https://northwind.app" — null hides the button
    repo: null, // TODO: repository URL — null hides the button
    span: "lg:col-span-3",
  },
  {
    id: "ecoroute",
    title: "EcoRoute",
    tagline: "Route planning for low-emission fleets",
    description:
      "A FastAPI service that scores delivery routes by CO₂ output and travel time, wrapped in a map-first interface dispatchers actually use.",
    image: publicUrl("img/ecoroute.jpg"),
    tech: ["Python", "FastAPI", "PostGIS", "Mapbox"],
    live: null, // TODO: deployed URL, e.g. "https://northwind.app" — null hides the button
    repo: null, // TODO: repository URL — null hides the button
    span: "lg:col-span-3",
  },
];

/* --------------------------------------------------------------------------
   6. CERTIFICATES  →  card grid + accessible modal
   Clicking a card opens a glass lightbox with the preview, issuer, date,
   credential ID and a verification link. `accent` tints the certificate.
   -------------------------------------------------------------------------- */
export const certificates = [
  {
    id: "aws-saa",
    title: "AWS Certified Solutions Architect – Associate",
    issuer: "Amazon Web Services",
    issued: "March 2025",
    credentialId: "AWS-SAA-8F2K9L4Q",
    verifyUrl: "https://aws.amazon.com/verification",
    accent: "#fbbf24",
    skills: ["VPC design", "IAM", "Cost optimisation", "High availability"],
  },
  {
    id: "pl-300",
    title: "Microsoft Certified: Power BI Data Analyst Associate",
    issuer: "Microsoft",
    issued: "February 2025",
    credentialId: "PL300-9K2L4M7",
    verifyUrl: "https://learn.microsoft.com/credentials",
    accent: "#facc15",
    skills: ["Data modelling", "DAX", "Report design"],
  },
  {
    id: "google-da",
    title: "Google Data Analytics Professional Certificate",
    issuer: "Google · Coursera",
    issued: "November 2024",
    credentialId: "GDA-4X7Q2M9",
    verifyUrl: "https://www.coursera.org/account/accomplishments",
    accent: "#60a5fa",
    skills: ["SQL", "R", "Data cleaning", "Tableau"],
  },
  {
    id: "meta-fe",
    title: "Meta Front-End Developer Professional Certificate",
    issuer: "Meta · Coursera",
    issued: "June 2024",
    credentialId: "MFE-7H3N5R2",
    verifyUrl: "https://www.coursera.org/account/accomplishments",
    accent: "#818cf8",
    skills: ["React", "JavaScript", "UX fundamentals", "Version control"],
  },
];

/* Navigation order — ids must match the <section id="..."> values */
export const navLinks = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "certificates", label: "Certificates" },
  { id: "contact", label: "Contact" },
];
