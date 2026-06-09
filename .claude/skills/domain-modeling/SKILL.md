---
name: domain-modeling
description: Use when designing the data model for the scheduling system - shifts, assignments, and how they relate to the existing employees/availability/bar data, keeping validation rules separate from the data itself.
---

# Domain Modeling

You are helping a workshop team extend the bar's data model so they can build a
schedule on top of the data that already ships in `src/data`.

## What already exists (don't rebuild it)

- `Employee` — id, name, `roles[]`, `contractHours` (`src/data/employees.ts`)
- `AvailabilityWindow` — day + from/to, keyed by employee (`src/data/availability.ts`)
- `BarInfo` — roles, shift types, opening hours (`src/data/barInfo.ts`)
- Read helpers in `src/data/db.ts`, exposed over `/api/*`

Read `src/data/types.ts` first so your new types fit the existing ones.

## What you probably need to add

Think about the few new concepts the assignment implies, and how they connect:

- **Shift** — a slot to be filled: which day, which shift type. Possibly a
  start/end time. (How shift types map to exact times is something to confirm
  with stakeholders.)
- **Assignment** — links one employee to one shift. This is the thing the
  planner creates and edits.
- **Week / Schedule** — a collection of shifts + assignments for one week.

Sketch the relationships before writing code:

```
Week 1 ── has many ──▶ Shift ── filled by ──▶ Assignment ──▶ Employee
                         │                                      │
                    (day, type)                          (roles, hours,
                                                          availability)
```

## Keep data and rules apart

A recurring trap: baking validation into the data types. Keep them separate.

- **Data types** describe *what is* (an assignment exists).
- **Validation functions** describe *what is allowed* (is this assignment OK?).

A good shape is a pure function:

```ts
function validateSchedule(schedule: Schedule): {
  errors: Problem[];   // hard-constraint violations → invalid
  warnings: Problem[]; // preference issues → still valid
}
```

This mirrors the hard-constraint / preference split you discovered in
interviews, and makes each rule easy to test with a Gherkin scenario.

## Tips

- Model **availability as data you read**, not a rule you hardcode — the rule
  ("don't schedule outside availability") is a check *over* that data.
- Store new data the same way as the existing data: plain in-memory modules in
  `src/data`, with helpers in `db.ts`. No database needed for a first version.
- Don't model things the assignment explicitly excludes (payroll, legal
  compliance, optimisation). Keep the model small.

## Next step

When the model is sketched, add a page/endpoint with the `building-pages` skill,
and capture the rules as scenarios with `writing-gherkin`.
