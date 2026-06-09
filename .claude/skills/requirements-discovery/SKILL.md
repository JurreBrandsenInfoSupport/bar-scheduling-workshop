---
name: requirements-discovery
description: Use when interviewing the bar's stakeholders to gather scheduling requirements - structures questions, captures findings, and sorts them into hard constraints vs. preferences without assuming the answers.
---

# Requirements Discovery

You are helping a workshop team turn vague stakeholder conversations into clear,
testable requirements for a bar scheduling system. You do **not** already know
the rules — they have to be discovered by interviewing the people who run the
bar (the facilitators role-playing stakeholders).

## The one distinction that matters most

Every requirement you uncover is either:

- **Hard constraint** — if broken, the schedule is *invalid*. ("Nobody can be
  scheduled when they are unavailable.")
- **Preference** — makes the schedule *better or fairer*, but does not by itself
  make it invalid. ("Spread the unpopular shifts evenly.")

Teams that skip this distinction either build something too rigid (treating
preferences as blockers) or too loose (letting invalid schedules through). Force
the distinction for every single finding.

## How to run an interview

There are three stakeholders, and they know different things:

- **Bar owner** — business, cost, legal/contract risk, wants a small useful
  system fast.
- **Floor manager** — the planner; knows the day-to-day operational rules.
- **Employee representative** — fairness, availability, what people can/can't do.

Treat their input as **overlapping but incomplete**. If only one person
mentioned something, confirm it with another. If two of them disagree, that
disagreement is itself a finding.

Good questions to ask (adapt, don't read aloud):

- "What would make you reject a schedule outright?" (→ hard constraints)
- "What would make you grumble but accept it?" (→ preferences)
- "Walk me through the last time scheduling went wrong."
- "Who *can't* do which jobs, and why?"
- "What happens when someone calls in sick that morning?"
- "Is that a rule, or just something you try to do?" — ask this constantly.

## Capture findings like this

Keep a running list. For each finding record: the rule, who said it, whether it
is hard or a preference, and how you would test it.

```
| # | Finding                                  | Source(s)        | Type        | How we'd check it                      |
|---|------------------------------------------|------------------|-------------|----------------------------------------|
| 1 | Don't schedule people when unavailable   | Manager, Rep     | Hard        | No assignment overlaps an unavailable slot |
| 2 | Spread closing shifts fairly             | Rep              | Preference  | Warn if one person has > N closings/week   |
```

Save the table to `docs/requirements.md` in the project so the whole team shares
one source of truth.

## Watch out for

- **Assuming headcount is enough.** "Three people on Friday" can still be wrong
  if none of them can do a required role.
- **Inventing rules nobody stated.** If you didn't hear it in an interview,
  it's an assumption — write it down as a question to confirm, not a fact.
- **Gold-plating.** A useful first version validates a manually-built schedule.
  It does not need full automatic scheduling, payroll, or optimisation.

## Next step

Once findings are captured, turn the testable ones into scenarios — invoke the
`writing-gherkin` skill.
