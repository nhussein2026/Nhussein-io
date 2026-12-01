---
title: Mawaheb
summary: A platform for nurturing gifted students
role: Designer and sole developer
team: Solo
start: Jun 2025
state: Live
context: Built for Mawaheb Foundation, a non-profit in Yemen
stack: [React, Node.js, MongoDB, Express, Redux Toolkit, Tailwind CSS]
demos:
  - label: Live demo (sample data)
    href: https://mawaheb-demo.nhussein.io
  - label: Public profiles demo (sample data)
    href: https://mawaheb-profiles-demo.nhussein.io
demoNote: The demos run in your browser under a fictional name, Madar. Every person and record in them is invented. The code is private.
cover: ../../assets/work/mawaheb-workspace.png
coverAlt: "The staff workspace in Arabic, right to left, from the demo: totals for users, students and pending role requests, a chart of users by role, and a sidebar grouped into students, reviews, support, programmes, the institute and settings."
figures:
  - src: ../../assets/work/mawaheb-profiles.png
    alt: "The public profiles site in Arabic from the demo, with counts of published profiles, a search by name, skill, field and school, and four student cards."
    caption: "The public profiles site. It shows only what each student chose to publish, never contact details or grades."
featured: true
order: 3
---

## The problem

Mawaheb Foundation supports gifted school and university students in Yemen. It needed one system for very different people: staff, scholarship students, an institute's supervisors and trainers, parents, and the public. It had to work in Arabic, right to left, and keep students' personal data private by default.

## My part

I designed and built it alone, starting in June 2025: the API, both web apps, their tests and the demo. One backend serves five front doors, each shaped by roles and permissions rather than built as a separate app. Every screen works in Arabic and English.

- **Staff workspace:** student profiles, verifying achievements, term reports, roles and the audit log.
- **University student portal:** courses and GPA, scholarship details and half-yearly term reports.
- **Institute portal:** results, behaviour, fees, and leave with sign-out and return.
- **Parent portal:** a read-only view of the child's results, behaviour and fees.
- **Public profiles site:** profiles students choose to publish, with a printable CV.

## Key decisions

- **Permissions, not hard-coded roles** Roles are built from a fixed list of permissions, so a new role needs no new code.
- **Reports that can't be quietly changed** A submitted term report is a frozen, versioned snapshot with a SHA-256 fingerprint. A correction becomes a new version with its reason.
- **Private by default** Public profiles stay off until a student publishes them, never show contact details or grades, and need the foundation's approval and a parent's consent for minors.

## The result

You can try the whole platform in the live demo, as any of its 14 roles, in Arabic or English, with nothing to install. Backend tests, API contract checks and a browser test of all 14 roles in both languages run on every change.
