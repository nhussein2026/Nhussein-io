// Skills with proof (decision D1): each skill points to the places I used it, and
// About draws them on one time axis. Each place has dates, so the page can say
// "since Feb 2025" without anyone typing it. Paid work is marked as such.
// Link a repository of mine only once it is on the SHOWN list in scripts/fetch-repos.mjs.
// Ghiras stays out (I8, 5 Dec: a team build with Replit Agent).

export type Place = {
  label: string;
  // "Mon YYYY". No end means it is still going.
  start: string;
  end?: string;
  work?: boolean;
  href?: string;
};
export type Skill = { name: string; group: string; used: Place[] };

const gh = (repo: string) => `https://github.com/nhussein2026/${repo}`;

const at = {
  veribir: { label: "Veribir", start: "Feb 2025", work: true, href: "#experience" },
  eartech: {
    label: "EARTech",
    start: "Dec 2023",
    end: "Feb 2024",
    work: true,
    href: "#experience",
  },
  quiz: {
    label: "quiz app",
    start: "Dec 2022",
    end: "Jan 2023",
    href: gh("quiz-managemnt-system"),
  },
  devlab: { label: "DevLab", start: "Jan 2024", href: gh("DevLab") },
  // Safha moved from WordPress to Astro on 31 Mar 2025 (first commit of the Astro repository).
  safha: { label: "Safha", start: "Mar 2025", href: "/work/safha/" },
  eskici: { label: "Eskici", start: "Nov 2024", end: "Jul 2025", href: "/work/eskici/" },
  mawaheb: { label: "Mawaheb", start: "Jun 2025", href: "/work/mawaheb/" },
  bootcamp: { label: "AI bootcamp", start: "May 2026", end: "May 2026" },
  learnTurkish: { label: "learn-turkish", start: "Apr 2026", href: gh("learn-turkish") },
  careerCopilot: { label: "career-copilot", start: "Jul 2026", href: "/work/career-copilot/" },
  hop: { label: "Hop", start: "Sep 2026", href: "/work/hop/" },
  wanderly: {
    label: "Wanderly",
    start: "Oct 2026",
    end: "Nov 2026",
    href: gh("brewhaus-practicum-learning-travel-agency"),
  },
  rafiq: { label: "Rafiq", start: "Oct 2026", end: "Oct 2026", href: gh("Rafiq-ai") },
  site: { label: "this site", start: "Nov 2026", href: gh("Nhussein-io") },
} satisfies Record<string, Place>;

export const skills: Skill[] = [
  { name: "TypeScript", group: "Languages", used: [at.veribir, at.learnTurkish, at.hop, at.site] },
  { name: "JavaScript", group: "Languages", used: [at.devlab, at.eskici, at.mawaheb, at.wanderly] },
  { name: "Python", group: "Languages", used: [at.bootcamp, at.careerCopilot, at.rafiq] },
  { name: "Java", group: "Languages", used: [at.quiz] },
  { name: "Astro", group: "Frontend", used: [at.veribir, at.safha, at.learnTurkish, at.site] },
  { name: "React", group: "Frontend", used: [at.eskici, at.mawaheb, at.hop, at.wanderly] },
  {
    name: "Node.js and Express",
    group: "Backend",
    used: [at.eartech, at.eskici, at.mawaheb, at.hop, at.wanderly],
  },
  {
    name: "SQL (MySQL, PostgreSQL, SQLite)",
    group: "Backend",
    used: [at.quiz, at.hop, at.wanderly],
  },
  { name: "MongoDB", group: "Backend", used: [at.eskici, at.mawaheb] },
  {
    name: "AI-assisted engineering",
    group: "Practice",
    used: [at.veribir, at.careerCopilot, at.hop],
  },
  { name: "GitHub Actions CI", group: "Practice", used: [at.careerCopilot, at.site] },
];
