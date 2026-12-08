// Saves my GitHub contribution calendar (last 12 months) to src/data/contributions.json.
// The heatmap on /journey is drawn from this file at build time, so no visitor's
// browser ever calls GitHub.
//
// Sources, in order (I6):
//   1. GitHub's GraphQL API, when GITHUB_TOKEN or GH_TOKEN is set. In Actions the
//      workflow's own token is enough; no secret is needed.
//   2. The public contributions page (undocumented HTML, may change).
//   3. The committed file, unchanged. It only moves when someone commits it, so a
//      fallback here is reported loudly, and the page heading says how old it is.
// A failure never stops the build; it shows as a warning in the Actions run.
import { appendFile, readFile, writeFile } from "node:fs/promises";

const USER = "nhussein2026";
const OUT = new URL("../src/data/contributions.json", import.meta.url);
const MIN_DAYS = 300;

const LEVELS = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
};

async function fromApi(token) {
  const query = `query($login: String!) {
    user(login: $login) { contributionsCollection { contributionCalendar {
      weeks { contributionDays { date contributionCount contributionLevel } }
    } } }
  }`;
  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      "User-Agent": "nhussein-io-build",
    },
    body: JSON.stringify({ query, variables: { login: USER } }),
  });
  if (!res.ok) throw new Error(`API answered ${res.status}`);
  const json = await res.json();
  if (json.errors?.length) throw new Error(`API error: ${json.errors[0].message}`);
  const weeks = json.data?.user?.contributionsCollection?.contributionCalendar?.weeks;
  if (!weeks) throw new Error("API returned no calendar");
  return weeks
    .flatMap((w) => w.contributionDays)
    .map((d) => ({
      date: d.date,
      level: LEVELS[d.contributionLevel] ?? 0,
      count: d.contributionCount,
    }));
}

async function fromPage() {
  const res = await fetch(`https://github.com/users/${USER}/contributions`, {
    headers: { "User-Agent": "nhussein-io-build" },
  });
  if (!res.ok) throw new Error(`page answered ${res.status}`);
  const html = await res.text();

  // Each day cell: <td data-date="2026-01-31" id="contribution-day-component-x-y" data-level="2" ...>
  const cells = new Map();
  for (const m of html.matchAll(
    /<td[^>]*data-date="([\d-]+)"[^>]*id="([^"]+)"[^>]*data-level="(\d)"/g,
  )) {
    cells.set(m[2], { date: m[1], level: Number(m[3]), count: 0 });
  }
  // Exact counts live in the tooltips: <tool-tip for="contribution-day-component-x-y">3 contributions on ...
  for (const m of html.matchAll(/<tool-tip[^>]*for="([^"]+)"[^>]*>([^<]*)</g)) {
    const cell = cells.get(m[1]);
    const n = m[2].match(/^(\d+) contribution/);
    if (cell && n) cell.count = Number(n[1]);
  }
  return [...cells.values()];
}

function check(days, source) {
  if (days.length < MIN_DAYS)
    throw new Error(`${source}: only ${days.length} days found; format may have changed`);
  return days.sort((a, b) => a.date.localeCompare(b.date));
}

// Visible in the Actions run: an annotation on the summary page, plus a line in the job summary.
async function warn(message) {
  if (process.env.GITHUB_ACTIONS) {
    console.log(`::warning title=Heatmap data::${message}`);
    if (process.env.GITHUB_STEP_SUMMARY)
      await appendFile(process.env.GITHUB_STEP_SUMMARY, `- ⚠️ Heatmap data: ${message}\n`);
  } else {
    console.warn(`fetch-contributions: ${message}`);
  }
}

async function main() {
  const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN;
  const attempts = [];
  if (token) attempts.push(["API", () => fromApi(token)]);
  else await warn("no GITHUB_TOKEN or GH_TOKEN; skipping the API");
  attempts.push(["page", fromPage]);

  for (const [source, load] of attempts) {
    try {
      const days = check(await load(), source);
      const total = days.reduce((sum, d) => sum + d.count, 0);
      // One day per line keeps the diff readable.
      const body = days.map((d) => "    " + JSON.stringify(d)).join(",\n");
      await writeFile(
        OUT,
        `{\n  "user": "${USER}",\n  "total": ${total},\n  "days": [\n${body}\n  ]\n}\n`,
      );
      console.log(
        `fetch-contributions: ${days.length} days, ${total} contributions (from the ${source})`,
      );
      return;
    } catch (err) {
      await warn(`${source} failed: ${err.message}`);
    }
  }

  const saved = JSON.parse(await readFile(OUT, "utf8"));
  const last = saved.days.at(-1)?.date ?? "unknown";
  await warn(
    `using the committed file; its last day is ${last}. Commit fresh data or fix the fetch.`,
  );
}

main().catch((err) => warn(`unexpected error: ${err.message}`));
