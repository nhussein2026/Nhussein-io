# Delivery log

What was delivered, when, and where to find it. Newest first. One entry per work session or release.

How this file fits with the others:

| File | Answers |
| --- | --- |
| `doc/2026-11-16-portfolio-rebuild-plan.md` | What we intend to build. Section 14 is the **progress tracker**: what is done and what remains. |
| `doc/delivery.md` (this file) | What was actually delivered, session by session, with the branch, PR and tag. |
| `doc/questions.md` | What is waiting on an answer from me. |
| `doc/backlog.md` | Ideas parked for later, with the decision behind each and what done means. |
| `CHANGELOG.md` | What changed per released version, for visitors and GitHub Releases. |

Each entry: date, version or branch, then **Delivered**, **Updated** (changes to existing work), and **Notes** (decisions, follow-ups) where needed.

---

## 2026-12-03 (later) · Safha: one start date; editor claim removed (`v2-design`)

**Updated**
- Safha starts **Dec 2023** everywhere: LinkedIn Projects (was Jul 2024; changed by Claude in Chrome), the CV (`base-v2/Nasser_Hussein_Resume.html`; the PDF rebuilt with headless Chrome, one A4 page, only that line differs), and a new Journey milestone linking safha.dev (I3).
- Safha story: the "live example editor" bullet removed. It was planned and never built properly (B6, part one).
- LinkedIn Projects: "3skici" renamed to "Eskici - a second-hand marketplace in three languages", dates Nov 2024 – Jul 2025 (was "Present"), description rewritten from the portfolio story. Contributors, skills and the university link kept; the logo image still reads 3skici.

**Notes**
- GitHub dates back Dec 2023: `Safha-Theme` was created 19 Dec 2023. The `Safha2022` organisation (Oct to Nov 2022) is the bootcamp Safha, a separate project; its repositories are for a later review.
- Still open in B6: "code blocks that stay left to right", while the live site shows them right to left.
- Still open from 3 Dec: keep or shorten the WordPress sentence in Safha's "My part"; I4 (the `github.com/3skici` code link).
- Older private CVs (2025, Feb 2026) still mention "a simple example editor"; the public CV never did.

---

## 2026-12-03 · Mawaheb finished; LinkedIn project added (`v2-design`, not committed)

**Delivered**
- LinkedIn: a Mawaheb entry under Projects (Jun 2025 – Present; React.js, Node.js, Express.js, MongoDB, Tailwind CSS; the demo link as "Live demo (sample data)"). Added by Claude in Chrome after your OK.
- New project state **In development** (running, filled dot) in the content schema, `Status` and `/styleguide`.

**Updated**
- Mawaheb story rewritten in plain words to match LinkedIn: "talented", not "gifted" (Mawaheb means "talents"); volunteer work; state In development instead of Live; the demo note says every *student* is invented, since the admin account carries my name.
- "What I would change" dropped from the story format for every story (C and J3 closed).
- Story trimmed to 245 words: dropped the repeated "still in development" (the state says it), "with nothing to install", and "never shows contact details or grades" (the screenshot caption says it).

**Notes**
- The real platform is not online yet (Mawaheb decision 0002, 4 Nov 2026); only the Madar demo is live.
- The demo's link preview still says "gifted" (Mawaheb repository; not changed without your OK).
- Later: once Mawaheb is in production, add a LinkedIn Volunteering entry for the ongoing role (maintenance, fixes, features).

---

## 2026-12-01 (afternoon) · design audit fixes, `claude/trusting-pascal-ndea6q` (based on `v2-design`)

All 23 findings of the design audit (UI/UX, brand and design system), approved as proposed. Audit IDs in brackets.

**Delivered**
- `check:a11y`: axe-core against WCAG 2.2 A/AA on every built page, at 360 and 1280px, light and dark; in CI and before each deploy. Shown to fail (28 violations) when the link fix is reverted.
- Components: `Section` (spacing steps), `ContactBlock`, `ExternalLink`, `Status`.
- Screenshots: `scripts/capture-screenshots.mjs` (1600×900, light, reduced motion, sample data). Mawaheb: staff workspace cover and public profiles figure; Safha: home page cover. Stories can list `figures`, shown under Screens.
- `/styleguide`: link roles, spacing steps, radii, project states.

