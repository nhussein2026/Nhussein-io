// Accessibility check of the built site (bun run build first).
// Serves dist/, opens every page in the sitemap plus the 404 page in Chromium at a phone
// and a laptop width, in light and dark, and runs axe-core against WCAG 2.2 A and AA.
// Any violation fails the run (exit 1), so a regression such as links losing their
// underline (WCAG 1.4.1) cannot reach the live site again.
// Run with Node (Playwright's runtime): node scripts/check-a11y.mjs
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import axe from "axe-core";

const dist = fileURLToPath(new URL("../dist", import.meta.url));
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css",
  ".js": "text/javascript",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".webp": "image/webp",
  ".jpg": "image/jpeg",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".xml": "application/xml",
  ".pdf": "application/pdf",
};

// A tiny static server that behaves like GitHub Pages: /work/ → /work/index.html,
// unknown addresses → 404.html with status 404.
async function resolve(urlPath) {
  const clean = normalize(decodeURIComponent(urlPath.split("?")[0])).replace(/^(\.\.[/\\])+/, "");
  for (const candidate of [clean, join(clean, "index.html")]) {
    const file = join(dist, candidate);
    try {
      if ((await stat(file)).isFile()) return { file, status: 200 };
    } catch {}
  }
  return { file: join(dist, "404.html"), status: 404 };
}
const server = createServer(async (req, res) => {
  const { file, status } = await resolve(req.url ?? "/");
  res.writeHead(status, { "content-type": types[extname(file)] ?? "application/octet-stream" });
  res.end(await readFile(file));
});
await new Promise((ok) => server.listen(0, "127.0.0.1", ok));
const base = `http://127.0.0.1:${server.address().port}`;

const sitemap = await readFile(join(dist, "sitemap-0.xml"), "utf8");
const pages = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
pages.push("/404.html");

const viewports = [
  { name: "phone", width: 360, height: 800 },
  { name: "laptop", width: 1280, height: 800 },
];
const tags = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

const browser = await chromium.launch();
const failures = [];
let runs = 0;
for (const scheme of ["light", "dark"]) {
  for (const vp of viewports) {
    const context = await browser.newContext({ viewport: vp, colorScheme: scheme });
    const page = await context.newPage();
    for (const path of pages) {
      await page.goto(base + path, { waitUntil: "load" });
      await page.addScriptTag({ content: axe.source });
      const violations = await page.evaluate(
        async (runOnly) =>
          (
            await window.axe.run(document, { runOnly: { type: "tag", values: runOnly } })
          ).violations.map((v) => ({
            id: v.id,
            impact: v.impact,
            help: v.help,
            targets: v.nodes.slice(0, 3).map((n) => n.target.join(" ")),
          })),
        tags,
      );
      runs++;
      for (const v of violations) failures.push({ path, scheme, viewport: vp.name, ...v });
    }
    await context.close();
  }
}
await browser.close();
server.close();

if (failures.length === 0) {
  console.log(
    `check-a11y: ${pages.length} pages × 2 widths × 2 themes = ${runs} runs, no violations`,
  );
} else {
  console.error(`check-a11y: ${failures.length} violation(s) in ${runs} runs:`);
  for (const f of failures)
    console.error(
      `  ${f.path} [${f.viewport}, ${f.scheme}] ${f.impact}: ${f.id} — ${f.help}\n    ${f.targets.join("\n    ")}`,
    );
  process.exit(1);
}
