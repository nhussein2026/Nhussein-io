---
title: Hop
summary: A self-hosted planning app for goals, habits and study
role: Designer and sole developer
team: Solo
start: Sep 2026
state: In use
context: Used every day
stack: [TypeScript, React, Node.js, SQLite]
repo: hop
# Crops by scripts/crop-screens.mjs. Screens from a throwaway local copy of Hop v1.7.0 with invented sample data (Hop has no hosted demo).
cover: ../../assets/work/hop-today.png
coverCrop: ../../assets/work/hop-today-crop.png
coverAlt: "Part of Hop's Today screen with sample data. A large card shows the next task, a problem set on balanced trees, with Mark done and Not now buttons. Below it, today's study group at 15:00."
coverCaption: "Today. The next task comes first, with the day's plan below it."
figures:
  - src: ../../assets/work/hop-goals.png
    crop: ../../assets/work/hop-goals-crop.png
    alt: "Two sample goals in Hop, a data structures course and a portfolio site. Each shows a progress bar with criteria met, the target date with days left, and the next task. Both are marked on track."
    caption: "Goals. Each goal is measured by criteria you can tick, and shows its next task."
  - src: ../../assets/work/hop-calendar.png
    crop: ../../assets/work/hop-calendar-crop.png
    alt: "Part of Hop's Calendar for December 2026 with sample data: the end of the month grid, with today's tasks on Sunday the 6th, and beside it today's list: a study group at 15:00 and two tasks."
    caption: "Calendar. Events, tasks, deadlines and milestones on one grid, with the day's list beside it."
featured: true
order: 1
---

## The problem

I wanted my goals, habits, study plans and career tracking in one place that I own and can run myself, on my laptop and on my phone.

## My part

I designed Hop and wrote its specs, decision records and release rules. I built it with Claude Code, working from those specs. I reviewed and tested every change before it went into a release.

## Key decisions

- **One TypeScript monorepo** The React web app, the Node.js API and the shared domain and validation packages live together, so the app and the API use one definition of the data.
- **SQLite with migrations** Hop has one user and runs on my own machine. A single database file is simple to run and to back up, and migrations keep every change to it on record.
- **An installable PWA that reads offline** I use it on my phone, often without a connection. It shows the last loaded data, but changes need the server, so the laptop's copy is always the one that counts and there is nothing to merge.

## The result

I have used Hop every day since October 2026, and I still release new versions of it. It has tests for the app and the API, and every database change is a migration.
