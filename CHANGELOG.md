# Changelog

All notable changes to nhussein.io. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses [Semantic Versioning](https://semver.org/).

## [Unreleased]

## [2.0.0] - 2026-12-10

Version 2 goes live: nhussein.io rebuilt from scratch on Astro, in my own design. The entries for 2.0.0-rc.1 and 2.0.0-alpha.1 below list everything that is new since version 1.

### Changed
- Footer on phones and tablets: two lines, with contact first and the date, version and source below.
- Skills on phones: the years above every skill, and the dates written beside each place I used it.

## [2.0.0-rc.1] - 2026-12-10

Every page is finished and checked. This is the version that goes live if the last read-through finds nothing.

### Added
- The Mawaheb story, with its demos.
- Screenshots on the Hop, Mawaheb and Safha stories, opened in a simple viewer; light and dark copies for Hop and Safha.
- Story facts: project state, dates, team and stack, on a shared time bar.
- Work: the GitHub activity heatmap, and a page with every reviewed repository (`/work/repositories/`).
- About: skills on a time axis with the places I used them, languages on a route, and the courses of my certificate program with a link to its official page.
- A light and dark switch in the header, a colour control in the footer, the N. mark and a new icon.
- A not-found page that suggests the address you may have meant.
- Accessibility check in CI and before each deploy: axe-core, WCAG 2.2 A and AA, every page at phone and laptop width in both themes.

### Changed
- New design: ink and calm mint colours, one type and spacing scale, stories laid out as case studies.
- Journey is a timeline of milestones only; repositories moved to Work.
- `/resources` and `/github-profile` now lead to `/work/repositories/`.
- New public CV. Same address.
- Links that open a new tab say so: a GitHub mark for GitHub, ↗ for other sites.
- Contact links are in Home's first screen.

### Fixed
- Text no longer moves when the fonts arrive.
- Links in the skills chart are easier to tap on phones.
- Links in running text are underlined again (WCAG 1.4.1).
- The heatmap can be scrolled by keyboard, and its labels are no longer 10px or clipped.

## [2.0.0-alpha.1] - 2026-11-17

The site is rebuilt from scratch on Astro. Work in progress on the `v2` branch; not live yet.

### Added
- Pages: Home, Work with one page per story, Journey, About and a not-found page.
- Stories for Hop, Eskici, career-copilot and Safha.
- Journey: dated milestones, a GitHub contribution heatmap drawn at build time, and every public repository, refreshed weekly.
- About: experience, education, languages, skills linked to the work that uses them, CV and contact.
- Light and dark themes following the device; self-hosted Inter and JetBrains Mono.
- Search data per page, sitemap, preview image, schema.org Person.
- CI (version, types, build, links, open content questions), GitHub Pages deploy, release-please.
- The version in the footer, linked to its GitHub Release.

### Changed
- `/resources` and `/github-profile` now lead to `/journey`.

### Removed
- The React site, the custom cursor, side rails, numbered headings, the star counter and every request to another company's server.

## [1.0.1] - 2026-11-17

### Added
- Design credit line in the footer: "Design based on Brittany Chiang's v4".

### Changed
- Public CV (`/Nasser_Hussein_Resume.pdf`) replaced with the current version. Same address.

## [1.0.0] - 2026-11-16

Version 1 of the site (2023–2026), built with Create React App and based on Brittany Chiang's v4. Tagged as it stands at `e66880d`.

[Unreleased]: https://github.com/nhussein2026/Nhussein-io/compare/v2.0.0...HEAD
[2.0.0]: https://github.com/nhussein2026/Nhussein-io/compare/v1.0.1...v2.0.0
[2.0.0-rc.1]: https://github.com/nhussein2026/Nhussein-io/compare/v2.0.0-alpha.1...v2.0.0-rc.1
[2.0.0-alpha.1]: https://github.com/nhussein2026/Nhussein-io/compare/v1.0.1...v2.0.0-alpha.1
[1.0.1]: https://github.com/nhussein2026/Nhussein-io/compare/v1.0.0...v1.0.1
[1.0.0]: https://github.com/nhussein2026/Nhussein-io/releases/tag/v1.0.0
