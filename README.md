# Bar Scheduling Workshop

A starter project for the bar scheduling workshop. It's the bare "back-end" of a
mid-sized bar — a plain internal tool with a small in-memory database of staff —
and your team's job is to grow it into something that actually helps build a
weekly schedule.

## The challenge

A mid-sized bar/restaurant (**De Laatste Ronde**) wants a system to help schedule
employees for weekly shifts. It has about 15 employees and is open Tuesday to
Sunday. Scheduling is done by hand today with spreadsheets, messages and memory,
which causes mistakes around availability, role coverage, contract hours and
last-minute changes.

Design and implement a **first useful version** of a scheduling system. It should
help with:

- Creating weekly shifts
- Assigning employees to shifts
- Registering employees and their roles
- Registering availability
- Checking whether a schedule is valid
- Handling last-minute changes, such as illness

You do **not** need to build full automatic scheduling. A useful first version
helps a planner build a schedule by hand and tells them when something is wrong.

## 👉 Start by understanding the bar

This README does **not** hand you the details of how the bar runs — the roles
people work, the kinds of shift in a day, when the bar is actually open, who can
do what. That's on purpose. Working that out is part of the exercise.

You can learn a lot from the scaffold itself: the pages, and the data in
`src/data` (also exposed over `/api/*`), describe the bar as it is today.

But the scaffold only shows you *what is*, not *what's allowed*. What makes a
schedule valid or fair — how shifts may be combined, how availability and
contracts must be respected, what counts as a real problem versus a
nice-to-have — lives with the people who run the bar.

**Interview the stakeholders (your facilitators) to discover the rules.**
Different stakeholders know different things, they don't always agree, and not
everything they ask for is a hard rule. Working out the difference between
**hard constraints** (make a schedule invalid) and **preferences** (make it
better or fairer) is a big part of this exercise.

## Getting started

Requirements: **Node.js 18.18+** (Node 20+ recommended).

```bash
npm install
npm run dev
```

Then open <http://localhost:3000>.

## What's in the box

A Next.js (App Router) + TypeScript + Tailwind CSS + shadcn/ui project.

| Page          | What it shows                                                  |
|---------------|----------------------------------------------------------------|
| `/`           | The challenge and a starting overview of the bar               |
| `/employees`  | The 15 employees, their roles and contract hours               |
| `/availability` | When each person says they can work, next to the opening hours |
| `/schedule`   | An empty weekly grid — this is what you build out              |

The data is a plain **in-memory database** (no setup, resets when the server
restarts):

```
src/data/
  types.ts         # domain types (Employee, AvailabilityWindow, BarInfo, …)
  employees.ts     # the 15 employees
  availability.ts  # what each employee says they can work
  barInfo.ts       # roles, shift types, opening hours
  db.ts            # read helpers used by the pages and the API
```

It's already exposed over a small read-only API you can build against:

- `GET /api/employees` — list of employees
- `GET /api/employees/[id]` — one employee + their availability
- `GET /api/availability` — everyone with their availability windows
- `GET /api/bar-info` — roles, shift types, opening hours
- `GET/POST /api/schedule` — a stub for **you** to implement

> Heads-up: the availability data does **not** line up neatly with the opening
> hours. That's on purpose — some people are only free when the bar is closed or
> before it opens, some leave before closing, and weekend cover is thin. Don't
> assume "enough people" means "a working schedule".

## Helper skills (`.claude/`)

If you're using Claude Code, this project ships with skills you can lean on. Ask
for them by name or just describe what you're doing:

- **requirements-discovery** — run good stakeholder interviews and sort findings
  into hard constraints vs. preferences.
- **writing-gherkin** — turn those findings into `.feature` files with clear
  Given/When/Then scenarios.
- **domain-modeling** — design the shifts/assignments/schedule data on top of the
  existing employee data.
- **building-pages** — how this scaffold is wired: adding pages, API routes and
  using the UI components.

## Suggested flow

1. **Interview** the stakeholders. Capture findings; mark each as hard
   constraint or preference. (`requirements-discovery`)
2. **Model** the new data you need — shifts, assignments, a week.
   (`domain-modeling`)
3. **Specify** the rules as scenarios before coding them. (`writing-gherkin`)
4. **Build** the pages and validation. (`building-pages`)
5. Keep the first version **small and useful**.

## Notes

- This is intentionally barebones — no auth, no real database, no scheduling
  logic. All of that is yours to add (or deliberately leave out).
- Styling is a deliberately plain "internal tool" look. Function over polish.
