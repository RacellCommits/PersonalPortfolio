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
    "I build fast, accessible web products and turn messy data into decisions that ship. Two years of hands-on work, most recently as technical staff at Laguna State Polytechnic University.",
  email: "racell.celerio@lspu.edu.ph",
  phone: "+639481996309",
  phoneDisplay: "+63 948 199 6309",
  location: "Remote · UTC+8",
  availability: "Open to new opportunities",
  // Short status shown in the "Now" row of the hero profile card.
  now: "Open to developer roles",
  // Drop your PDF in /public and point here (a sample resume.pdf ships with the project).
  resumeUrl: publicUrl("resume.pdf"),
  /* Contact form delivery. Create a free form at https://web3forms.com (it only
     asks for the email address that should receive messages), copy the access
     key it gives you, and paste it between the quotes. While this is empty the
     form opens the visitor's mail app with the message pre-filled instead. */
  contactFormKey: "",
};

/* Quick numbers shown in the hero card */
export const heroStats = [
  { label: "Years of experience", value: "2" },
  { label: "Certifications", value: "4" },
];

/* --------------------------------------------------------------------------
   2. SOCIAL LINKS  →  icon must match a key in src/components/Icons.jsx
   -------------------------------------------------------------------------- */
export const socials = [
  { label: "GitHub", href: "https://github.com/RacellCommits", icon: "github" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/racell-celerio-9b092a232/",
    icon: "linkedin",
  },
  { label: "Facebook", href: "https://www.facebook.com/racellcelerio20", icon: "facebook" },
  { label: "Email", href: "mailto:racell.celerio@lspu.edu.ph", icon: "mail" },
];

/* --------------------------------------------------------------------------
   3. ABOUT + EXPERIENCE SNAPSHOT  →  bento grid
   -------------------------------------------------------------------------- */
export const about = {
  intro: [
    "For two years I was technical staff at Laguna State Polytechnic University. In practice that meant keeping the campus servers and network running, sitting with students and staff until their technical problems were actually solved, and contributing ideas to the design and build of the campus website.",
    "Outside of that job I worked through four certifications — Meta's front-end developer course, Google data analytics, Microsoft Power BI and AWS Solutions Architect — and this site is where I put them to use: built with React by hand rather than a page builder, because writing it was the point.",
  ],
  // Small tags under the intro paragraph
  tags: ["Campus IT support", "Servers & networking", "Front-end builds", "Data analytics"],
  // Pulled out as a pull-quote in the philosophy card
  philosophy: "Good software feels inevitable. If someone has to think about the interface, the interface has failed.",
  principles: [
    { title: "Clarity over cleverness", text: "Readable code, obvious layouts, no mystery buttons." },
    { title: "Performance is a feature", text: "Ship less JavaScript and measure before optimising." },
    { title: "Accessible by default", text: "Keyboard paths and contrast are part of the spec, not the polish." },
  ],
  // Small key/value list in the facts card
  facts: [
    { label: "Based in", value: "Remote — UTC+8" },
    { label: "Focus", value: "IT support & web development" },
    { label: "Experience", value: "2 years professional" },
    { label: "Languages", value: "English, Filipino (Tagalog)" },
  ],
  // Vertical timeline — newest first. `text` is optional.
  timeline: [
    {
      year: "2024 – 2026",
      title: "Technical Staff",
      org: "Laguna State Polytechnic University",
      text: "Maintained campus servers and network equipment, provided technical support and troubleshooting for students and staff, and contributed ideas for the design and build of the campus website.",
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
   5. CERTIFICATES  →  card grid + accessible modal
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
  { id: "certificates", label: "Certificates" },
  { id: "contact", label: "Contact" },
];
