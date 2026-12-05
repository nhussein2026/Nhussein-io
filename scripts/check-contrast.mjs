// Checks WCAG 2.2 contrast for every colour pair the site uses, in both themes.
// Reads src/styles/tokens.css, prints a table and exits 1 on any failure.
//   bun run check:contrast
// Text needs 4.5:1 (1.4.3). UI parts and meaningful graphics need 3:1 (1.4.11).
// It also checks that the hex colours that cannot read CSS variables (favicon.svg and the
// theme-color meta tags) still match their tokens.
// The pairs and the colour maths live in src/lib/color.ts, shared with /styleguide.
import { readFileSync } from "node:fs";
import { parseTokens, toHex, contrast, contrastPairs } from "../src/lib/color.ts";

const root = new URL("..", import.meta.url);
const read = (p) => readFileSync(new URL(p, root), "utf8");
const themes = parseTokens(read("src/styles/tokens.css"));
const pairs = contrastPairs();

let failures = 0;
for (const [name, t] of Object.entries(themes)) {
  console.log(`\n${name.toUpperCase()} theme`);
  console.log("  ratio  min   foreground       on background    use");
  for (const [fg, bg, min, use] of pairs) {
    if (!t[fg] || !t[bg]) {
      console.log(`  MISSING token: ${!t[fg] ? fg : bg}`);
      failures++;
      continue;
    }
    const r = contrast(t[fg], t[bg]);
    const ok = r >= min;
    if (!ok) failures++;
    console.log(
      `  ${r.toFixed(2).padStart(5)}  ${min.toFixed(1)}  ${fg.padEnd(16)} ${bg.padEnd(16)} ${use}${ok ? "" : "   ✗ FAIL"}`,
    );
  }
}

const hexChecks = [
  ["public/favicon.svg", "light", ["logo-bg", "logo-fg"]],
  ["src/layouts/Base.astro", "light", ["bg"]],
  ["src/layouts/Base.astro", "dark", ["bg"]],
];
console.log("\nHex copies of tokens");
for (const [file, theme, names] of hexChecks) {
  const text = read(file).toLowerCase();
  for (const n of names) {
    const hex = toHex(themes[theme][n]);
    const ok = text.includes(hex);
    if (!ok) failures++;
    console.log(`  ${ok ? "ok  " : "FAIL"} ${file}: ${theme} ${n} ${hex}`);
  }
}

// The header switch applies a copy of the dark tokens (`:root[data-theme="dark"]`); it must match.
const css = read("src/styles/tokens.css");
const forcedStart = css.indexOf(':root[data-theme="dark"] {');
const forced = parseTokens(
  "@media (prefers-color-scheme: dark)" +
    css.slice(forcedStart, css.indexOf("\n}", forcedStart)) +
    "/* Roles built from the tokens above",
).dark;
const drift = [...new Set([...Object.keys(themes.dark), ...Object.keys(forced)])].filter(
  (k) => String(themes.dark[k]) !== String(forced[k]),
);
if (drift.length) failures++;
console.log(
  `\nDark copy for the switch: ${drift.length ? `FAIL, differs in ${drift.join(", ")}` : "ok, same as the device dark"}`,
);

// The footer colour dot keeps every accent lightness and changes only the hue (or drops to
// grey), so the accent pairs must pass at all 360 hues and with no colour at all.
const accentPairs = pairs.filter(
  ([fg, bg]) => /^(accent|logo-fg|seq-)/.test(fg) || /^accent/.test(bg),
);
let hueFails = 0;
for (const [name, t] of Object.entries(themes)) {
  for (const hue of [...Array(360).keys(), "grey"]) {
    const shift = (k) =>
      /^(accent|logo-fg|seq-)/.test(k) && t[k][2] === 172
        ? hue === "grey"
          ? [t[k][0], 0, 0]
          : [t[k][0], t[k][1], hue]
        : t[k];
    for (const [fg, bg, min, use] of accentPairs) {
      if (contrast(shift(fg), shift(bg)) < min) {
        hueFails++;
        if (hueFails <= 10) console.log(`  FAIL ${name} hue ${hue}: ${fg} on ${bg} (${use})`);
      }
    }
  }
}
if (hueFails) failures++;
console.log(
  `Footer colour dot, all hues and grey: ${hueFails ? `${hueFails} pair(s) fail` : "ok"}`,
);

console.log(failures ? `\n${failures} check(s) failed.` : `\nAll ${pairs.length * 2} pairs pass.`);
process.exit(failures ? 1 : 0);
