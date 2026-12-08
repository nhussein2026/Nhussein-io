// Identity and facts. These strings must match LinkedIn, GitHub and the CV word for word
// Change the dossier first, then this file.

export const profile = {
  name: "Nasser Hussein",
  headline: "Software Engineer · Computer Engineering M.Sc. student at İTÜ",
  secondLine: "I build full-stack TypeScript products.",
  why: "I care about understanding how things work and building them properly, so they keep working long after launch.",
  now: "Part-time Software Engineer at Veribir · M.Sc. student at İTÜ · based in Istanbul",
  openTo:
    "I am open to part-time software roles and long paid internships, remote full-time work if it fits, and research projects at İTÜ.",
  location: "Istanbul, Türkiye",
  email: "nhussein2026@gmail.com",
  cv: "/Nasser_Hussein_Resume.pdf",
  links: {
    github: "https://github.com/nhussein2026",
    linkedin: "https://www.linkedin.com/in/nhussein2026",
    source: "https://github.com/nhussein2026/Nhussein-io",
  },
} as const;

export type Experience = {
  title: string;
  org: string;
  terms: string;
  start: string;
  end: string;
  lines: string[];
};

// One line about each company, shown once above its roles on About. The LinkedIn text starts
// "Veribir puts…"; on About the company name sits right above it, so the line starts with the verb.
export const orgNotes: Record<string, string> = {
  "Veribir Technology Services Ltd":
    "Puts industrial manufacturers' product data online, straight from their existing databases, with every website built on one standard CMS structure.",
};

export const experience: Experience[] = [
  {
    title: "Software Engineer",
    org: "Veribir Technology Services Ltd",
    terms: "Part-time, remote",
    start: "Jul 2025",
    end: "present",
    lines: [
      "I build multilingual websites on that structure, from the interface to the backend.",
      "I use AI in the team's daily work, with MCP, Claude and Claude Code skills.",
      "I ship through pull requests with regular code review, following the team's shared components and standards.",
    ],
  },
  {
    title: "Software Engineer Intern",
    org: "Veribir Technology Services Ltd",
    terms: "Istanbul",
    start: "Feb 2025",
    end: "Jul 2025",
    lines: [
      "I learned the team's stack and standard CMS structure, then took on production tasks in the final month.",
    ],
  },
  {
    title: "Software Engineer Intern",
    org: "EARTech Information Technology",
    terms: "Istanbul",
    start: "Dec 2023",
    end: "Feb 2024",
    lines: [
      "An internship program covering team GitHub workflows, local development setup and Node.js basics.",
    ],
  },
];

export const education = [
  {
    degree: "M.Sc. in Computer Engineering (thesis)",
    school: "İstanbul Teknik Üniversitesi (İTÜ)",
    start: "Sep 2026",
    end: "present",
    line: "Turkish language preparation year",
  },
  {
    degree: "B.Sc. in Software Engineering",
    school: "İstanbul Nişantaşı Üniversitesi",
    start: "Oct 2021",
    end: "Jul 2025",
    line: "Taught in English. Graduation project: Eskici.",
  },
  {
    // A certificate with one date: LinkedIn gives only the issue date, Nov 2022.
    degree: "Full-Stack Software Development (certificate)",
    school: "YOUTHINK Academy / Woz U",
    end: "Nov 2022",
    line: "Graduation project: a book-review community, built by a team of three.",
  },
];

// Languages on one road (About): A1 → C1, then Native. C2 is left out: for Turkish, C1 is
// the top level a learner aims for. `at` is where I am, `goal` the next stop I am working toward.
// English sits at B1, the ETS mapping of TOEFL iBT 67 (42–71 = B1); no self-estimate on the
// site. Update it after the İTÜ English exam (Jan 2027). The score is valid until 1 Nov 2027.
export const languageStops = ["A1", "A2", "B1", "B2", "C1", "Native"] as const;
export type LanguageStop = (typeof languageStops)[number];

export const languages: {
  name: string;
  at: LanguageStop;
  goal?: LanguageStop;
  detail: string;
  note?: string;
}[] = [
  {
    name: "Turkish",
    at: "A2",
    goal: "C1",
    detail: "A2 now, aiming for C1",
    note: "İTÜ preparation year",
  },
  { name: "English", at: "B1", detail: "B1", note: "TOEFL iBT 67, Nov 2025" },
  { name: "Arabic", at: "Native", detail: "Native" },
];