**Updated**
- Links in running text are underlined in mint again: Preflight's `text-decoration: inherit` had removed every underline (C1).
- Home: Email, GitHub, LinkedIn and CV in the first screen; the duplicate row above the footer is gone (H2, L3).
- Story actions are buttons, the first one primary (H1). Every new-tab link shows ↗ and a screen-reader note (M8).
- Content schema: `status` becomes `state` (Live, In use, Maintained, Archived, Offline) and `context` (M2). Project rows: arrow, dates, team and three stack items, and the state dot (M1, M10). The lead row is larger only with a cover (M4).
- Story pages on phones: hairline and ink label per section (M3). Mawaheb story trimmed to the five-part format, about 280 words (M11).
- Heatmap: keyboard scrolling, legend, 12px labels, no clipped month (M6).
- Spacing: four steps; headings at weight 600; radii 4px and 2px (M7, L4). Skill group "Programming languages" (L1). Footer keeps Source and version together (L5). 404 title at page-title size (L6). Repositories with a story link to it (L7).
- Header: the N. mark beside the name (M9). Route art links to Journey and stays visible on phones (L2).
- `doc/questions.md`: D3 answered (mint); B6 now has evidence.

**Notes**
- B6 blocks the deploy on purpose: safha.dev's code blocks render right to left, against the story's claim. See `doc/questions.md`.
- Left for me: DevLab's GitHub description breaks the voice rules ("…help us create the ultimate dev toolkit!"); edit it on GitHub (L8). Hop and Eskici have no screenshots yet (Hop is private; Eskici is offline).
- Mawaheb story cuts, to restore if wanted: the decisions "One codebase, any brand" and "Two languages" (now one sentence), and the "about 2,450 texts translated" figure.
- Safha's blog list underlines every word of each card (whole cards are links): a Safha styling issue, not this site's.

---

## 2026-12-01 · Blocker questions, first pass

**Updated**
- `src/data/profile.ts`: English shows "TOEFL iBT 67 (Nov 2025)" (I5).
- `doc/questions.md`: answered I3 (safha.dev starts Dec 2023), I5, I7 (closed), D-a and J4 (Hop is public). B6 checked against the safha.dev repository: its code sets the code blocks left to right, though the design audit found them right to left on the live site; the "live example editor" is not true.

**Notes**
- Skipped for later: I1, I4, I6, I8, E (the identity and design work is happening in a separate session), B6 wording, C, J2, J3, J5. B8 is your own review.

---

## 2026-12-01 · Mawaheb story with demo links; hop and learn-turkish reviewed

**Delivered** (`v2-design`, `43b5a42` and `d0db349`)
- New story `src/content/projects/mawaheb.md`, written from the Mawaheb portfolio brief: the problem, my part (five areas), key decisions, the result. Solo, June 2025 to now; no code link (the code is private) and no tool names, as the brief asks.
- Demo links on the story: "Live demo (sample data)" and "Public profiles demo (sample data)", with one line saying the demos run under the fictional name Madar, every record is invented and the code is private.
- Content schema: `demos` (labelled links) and `demoNote`.
- Home: Mawaheb is the third card; career-copilot moves to Work only (order 4), Safha to 5.

**Updated**
- Story header links (live, demos, code) open in a new tab, marked for screen readers, like the site's other external links.

**Notes**
- learn-turkish review done (learn-turkish `main`, `3fcef5b`): history safe; README to the README Standard v1.1 (Active, no AI-use line, as decided today); unused chatbot vocabulary `.docx` and the legacy README removed; canonical links and sitemap fixed from `learn-turkish.io` to `learn-turkish.nhussein.io`; description, `personal-project` topic, wiki off. Added to `SHOWN`; still Astro proof in skills.
- Decided: READMEs no longer carry an AI-use line, except repositories built before AI tools.
- Software-Engineering-Resources deleted from GitHub (copyrighted book PDFs and third-party roadmaps; nothing of mine).
- hop review: history safe (3 release commits, made-up test data, noreply email). Left for me: README version line (v1.5.1 → v1.5.3, in the private repo), `personal-project` topic, website field. Then hop joins `SHOWN`.
- Mawaheb repository: stays private; the Mawaheb-platform organisation has no public repositories.
- The 8 old, archived Mawaheb drafts were deleted from GitHub, with no local copy kept: everything is in the current Mawaheb repository, which the foundation has approved. `Mawaheb` is now the only Mawaheb repository.

---

## 2026-11-22 · quiz-managemnt-system review done

