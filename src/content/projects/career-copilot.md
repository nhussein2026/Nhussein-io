---
title: career-copilot
summary: AI skills that guide a job search
role: Author and maintainer
team: Solo
start: Jul 2026
state: Maintained
context: Open source
stack: [Claude Code skills, Python, GitHub Actions]
repo: career-copilot
featured: false
order: 4
---

## The problem

A job search has many steps: the CV, LinkedIn, the search itself, applications, interviews and offers. AI tools can help with each one, but they also make up claims that a candidate cannot back up.

## My part

I wrote an open-source set of Claude Code skills that cover the search from your CV to the job offer. I packaged them as a Claude Code plugin that installs straight from the GitHub repository, and I maintain them.

## Key decisions

- **No made-up claims** The skills write CVs, LinkedIn profiles and cover letters. Each skill tells the AI to use only facts the user gave it, from their CV, GitHub or LinkedIn. A fact with no source is left out.
- **An honest check on each job** Before writing a cover letter, the skill compares what the job asks for with the user's real experience. If the main requirements are missing, it tells the user before writing anything and lists what is missing.
- **Skills that work as a set** They share references and pass results to each other, so they install together as one plugin.
- **A validator in CI** A Python script checks every skill before a release.

## The result

Anyone can install the skills from GitHub as one Claude Code plugin; the repository is its own plugin marketplace.
