/**
 * One-off generator for the resume at public/resume.pdf.
 * Run with: node scripts/make-resume.mjs   (then: npm run build)
 *
 * Content mirrors src/data/portfolio.js, which was filled in from the CV
 * supplied in December 2026. Keep the two in step when either changes.
 */
import { writeFileSync, mkdirSync } from "node:fs";

const PAGE_W = 595.28;
const PAGE_H = 841.89;
const MARGIN = 56;
const LINE = 13;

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

const text = (str, { size = 9.5, bold = false, gray = 0.15, gap = LINE } = {}) => {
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
  y -= 7;
  text(title.toUpperCase(), { size: 8.5, bold: true, gray: 0.45, gap: 11 });
  ops.push(`0.8 g ${MARGIN} ${y + 5} ${PAGE_W - MARGIN * 2} 0.5 re f 0.15 g`);
  y -= 7;
};

text("Racell M. Celerio", { size: 24, bold: true, gray: 0.05, gap: 17 });
text("Technical Works and Network Administrator", { size: 11, gray: 0.35, gap: 13 });
text("racellcelerio2014@gmail.com  ·  +63 948 199 6309  ·  San Pablo City, Laguna (UTC+8)", {
  size: 9,
  gray: 0.4,
  gap: 11,
});
text("github.com/RacellCommits", { size: 9, gray: 0.4, gap: 18 });
rule();

section("Profile");
text(
  "Two years as technical staff at Laguna State Polytechnic University: campus servers and network",
  { size: 9.2, gray: 0.2 }
);
text("equipment kept running, connectivity kept stable, and students and staff helped until their", {
  size: 9.2,
  gray: 0.2,
});
text("problem was solved. BS in Information Technology, 2022, major in web and mobile development.", {
  size: 9.2,
  gray: 0.2,
  gap: 16,
});

const roles = [
  {
    title: "Technical Staff — Laguna State Polytechnic University (2024-2026)",
    lines: [
      "Maintained campus servers and network equipment, keeping internet connectivity stable.",
      "Provided technical support and troubleshooting for students and staff.",
      "Contributed ideas for the design and build of the campus website.",
    ],
  },
  {
    title: "Marketing Encoder — QB7 Construction, Main Branch",
    lines: [
      "Installed hardware and software, and kept the office machines running.",
      "Edited photos and videos for company materials.",
      "Encoded marketing records and kept the documentation up to date.",
    ],
  },
  {
    title: "Photo & Video Editor — On-the-Job Training, LSPU San Pablo City Campus",
    lines: [
      "Edited photos and videos for campus use.",
      "Assisted with hardware and software installation and wrote the documentation.",
    ],
  },
];

section("Experience");
for (const role of roles) {
  text(role.title, { size: 9.6, bold: true, gray: 0.12, gap: 11 });
  for (const line of role.lines) text(`-  ${line}`, { size: 9.2, gray: 0.28, gap: 11 });
  y -= 2;
}

section("Education");
text("BS Information Technology — Laguna State Polytechnic University (2018-2022)", {
  size: 9.2,
  gray: 0.28,
});
text("   Major in web and mobile application development. San Pablo City Campus.", {
  size: 9.2,
  gray: 0.35,
  gap: 11,
});
text("Senior High School — AMA Computer Learning Center (2016-2018)", {
  size: 9.2,
  gray: 0.28,
});
text("High School — Del Remedio National High School (2012-2016)", {
  size: 9.2,
  gray: 0.28,
  gap: 16,
});

section("Skills");
text("IT support: hardware maintenance, software installation, network troubleshooting", {
  size: 9.2,
  gray: 0.28,
});
text("Servers and networks: server maintenance, network equipment, stable connectivity", {
  size: 9.2,
  gray: 0.28,
});
text("Media: video editing, photo editing (Adobe After Effects)", { size: 9.2, gray: 0.28 });
text("Web and data: React, JavaScript, HTML, CSS, SQL, Excel | English, Filipino", {
  size: 9.2,
  gray: 0.28,
  gap: 16,
});

section("Certificates & Seminars");
text("Data Science and Analytics: Core Concepts and Practices — June 2024", {
  size: 9.2,
  gray: 0.28,
});
text("Ensuring Data Privacy in Cloud Computing — February 2024", { size: 9.2, gray: 0.28 });
text("Cyber Hygiene and Digital Citizenship — February 2024", { size: 9.2, gray: 0.28 });
text("Civil Service Examination, Professional level — Civil Service Commission, March 2023", {
  size: 9.2,
  gray: 0.28,
});
text("Basic Motion Graphics using Adobe After Effects — May 2022", { size: 9.2, gray: 0.28 });
text("Basic Microsoft Excel Application — April 2022", { size: 9.2, gray: 0.28 });
text("Y4iT information technology congress — 2017 and 2019", {
  size: 9.2,
  gray: 0.28,
  gap: 16,
});

section("Reference");
text("Roi Christopher Alamban — Researcher, University of the Philippines Los Banos", {
  size: 9.2,
  gray: 0.28,
});
text("Contact details on request.", { size: 9.2, gray: 0.35 });

/* The generator has no pagination: anything below the bottom margin is simply
   lost off the page, so print what is left for the next edit. */
console.log(`Space left below the last line: ${(y - MARGIN).toFixed(0)}pt`);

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