**Delivered** (quiz-managemnt-system `main`, committed and pushed by me as `35cd1a7`)
- My first Java repository (OOP course, Dec 2022 – Jan 2023), 43 commits. Code and history left unchanged on purpose.
- History checked: no real data. The test database holds one test student (me), and the classes hold local-only database settings. Both are kept, as rewriting history would lose the original commits.
- New `README.md` to the README Standard v1.1: built by hand before AI tools, status **Archived** (does not build as committed: 8 classes never added; grade query typo), Learning, honest limitations (plain-text passwords, SQL built from strings).
- The March 2023 README's text and screenshots kept: saved into `docs/images/`, with a private project's schema name covered in the MySQL Workbench sidebar.
- `quiz-management-system` (a March 2023 re-upload with only README commits) deleted; this repository renamed back from `quiz-managemnt-system-old` to its original name.

**Updated**
- `scripts/fetch-repos.mjs`: quiz-managemnt-system added to `SHOWN`.
- `src/content/journey.yaml`: First Java project milestone reworded ("my first university app") and linked to the repository.
- `doc/repo-checklist.md`: both quiz entries done (one deleted); 8 of 43.
- `doc/questions.md`, `doc/delivery.md`: private repository names and a local-password mention removed (24 Nov).

**Notes**
- GitHub settings set 24 Nov: description, topics (`university-project`, `java`, `mysql`, `swing`), wiki off, archived. `src/data/repos.json` refreshed.

---

## 2026-11-22 · brewhaus-practicum-learning-travel-agency review done

**Delivered** (brewhaus-practicum-learning-travel-agency `main`, pushed as `ca662c2`)
- History checked (43 commits): no secrets or `.env` files (only placeholders in `server/.env.example`), no real data. Reviews are labelled samples; the 12 photos are Wikimedia Commons (CC0 / CC BY / CC BY-SA), credited on `/credits`. Week 1 only linked Unsplash images.
- `README.md` rewritten to the README Standard v1.1: Project Journey and Facts (BrewHaus Practicum, Oct – Nov 2026, solo; AI use: bilingual demo with Claude Code), status **Completed** (not deployed yet), technologies, how to run, structure, Learning, limitations, credits, all rights reserved.
- Schema, auth, payments, API, setup, deployment and the week-by-week story moved word for word into `docs/architecture.md`, `docs/running-and-deployment.md` and `docs/development-story.md`.
- The "pitch to a real agency… negotiating" sentence softened to "to show a regional tour agency what a modern site could look like". The old claim that both parts are live was removed.
- GitHub: description set, topics `university-project` + react, express, postgresql, stripe, tailwindcss, drizzle-orm; wiki off; no website yet.

**Updated**
- `scripts/fetch-repos.mjs`: brewhaus-practicum-learning-travel-agency added to `SHOWN`.
- `doc/repo-checklist.md`: done, *on site*; 5 of 43.
- `doc/questions.md`: D-c answered for this repository (shown); the other three assignments stay hidden.

**Notes**
- Commits carry my old email as author; not rewritten (same as DevLab).
- Follow-up when deployed: replace the `YOUR-RAILWAY-APP` placeholder in `client/vercel.json` and set the GitHub website.

---

## 2026-11-22 · Rafiq-ai review done

**Delivered** (Rafiq-ai `main`, pushed as `ed9ae49` and `a08d84e` (English-only title), repository archived)
- History checked: no secrets, `.env` files or real data. The removed `image.png` is a screenshot with the API key masked. 32 tests pass; Ruff clean.
- `README.md` rewritten to the README Standard v1.1: version stamp, Project Journey and Facts (built this version at Hack Day Istanbul; team unnamed; AI use: Claude Code), status **Archived**, technologies, how to run, structure, Learning from `docs/retrospective.md`, limitations. All existing docs kept and linked.
- Third-party content note moved from `LICENSE` to a new `NOTICE` file, so GitHub can recognise the MIT licence.

**Updated** (this repository, `v2-design`)
- `scripts/fetch-repos.mjs`: Rafiq-ai added to `SHOWN`.
- `src/content/journey.yaml`: the Hack Day milestone links the Rafiq-ai repository again.
- `doc/repo-checklist.md`: Rafiq-ai done, *on site*; 4 of 43.

**Notes**
- GitHub settings set before archiving: one-sentence description; topics `hackathon`, `python`, `streamlit`, `gemini-api`, `llm`, `ai-safety`. GitHub now recognises the licence as MIT. Repository archived (read-only).
- 11 commits carry my old email as author; not rewritten (same as DevLab).

