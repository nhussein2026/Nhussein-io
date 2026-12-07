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

- **Grounding rules** Each skill tells the AI to back every claim with something the user gave it.
- **Skills that work as a set** They share references and pass results to each other, so they install together as one plugin.
- **A validator in CI** A Python script checks every skill before a release.

## The result

Anyone can install the skills from GitHub as one Claude Code plugin; the repository is its own plugin marketplace.
