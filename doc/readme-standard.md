# Repository READMEs as the site's source

Every repository follows my GitHub README Standard (v1.1). The site reads each public repository's README at build time and takes what Journey needs from it, so project facts are written once, next to the code, and not copied here by hand.

## What the site reads

| README section | Used on the site for |
| --- | --- |
| `# <Title>` | Project name |
| `<!-- readme-standard: x.y -->` | Which version to parse; READMEs without it fall back to the GitHub description |
| `## Project Journey` paragraph | The project's introduction on Journey (2–3 sentences) |
| Project Facts (`- **Role:**`, `**Team:**`, `**Dates:**`, `**AI use:**`) | Role, team, dates and the AI line |
| `## Project Status` | The bold word (`**Maintained.**`) is the status label; it must be one of the five values |
| GitHub topics and Website | Journey group (the category topic) and the live link |

The site does not read the rest of the README.

## Rules

- The headings are a contract: renaming `## Project Journey` breaks the site's reading of it.
- No private content: no employer tools, no unreleased projects, no real data.
