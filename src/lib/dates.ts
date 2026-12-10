// Dates in content are written "Mon YYYY" (optionally followed by a note, as in
// "Oct 2026 (v1)"). These helpers turn them into fractional years for the time bars.

export const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

/** "Jul 2026" → 2026.5 (the start of July). Fails the build on anything else. */
export function toYear(s: string): number {
  const m = s.match(/^([A-Z][a-z]{2}) (\d{4})/);
  const month = m ? MONTHS.indexOf(m[1]!) : -1;
  if (!m || month < 0) throw new Error(`cannot read the date "${s}" (use "Mon YYYY")`);
  return Number(m[2]) + month / 12;
}

/** Today as a fractional year, at the end of the current month. */
export function nowYear(now = new Date()): number {
  return now.getFullYear() + (now.getMonth() + 1) / 12;
}

/** One short range: "Feb – Jul 2025" when both ends share a year, "now" for "present". */
export function range(start: string | undefined, end: string): string {
  const to = end === "present" ? "now" : end;
  if (!start) return to;
  const [sm, sy] = start.split(" ");
  const [, ey] = to.split(" ");
  return sy && sy === ey ? `${sm} – ${to}` : `${start} – ${to}`;
}