---

## 2026-11-20 · Launch with reviewed repositories only

**Decision:** the portfolio launches without waiting for every repository review. Journey lists only reviewed repositories; each one joins as its review is done.

**Updated** (this repository, `v2-design`, not committed)
- `scripts/fetch-repos.mjs`: the `HIDDEN` list is replaced by a `SHOWN` list (DevLab, career-copilot). New or unreviewed public repositories no longer appear on Journey by themselves. `src/data/repos.json` refreshed: 2 repositories.
- Journey's repository line now says how many are reviewed, instead of "refreshed every week".
- `src/content/journey.yaml`: the Rafiq (Hack Day) and First Java milestones keep their text but lose their repository links until those repositories are reviewed.
- `doc/repo-checklist.md`: *on site* marker; livecodes done (milestone only); Rafiq-ai and Ghiras off the site.

**Delivered** (career-copilot `main`, pushed as `1112633`)
- History checked: no secrets, `.env` files or real data; only example addresses in the skill files. `scripts/validate.py` passes (16 skills).
- `README.md` rewritten to the README Standard v1.1: version stamp, Project Journey and Facts, status **Maintained**, technologies, how to run, structure, limitations from `Notes.md`, contributing, MIT licence. All existing install and usage docs kept.

**Notes**
- To confirm: the Project Journey reason (AI tools make up claims) comes from the story page; the AI-use line comes from the Claude co-author lines in the commits.
- career-copilot GitHub settings set: one-sentence description matching the Overview; topics `personal-project`, `claude-code`, `claude-code-plugin`, `claude-skills`, `job-search`, `resume`. GitHub sorts topics alphabetically, so the category topic cannot be listed first.
- Checked on a local production preview: Journey lists DevLab and career-copilot only; no links to unreviewed repositories except learn-turkish in Skills.
- One private client repository reviewed (it stays private): README to the standard, renamed, settings set. Details only in `doc/private/repo-checklist-private.md`.
- `src/data/skills.ts` still links the learn-turkish repository (Astro proof), which is not reviewed yet.

---

## 2026-11-19 · DevLab repository review (done)

First repository in the GitHub repository review.

**Delivered** (DevLab `main`, force-pushed as `f70270a`; GitHub Pages rebuilt, the removed files return 404)
- Real third-party data that came in through outside pull requests removed from the files **and from all of history**: 86 commits rewritten, nothing found by a search of every commit afterwards. The original is kept as a local backup bundle.
- Pages that only showed placeholder or fake results removed: version control, performance analysis, debugging, resume, portfolio and link-tree builders. The broken visitor-count workflow removed. Snippets loaded Prettier from a URL that 404s; fixed to Prettier 2.4.1's browser build (not run in a browser yet).
- CodeMirror loaded from cdnjs (5.65.16) instead of a full copy of its source: about 600 files fewer.
- `flexGeneratore` and `recommandedTools` renamed, with redirect pages at the old names. The About page's Doc link fixed (it was a 404).
- README rewritten to my README Standard v1.1: 14 working tools, journey, status, technologies, verified limitations. MIT `LICENSE` (the licence CONTRIBUTING already named), a PR template and a "sample data only" rule in CONTRIBUTING. The contact email there changed to the public one.

**Delivered** (this repository)
- `doc/readme-standard.md`: the site will read Project Journey and Project Status from each repository's README at build time (my idea; the loader is not built yet).

- `README.md` rewritten to the README Standard v1.1: version stamp, Project Journey and Facts, status **Active**, technologies, limitations, credits.
- `doc/github-readme-standard.md`: README Standard v1.1, from my v1.0 draft and Claude's review: version stamp, fixed headings, Project Facts, status definitions, one Learning section, Credits, No Real Data, GitHub settings.

**Notes**
- Deferred, not blocking (DevLab counts as done): set DevLab's description and `university-project` topic, open issues for the planned tools.
- Old commits can still be opened by their ID through pull requests #1–#4 and the contributor's fork. Ask GitHub Support to purge them ("Remove sensitive data" request).
- Old commits in DevLab still carry my old email as author; rewriting authors was not part of this change.

## 2026-11-17 (night) · story pages, `v2-design` (PR #3)

