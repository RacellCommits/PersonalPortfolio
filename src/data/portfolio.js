/* ==========================================================================
   PORTFOLIO CONTENT — this is the only file you need to edit.
   --------------------------------------------------------------------------
   Everything rendered on the page comes from the exports below, so you can
   add / remove / reorder items without touching a single component.

   Facts here come from the CV supplied in December 2026 (education, roles,
   seminars and contact details). Where the CV has no date or no issuing body,
   the entry leaves that field out instead of guessing.
   ========================================================================== */

/* Public-folder assets (the resume PDF) are copied out of /public untouched,
   so Vite cannot rewrite their URLs the way it does for files in index.html.
   BASE_URL keeps them working when the site is served from a subpath — GitHub
   Pages serves this one from /PersonalPortfolio/. */
const publicUrl = (path) => `${import.meta.env.BASE_URL}${path}`;

/* --------------------------------------------------------------------------
   1. PROFILE  →  name, role, links, resume
   -------------------------------------------------------------------------- */
export const profile = {
  name: "Racell M. Celerio",
  firstName: "Racell M.",
  lastName: "Celerio",
  initials: "RC",
  role: "Technical Works and Network Administrator",
  // Two sentences max — this is the hero value proposition.
  valueProp:
    "I keep computers, servers and campus networks running, and I stay with students and staff until their technical problem is solved. Two years as technical staff at Laguna State Polytechnic University.",
  email: "racellcelerio2014@gmail.com",
  phone: "+639481996309",
  phoneDisplay: "+63 948 199 6309",
  location: "San Pablo City, Laguna · UTC+8",
  availability: "Open to new opportunities",
  // Short status shown in the "Now" row of the hero profile card.
  now: "Open to IT support and network roles",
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
  { label: "Certificates & seminars", value: "7" },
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
  { label: "Email", href: "mailto:racellcelerio2014@gmail.com", icon: "mail" },
];

/* --------------------------------------------------------------------------
   3. ABOUT + EXPERIENCE SNAPSHOT  →  bento grid
   -------------------------------------------------------------------------- */
