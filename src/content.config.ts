import { defineCollection } from "astro:content";
import { file, glob } from "astro/loaders";
import { z } from "astro/zod";

// One Markdown file per story. The body holds the five parts (plan section 5).
const projects = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/projects" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      // Card title: what the product does, not what it is built with.
      summary: z.string(),
      role: z.string(),
      team: z.string(),
      start: z.string(),
      end: z.string().optional(),
      // Where the project stands, from a fixed list so the line can be scanned (audit M2).
      // Running: Live, In use, Maintained, In development. Stopped: Archived, Offline.
      state: z.enum(["Live", "In use", "Maintained", "In development", "Archived", "Offline"]),
      // Anything else worth one line: who it was for, how it ended.
      context: z.string().optional(),
      stack: z.array(z.string()),
      // Repository name under github.com/nhussein2026. The link only shows while the
      // repository is public (checked against src/data/repos.json at build time).
      repo: z.string().optional(),
      // Any other code link, such as a GitHub organisation.
      code: z.url().optional(),
      live: z.url().optional(),
      // Demo sites with sample data, each with its own label ("Live demo (sample data)").
      demos: z.array(z.object({ label: z.string(), href: z.url() })).optional(),
      // One line under the links, such as the demo's stand-in name.
      demoNote: z.string().optional(),
      // Screenshots: captured by scripts/capture-screenshots.mjs, all framed the same way
      // (1600×900, light, sample data only). The cover opens the story; figures follow it
      // under "Screens", each with a caption. The page shows the whole screen; a click opens it
      // large. The alt text describes the whole screen.
      cover: image().optional(),
      // A dark copy of the same screen, for products with a dark theme (`-dark.png`).
      coverDark: image().optional(),
      coverAlt: z.string().optional(),
      coverCaption: z.string().optional(),
      figures: z
        .array(
          z.object({
            src: image(),
            srcDark: image().optional(),
            alt: z.string(),
            caption: z.string(),
          }),
        )
        .optional(),
      featured: z.boolean().default(false),
      order: z.number(),
    }),
});

// Milestones for /journey, newest first on the page. One YAML file, one entry per line of history.
const journey = defineCollection({
  loader: file("./src/content/journey.yaml"),
  schema: z.object({
    date: z.string().regex(/^\d{4}(-\d{2})?$/, "use YYYY or YYYY-MM"),
    title: z.string(),
    kind: z.enum(["study", "work", "project", "community"]),
    line: z.string(),
    link: z.url().optional(),
    // How much the milestone weighs on the timeline. "degree": a large ringed circle that fills
    // as the degree progresses (see progress); "strong": a medium solid circle (real work,
    // internships, the main products). Left out: an everyday milestone, a small ring.
    weight: z.enum(["degree", "strong"]).optional(),
    // Degrees only: how far along, from 0 (started) to 1 (finished). Set by hand when a phase is
    // done, like the route art on Home.
    progress: z.number().min(0).max(1).optional(),
  }),
});

export const collections = { projects, journey };
