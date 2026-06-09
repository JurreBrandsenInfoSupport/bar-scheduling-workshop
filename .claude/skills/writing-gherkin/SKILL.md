---
name: writing-gherkin
description: Use when turning discovered scheduling requirements into Gherkin .feature files - writes clear Given/When/Then scenarios for both hard constraints (must hold) and preferences (warnings), keeping each scenario focused and testable.
---

# Writing Gherkin Feature Files

You are helping a workshop team write Gherkin scenarios that pin down what their
bar scheduling system must do. Gherkin (`Given / When / Then`) turns a fuzzy
requirement into something concrete enough to build and test against.

## Structure

```gherkin
Feature: <one capability, e.g. "Availability is respected">
  As a <role>
  I want <something>
  So that <benefit>

  Scenario: <one specific situation>
    Given <starting state>
    When <action taken>
    Then <expected outcome>
```

## Rules of thumb

- **One behaviour per scenario.** If you need "and also" in the `Then`, it is
  probably two scenarios.
- **Concrete over abstract.** "Given Sven is unavailable on Tuesday" beats
  "Given an unavailable employee."
- **Name the type of rule.** A hard constraint produces a rejected/invalid
  outcome; a preference produces a *warning* that does not block. Make the
  `Then` say which.
- **Use Scenario Outline + Examples** when the same logic repeats with different
  data, instead of copy-pasting scenarios.

## Hard constraint — example shape

```gherkin
Feature: Availability is respected

  Scenario: Assigning someone to a shift they are not available for
    Given an employee who is not available on Friday evening
    When the planner assigns them to the Friday closing shift
    Then the schedule is marked invalid
    And the reason "outside availability" is shown
```

## Preference — example shape

```gherkin
Feature: Fair spread of unpopular shifts

  Scenario: One person gets most of the closing shifts
    Given the weekly schedule is otherwise valid
    When one employee is assigned 4 of the 6 closing shifts
    Then the schedule is still valid
    But a fairness warning is shown for that employee
```

Notice the difference: invalid + reason for a hard constraint, still valid +
warning for a preference. Keep that contrast visible in your `.feature` files.

## Where to put them

Create a `features/` folder and one `.feature` file per capability, e.g.
`features/availability.feature`, `features/role-coverage.feature`,
`features/contract-hours.feature`, `features/rest-after-closing.feature`.

## Important

Only write scenarios for rules you actually confirmed with a stakeholder. If you
are guessing, write the scenario as a `@question` you still need to verify —
don't bake an unconfirmed assumption into your tests. Use the
`requirements-discovery` skill to gather and classify rules first.
