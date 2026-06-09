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

## What everyone already knows (public facts)

**Roles**

- Bartender
- Cook (kitchen)
- Shift manager / responsible person

**Shift types**

- **Opening** — preparation before opening
- **Mid** — main service period
- **Closing** — cleaning, closing, and locking up

**Opening hours**

| Day              | Opening hours |
|------------------|---------------|
| Monday           | Closed        |
| Tuesday–Thursday | 16:00–00:00   |
| Friday           | 16:00–02:00   |
| Saturday         | 14:00–02:00   |
| Sunday           | 14:00–23:00   |

## 👉 The most important thing

The facts above are **everything that is written down**. They do not tell you
what makes a schedule valid or fair — for example how shifts may be combined,
how availability and contracts must be respected, or what counts as a problem
versus just a nice-to-have.

**Those requirements live with the people who run the bar. Interview the
stakeholders (your facilitators) to discover them.** Different stakeholders know
different things, they don't always agree, and not everything they ask for is a
hard rule. Working out the difference between **hard constraints** (make a
schedule invalid) and **preferences** (make it better or fairer) is a big part
of this exercise.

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
| `/`           | The challenge and the public facts                             |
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
