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
featured: true
order: 3
---

## The problem

Mawaheb Foundation supports gifted school and university students in Yemen. It needed one system for very different people: staff who follow every student, scholarship students who report their terms twice a year, an institute with supervisors and trainers, parents who need a simple read-only view, and a public that should see only what each student chooses to publish. It had to work in Arabic, right to left, and keep students' personal data private by default.

## My part

I designed and built it alone, starting in June 2025: the API, both web apps, their tests and the demo. One backend serves five front doors, each shaped for the people who use it. What each person sees comes from roles and permissions, not from separate apps.

- **Staff workspace** for foundation staff and administrators: student directory and profiles, verifying achievements, support inbox, reviewing term reports, roles and permissions, audit log.
- **University student portal** for scholarship students: terms, courses and GPA, scholarship details, half-yearly term reports, certificates and achievements.
- **Institute portal** for supervisors, trainers, the gate guard and students: results and evaluations, behaviour record, fees, leave with sign-out and return, courses and certificates.
- **Parent portal** for parents: the child's results, evaluations, behaviour and fees, read only.
- **Public profiles site** for anyone: profiles students choose to publish, with a printable CV.

## Key decisions

- **Permissions, not hard-coded roles** Roles are built from a fixed list of permissions, so a new role needs no new code.
- **Reports that can't be quietly changed** A submitted term report is a frozen, versioned snapshot with a SHA-256 fingerprint. A correction becomes a new version with its reason.
- **Private by default** Public profiles stay off until a student publishes them, never show contact details or grades, and need the foundation's approval and a parent's consent for minors.
- **One codebase, any brand** The brand is build configuration, which is how the demo runs as the fictional Madar.
- **Two languages** Every screen works in Arabic and English, with about 2,450 texts translated.
- **Checked on every change** Backend tests, front-end calls checked against the API's specification, and a browser test that visits the demo as all 14 roles in both languages.

## The result

You can try the whole platform in the live demo, as any of its 14 roles, in Arabic or English, with nothing to install.
