/**
 * One-off generator for the placeholder resume at public/resume.pdf.
 * Run with: node scripts/make-resume.mjs  (then delete or keep for reruns)
 */
import { writeFileSync, mkdirSync } from "node:fs";

const PAGE_W = 595.28;
const PAGE_H = 841.89;
const MARGIN = 56;
const LINE = 15;

/* The base-14 Helvetica fonts only carry the standard Latin-1 glyph set through
   this simple encoder, so typographic punctuation is mapped down to ASCII
   characters that actually render (a silent drop would leave odd gaps). */
const asciiPunctuation = (text) =>
  text
    .replace(/·/g, "|")
    .replace(/•/g, "-")
    .replace(/[—–]/g, "-")
    .replace(/[’‘]/g, "'")
    .replace(/[“”]/g, '"');

const escapeText = (text) =>
  asciiPunctuation(text)
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)");

let y = PAGE_H - MARGIN;
const ops = [];

const text = (str, { size = 10, bold = false, gray = 0.15, gap = LINE } = {}) => {
  ops.push(
    `BT /${bold ? "F2" : "F1"} ${size} Tf ${gray} g 1 0 0 1 ${MARGIN} ${y} Tm (${escapeText(str)}) Tj ET`
  );
  y -= gap;
};

const rule = () => {
  ops.push(`0.85 g ${MARGIN} ${y + 4} ${PAGE_W - MARGIN * 2} 0.7 re f 0.15 g`);
  y -= 10;
};

const section = (title) => {
  y -= 8;
  text(title.toUpperCase(), { size: 8.5, bold: true, gray: 0.45, gap: 12 });
  ops.push(`0.8 g ${MARGIN} ${y + 5} ${PAGE_W - MARGIN * 2} 0.5 re f 0.15 g`);
  y -= 8;
};

text("Racell M. Celerio", { size: 24, bold: true, gray: 0.05, gap: 18 });
text("Full-Stack Developer & Data Analyst", { size: 11, gray: 0.35, gap: 14 });
text("racell.celerio@lspu.edu.ph  ·  +63 948 199 6309  ·  Remote (UTC+8)", {
  size: 9,
  gray: 0.4,
  gap: 12,
});
text("github.com/RacellCommits", { size: 9, gray: 0.4, gap: 20 });
rule();

section("Profile");
text(
  "Product-minded engineer working across front-end architecture and analytics tooling.",
  { size: 9.5, gray: 0.2 }
);
text("Design systems, dashboards and interfaces that stay fast on a mid-range phone.", {
  size: 9.5,
  gray: 0.2,
  gap: 18,
});

section("Experience");
const roles = [
  {
    title: "Senior Product Engineer — Fintech (2026–present)",
    lines: ["Lead the self-serve reporting suite used by 12k+ merchants."],
  },
  {
    title: "Full-stack Developer — Product studio (2024–2026)",
    lines: [
      "Shipped eight client products end-to-end; introduced the shared design system.",
      "Cut median build time for new screens by ~50% with tokens + primitives.",
    ],
  },
  {
    title: "Front-end Developer — Digital agency (2023–2024)",
    lines: ["Marketing sites and internal tools; first production data visualisations."],
  },
];

for (const role of roles) {
  text(role.title, { size: 10, bold: true, gray: 0.12, gap: 13 });
  for (const line of role.lines) text(`•  ${line}`, { size: 9.5, gray: 0.28, gap: 13 });
  y -= 3;
}

section("Skills");
text("Frontend: React, TypeScript, Next.js, Tailwind CSS, Framer Motion", { size: 9.5, gray: 0.28 });
text("Backend: Node.js, Python, FastAPI, PostgreSQL, GraphQL", { size: 9.5, gray: 0.28 });
text("Data: SQL, Pandas, Power BI, dbt, data visualisation", { size: 9.5, gray: 0.28 });
text("Tools: Git, Docker, AWS, Vercel, Figma", { size: 9.5, gray: 0.28, gap: 18 });

section("Certifications");
text("AWS Certified Solutions Architect – Associate — Amazon Web Services, 2025", {
  size: 9.5,
  gray: 0.28,
});
text("Microsoft Certified: Power BI Data Analyst Associate — Microsoft, 2025", {
  size: 9.5,
  gray: 0.28,
});
text("Google Data Analytics Professional Certificate — Google, 2024", {
  size: 9.5,
  gray: 0.28,
});
text("Meta Front-End Developer Professional Certificate — Meta, 2024", {
  size: 9.5,
  gray: 0.28,
});

const stream = ops.join("\n");
const objects = [
  "<< /Type /Catalog /Pages 2 0 R >>",
  "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
  `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGE_W} ${PAGE_H}] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>`,
  "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
  "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>",
  `<< /Length ${Buffer.byteLength(stream, "latin1")} >>\nstream\n${stream}\nendstream`,
];

let pdf = "%PDF-1.4\n";
const offsets = [];
objects.forEach((body, index) => {
  offsets.push(Buffer.byteLength(pdf, "latin1"));
  pdf += `${index + 1} 0 obj\n${body}\nendobj\n`;
});

const xrefStart = Buffer.byteLength(pdf, "latin1");
pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
offsets.forEach((offset) => {
  pdf += `${String(offset).padStart(10, "0")} 00000 n \n`;
});
pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF\n`;

mkdirSync("public", { recursive: true });
writeFileSync("public/resume.pdf", Buffer.from(pdf, "latin1"));
console.log("Wrote public/resume.pdf");