**Updated**
- The "How AI was used" box is gone from every story, with its `aiNote` field: on Eskici it read as forced. Where AI matters (Hop), "My part" says how it was used, in plain words. Answers J6.
- About intro rewritten for the website: four short paragraphs (who I am, work and study, my own tools, languages) instead of the LinkedIn text, which repeated the Experience, Languages and Contact sections below it. Same facts as LinkedIn, different wording.

## 2026-11-17 (late) · ink and mint, new icon, `v2-design` (PR #3)

The blue looked like every other website. Chosen from side-by-side previews in Chrome: ink for buttons and links, and one calm mint as the only colour, a nod to the first site.

**Updated**
- `tokens.css`: the accent is a calm mint (hue 172): `#7ed1b7` on dark, `#2f9379` on light (`#207963` for mint text). `accent-hover` removed; `logo-bg` and `logo-fg` added. The heatmap ramp is mint too.
- Buttons are ink (primary) or outlined (plain), not coloured. Links are ink with a mint underline and turn mint on hover. The focus ring is ink.
- Icon: a mint "N." on the site's ink tile, the same in both themes. The dot matches the "now" dot on the route. `favicon.svg`, `favicon.ico`, `apple-touch-icon.png` and `og-image.png` re-rendered.
- `check:contrast`: 98 pairs, all pass; checks the favicon against the logo tokens.

**Notes**
- The first site's exact `#64ffda` on navy `#0a192f` was tried and dropped: it is the palette of a widely copied portfolio template, and its glow read as "techy", against the plan's identity. The mint here is softer and sits on our own ink.

## 2026-11-17 (evening) · design system, `v2-design` → `v2` (PR #3)

Approved after a side-by-side preview in Chrome, with one direction from me: human, professional and simple, nothing that looks generated.

**Delivered**
- `src/styles/tokens.css`: every colour as an OKLCH token with light and dark values. Base, one accent blue (hue 261), status (success, warning, danger; info uses the accent), focus and selection, six colour-blind-safe chart colours, a 5-step sequential and a 7-step diverging scale, graph and chart chrome, AI demo surfaces, and the Shiki code theme.
- `scripts/check-contrast.mjs` (`bun run check:contrast`): 104 checks, every pair in both themes; also checks the hex copies in `favicon.svg` and the `theme-color` meta tags. Added to CI and the deploy workflow. Colour maths shared with the style guide in `src/lib/color.ts`.
- Type scale: seven sizes, ratio 1.2 on 17px; every loose size replaced.
- `/styleguide`: tokens with both hex values and contrast, type scale, links and buttons, project list, status messages, code, charts, AI demo. `noindex`, kept out of the sitemap and the nav.
- Story pages: one metadata line (role · team · dates · status), "Built with …" as text, "Next: …" and a contact line at the end.
- Home: Experience strip after Selected work (three lines from `profile.ts`, "Full history" to `/about/#experience`), from the review's content-hierarchy point.

**Updated**
- Project cards became plain rows with hairlines; Hop leads on Home and gets its screenshot once one exists. Pill tags (`Tag.astro`) removed.
- Timeline: a date column beside the text instead of dots on a rail. Skill groups in sentence case.
- Heatmap uses the sequential tokens and fits the desktop column without scrolling.
- Header links 44px tall; current page underlined through `aria-current`. Standalone link lists at least 24px tall.
- `Figure` renders nothing until an image exists.
- Favicon, preview image and icons re-rendered from the tokens; `og-image.html` and `icon.html` read `tokens.css`.
- Light background moved from warm `#fbfbf9` to `#f9fafc`, tinted toward the accent.
- `trailingSlash` back to `"ignore"`: with `"always"`, the local dev and preview servers showed Astro's default 404 for any address without a slash. The canonical URL now always ends in `/` (`Base.astro`), so search engines still see one address per page.
- 404 page redesigned: centred between header and footer, a small "404", a larger title, and Home as the main button with Work and Journey beside it. Same wording.
- GitHub and LinkedIn links (Home, footer, About) open in a new tab, with `rel="me noopener"` and a screen-reader note.
- Story pages laid out as a case study instead of a chat answer: section names are quiet labels (a left column from 640 px), and each key decision is a title line with its sentence below, without bullets. Decision titles lose their full stop; Eskici's three decisions rephrased into the same title-then-sentence shape, same meaning.
- Hop story: status first in the metadata line; "How AI was used" box removed from Hop ("My part" already says it); divider above "Next" as wide as the text. Open points in `doc/questions.md` section J.
- Route art redrawn to show progress, by my own phases: stop 1 passed (B.Sc. and first work), "now" partway toward stop 2 (İTÜ M.Sc. and a full-time job; it fills in when I decide the phase is complete, not when it starts), three stops ahead. Preview image re-rendered to match.

