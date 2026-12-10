// Captures the story screenshots from the live demos and sites, all framed the same way:
// 1600×900, reduced motion, no browser chrome, sample data only. Light always; a dark copy
// (name-dark.png) too for products that have a dark theme, so the site can match its own theme.
// Output goes to src/assets/work/; the stories point at those files (cover, figures).
//
// Run when a product changes (needs network access to the hosts below):
//   node scripts/capture-screenshots.mjs            all shots
//   node scripts/capture-screenshots.mjs mawaheb    only files whose name starts with "mawaheb"
import { mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const out = fileURLToPath(new URL("../src/assets/work/", import.meta.url));
const ENTER_ROLE = "ادخل بهذا الدور"; // "Enter with this role" on the demo's role picker

/** @type {{ file: string; url: string; dark?: boolean; prepare?: (page: import("playwright").Page) => Promise<void> }[]} */
const shots = [
  {
    // The staff workspace, entered as the demo's system administrator (the first role).
    file: "mawaheb-workspace.png",
    url: "https://mawaheb-demo.nhussein.io",
    prepare: async (page) => {
      await page.getByText(ENTER_ROLE).first().click();
      await page.waitForURL("**/workspace");
    },
  },
  {
    // The public profiles site: only what each student chose to publish.
    file: "mawaheb-profiles.png",
    url: "https://mawaheb-profiles-demo.nhussein.io",
  },
  {
    // safha.dev's home page: "Programming and technology in Arabic".
    file: "safha-home.png",
    url: "https://safha.dev",
    dark: true,
  },
];

const only = process.argv[2];
await mkdir(out, { recursive: true });
const browser = await chromium.launch();
for (const shot of shots.filter((s) => !only || s.file.startsWith(only))) {
  for (const colorScheme of shot.dark ? ["light", "dark"] : ["light"]) {
    const file = colorScheme === "dark" ? shot.file.replace(".png", "-dark.png") : shot.file;
    const context = await browser.newContext({
      viewport: { width: 1600, height: 900 },
      colorScheme,
      reducedMotion: "reduce",
    });
    const page = await context.newPage();
    await page.goto(shot.url, { waitUntil: "networkidle", timeout: 60_000 });
    await shot.prepare?.(page);
    await page.waitForLoadState("networkidle");
    await page.waitForTimeout(1_500); // fonts and charts settle
    await page.screenshot({ path: out + file });
    console.log(`captured ${file}`);
    await context.close();
  }
}
await browser.close();