export const about = {
  intro: [
    "For two years I was technical staff at Laguna State Polytechnic University. In practice that meant keeping the campus servers and network running, sitting with students and staff until their technical problems were actually solved, and contributing ideas to the design and build of the campus website.",
    "I studied at the same university: a BS in Information Technology, major in web and mobile application development, finished in 2022. My on-the-job training was there too, editing photos and videos. I have also worked at QB7 Construction, where I installed hardware and software, edited photos and videos, and encoded marketing records.",
    "The courses below run from 2022 to 2024 — Excel, After Effects motion graphics, data science and analytics, data privacy and cyber hygiene — and I passed the professional Civil Service Examination in March 2023.",
  ],
  // Small tags under the intro paragraph
  tags: [
    "Campus IT support",
    "Servers & networking",
    "Video & photo editing",
    "Web & mobile development",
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
    { label: "Based in", value: "San Pablo City, Laguna" },
    { label: "Education", value: "BSIT, LSPU (2018–2022)" },
    { label: "Focus", value: "IT support & web development" },
    { label: "Experience", value: "2 years professional" },
    { label: "Languages", value: "English, Filipino (Tagalog)" },
  ],
  /* Roles, in the order the CV lists them. `year` is omitted where the CV
     gives no dates, so nothing on the page is an invented start date. */
  experience: [
    {
      year: "2024 – 2026",
      title: "Technical Staff",
      org: "Laguna State Polytechnic University",
      bullets: [
        "Maintained campus servers and network equipment, keeping internet connectivity stable.",
        "Provided technical support and troubleshooting for students and staff.",
        "Contributed ideas for the design and build of the campus website.",
      ],
    },
    {
      title: "Marketing Encoder",
      org: "QB7 Construction · Main Branch",
      bullets: [
        "Installed hardware and software, and kept the office machines running.",
        "Edited photos and videos for company materials.",
        "Encoded marketing records and kept the documentation up to date.",
      ],
    },
    {
      title: "Photo & Video Editor — On-the-Job Training",
      org: "Laguna State Polytechnic University · San Pablo City Campus",
      bullets: [
        "Edited photos and videos for campus use.",
        "Assisted with hardware and software installation.",
        "Wrote the documentation for the work done.",
      ],
    },
  ],
  // Vertical timeline — newest first. `text` is optional.
  timeline: [
    {
      year: "2018 – 2022",
      title: "BS Information Technology",
      org: "Laguna State Polytechnic University · San Pablo City Campus",
      text: "Major in web and mobile application development.",
    },
    {
      year: "2016 – 2018",
      title: "Senior High School",
      org: "AMA Computer Learning Center",
    },
    {
      year: "2012 – 2016",
      title: "High School",
      org: "Del Remedio National High School",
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
  { id: "support", label: "IT Support", accent: "#93c5fd" },
  { id: "media", label: "Media", accent: "#f9a8d4" },
  { id: "frontend", label: "Frontend", accent: "#a5b4fc" },
  { id: "backend", label: "Backend", accent: "#67e8f9" },
  { id: "data", label: "Data", accent: "#6ee7b7" },
  { id: "tools", label: "Tools & Cloud", accent: "#fcd34d" },
];

export const skills = [
  // IT support, servers and networks
  { name: "Hardware maintenance", category: "support", abbr: "Hw", level: 88 },
  { name: "Software installation", category: "support", abbr: "Sw", level: 90 },
  { name: "Network troubleshooting", category: "support", abbr: "Nt", level: 86 },
  { name: "Server maintenance", category: "support", abbr: "Sv", level: 84 },
  { name: "User support", category: "support", abbr: "Us", level: 90 },
  { name: "Documentation", category: "support", abbr: "Doc", level: 85 },
  { name: "English communication", category: "support", abbr: "En", level: 88 },
  // Photo and video work
  { name: "Video editing", category: "media", abbr: "Vd", level: 82 },
  { name: "Photo editing", category: "media", abbr: "Ph", level: 80 },
  { name: "Motion graphics", category: "media", abbr: "Mg", level: 78 },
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
  { name: "Excel", category: "data", abbr: "XL", level: 88 },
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
   Clicking a card opens a glass lightbox with the date, the type of
   credential and a one-line note. `issuer`, `hours`, `reference`, `format`,
   `signatory` and `verifyUrl` are optional and only render when a document
   gives them, so nothing claims a detail that does not exist. `accent` tints
   the card.

   `image` points at the scan of the certificate in /public/img/certificates.
   Drop a file with that exact name there and the dialog shows the real scan;
   while the file is missing the dialog keeps the drawn certificate panel.
   -------------------------------------------------------------------------- */
export const certificates = [
  {
    id: "data-science",
    title: "Data Science and Analytics: Core Concepts and Practices",
    kind: "Training",
    issuer: "DICT Region IV-A (CALABARZON)",
    date: "5 June 2024",
    hours: "3 training hours",
    reference: "TECH4ED_R4ALAG_DL-17-169",
    format: "Online, via Zoom",
    monogram: "DS",
    image: publicUrl("img/certificates/data-science.png"),
    accent: "#6ee7b7",
    note: "Three-hour training on the core concepts of data science and analytics and how they are practised, run by the DICT Tech4ED project for Region IV-A (CALABARZON).",
    signatory: "Felix S. Tabanao, Jr. — Regional Director, Region IV-A",
  },
  {
    id: "data-privacy-cloud",
    title: "Ensuring Data Privacy in Cloud Computing: Powering Tomorrow's Possibilities",
    // Shorter head for the card grid, where the full title would be cut short.
    cardTitle: "Ensuring Data Privacy in Cloud Computing",
    kind: "Webinar",
    issuer: "DICT Region II",
    date: "4 February 2024",
    hours: "2-hour webinar",
    format: "Online, via Zoom",
    monogram: "DP",
    image: publicUrl("img/certificates/data-privacy-cloud.png"),
    accent: "#67e8f9",
    note: "Two-hour webinar on keeping data private when it is stored and processed in the cloud.",
    signatory: "Engr. Pinky T. Jimenez, PECE, Ph.D. — Regional Director, DICT Region II",
  },
  {
    id: "cyber-hygiene",
    title: "Cyber Hygiene and Digital Citizenship",
    kind: "Seminar",
    date: "February 2024",
    monogram: "CH",
    accent: "#a5b4fc",
    note: "Seminar on the safe and responsible use of the internet and online accounts.",
  },
  {
    id: "csc-professional",
    title: "Civil Service Examination — Professional Level",
    kind: "Professional eligibility",
    issuer: "Civil Service Commission",
    date: "March 2023",
    monogram: "CSC",
    accent: "#fbbf24",
    note: "Passed the professional level of the Civil Service Examination, which grants eligibility for government positions.",
  },
  {
    id: "after-effects",
    title: "Basic Motion Graphics using Adobe After Effects",
    kind: "Webinar",
    issuer: "DICT Region IX & Basulta",
    date: "11 May 2022",
    hours: "3 hours",
    reference: "R9BST-2022-W018-1086",
    format: "Zoom and Facebook Live",
    monogram: "AE",
    image: publicUrl("img/certificates/after-effects.png"),
    accent: "#f9a8d4",
    note: "Three-hour webinar on basic motion graphics in Adobe After Effects, run by the DICT Region IX and Basulta training division.",
  },
  {
    id: "excel",
    title: "Basic Microsoft Excel Application",
    kind: "Training",
    issuer: "DICT Region III · Tech4ED",
    date: "20 April 2022",
    hours: "3 training hours",
    reference: "TECH4EDLC2-DL-2022-0420-6209",
    monogram: "XL",
    image: publicUrl("img/certificates/excel.png"),
    accent: "#facc15",
    note: "Second day of the three-day Digital Literacy Training of the DICT Region III Tech4ED project, worth three training hours.",
    signatory: "Engr. Reynaldo T. Sy — Director, DICT Region III",
  },
  {
    id: "y4it",
    title: "Y4iT Congress",
    kind: "Conference",
    date: "2017 & 2019",
    monogram: "Y4",
    accent: "#60a5fa",
    note: "Attended the Y4iT information technology congress in 2017 and 2019.",
  },
];

/* Navigation order — ids must match the <section id="..."> values */
export const navLinks = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "certificates", label: "Certificates" },
  { id: "contact", label: "Contact" },
];