**Notes**
- `bun run check`, build, link check and contrast check pass. No horizontal scroll at 360, 768 or 1280 px; one `h1` per page; standalone links at least 24 px.
- Lighthouse (phone): accessibility, best practices, SEO 100 on every page. Performance 75–98 locally, all from total blocking time on a slow CPU (Lighthouse warns about it); 100 with no CPU slowdown.

## 2026-11-17 (afternoon) · `v2-answers-1`, uncommitted

Fixes from the Claude in Chrome review of the alpha. Open points from the review are in `doc/questions.md` section I and plan section 14.

**Updated**
- `robots.txt` names `/sitemap-index.xml`.
- `trailingSlash: "always"`; every internal link and redirect target ends in `/`. Canonicals now match the served address.
- 404 page has `noindex` and no canonical (new `noindex` prop on `Base.astro`).
- Heatmap: fixed weekday column outside the scroll area; scroll starts at the newest weeks through `flex-row-reverse`, no JavaScript.
- Header links have 24 px+ tap targets.
- Reading width: `--container-measure: 60ch` (`max-w-measure`), about 70 characters a line, replaces the 62ch and 68ch values.
- Skills: Ghiras removed as proof.

**Notes**
- `bun run check`, build and link check pass. Checked at 360 and 1280 px in headless Chrome.

## 2026-11-17 · `v2-answers-1` → `v2` (PR #2, open)

**Delivered**
- `doc/delivery.md` (this log) and the progress tracker in plan section 14.

**Updated**
- Package manager switched from npm to Bun (`bun.lock`).
- Tooling on the latest stable versions: Node 26 LTS (`.nvmrc`), Bun 1.4.4, Astro 7.4.12. TypeScript stays on 6.0.3 until `@astrojs/check` supports 7.
- Story facts: Hop starts Sep 2026; Eskici ends Jul 2025; Safha is safha.dev (role, team, start Dec 2023, "My part").
- About uses the LinkedIn About word for word.
- Six unreviewed repositories hidden from Journey (`HIDDEN` list in `scripts/fetch-repos.mjs`): 27 shown instead of 33.
- `doc/questions.md` records the first round of answers and what is still open.

## 2026-11-17 · `v2.0.0-alpha.1` (pre-release, tagged on `v2`)

**Delivered**
- Astro 7 site with Tailwind CSS 4, strict TypeScript, self-hosted Inter and JetBrains Mono.
- Pages: Home, Work, one page per story, Journey, About, 404.
- Stories: Hop, Eskici, career-copilot, Safha.
- Journey: 14 milestones (`src/content/journey.yaml`), contribution heatmap drawn at build time, public repository list fetched at build time with `src/data/repos.json` as fallback.
- About: experience, education, languages, skills with proof, CV, contact.
- Components: header, footer, project card, figure, timeline, repository list, skill list, button, tag, route art (one draft).
- Light and dark themes following the device; accent blue `#1f5bc4` / `#84aefc`.
- Search data per page, sitemap, preview image, schema.org Person, favicon set.
- Redirects: `/resources` and `/github-profile` → `/journey`. CV keeps its address.
- CI: version check, `astro check`, build, link check, open content questions. GitHub Pages deploy workflow. release-please for `main`.
- README rewritten; `CHANGELOG.md` entry for 2.0.0-alpha.1.

**Updated**
- Removed the version 1 React site, `docs/`, `.env.example` and the root `CNAME`.

**Notes**
- Ahead of schedule: the plan had alpha.1 on Fri 8 Jan and every page by Sun 24 Jan.

## 2026-11-17 · `v1.0.1` (release, `main`, PR #1)

**Delivered**
- Footer credit line: "Design based on Brittany Chiang's v4".
- New public CV at the same address, without the phone number.
- Deployed to `gh-pages`. This is the last v1 release.

## 2026-11-16 · `v1.0.0` (release)

**Delivered**
- The old site tagged and released as it stood at `e66880d`: "Version 1 (2023–2026), based on Brittany Chiang's v4".
- Rebuild plan written: `doc/2026-11-16-portfolio-rebuild-plan.md`.
