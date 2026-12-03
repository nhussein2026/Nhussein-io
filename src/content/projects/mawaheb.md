---
title: Mawaheb
summary: A platform for nurturing talented students
role: Designer and sole developer
team: Solo
start: Jun 2025
state: In development
context: Volunteer work for Mawaheb Foundation, a non-profit in Yemen
stack: [React, Node.js, MongoDB, Express, Redux Toolkit, Tailwind CSS]
demos:
  - label: Live demo (sample data)
    href: https://mawaheb-demo.nhussein.io
  - label: Public profiles demo (sample data)
    href: https://mawaheb-profiles-demo.nhussein.io
demoNote: The demos run in your browser under a fictional name, Madar. Every student and record in them is invented. The code is private.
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

Mawaheb means "talents" in Arabic. Mawaheb Foundation is a non-profit in Yemen that supports talented school and university students. It needed one system for very different people: staff, university students, the foundation's institute, parents and the public. It had to work in Arabic, right to left, and keep students' information private.

## My part

I volunteered to build it, and I have worked on it alone since June 2025, from the design to the code. Every screen works in Arabic and English.

- **Staff** manage students, review their achievements and follow their term reports.
- **University students** see their courses, GPA, scholarship and term reports.
- **The institute** records results, behaviour, fees and leave.
- **Parents** see their child's results, behaviour and fees.
- **The public** see the profiles students choose to share.

## Key decisions

- **Roles from a list of permissions** A new role is a new mix of permissions, so it needs no new code.
- **Reports that can't be changed quietly** Once a term report is submitted, it is locked. A correction is saved as a new version, with the reason.
- **Private by default** A profile goes public only when the student publishes it and the foundation approves, and for younger students a parent agrees too. It never shows contact details or grades.

## The result

The platform is still in development. In the demo you can try all 14 roles, in Arabic or English, with nothing to install. Tests run on every change, including a browser test of every role in both languages.
