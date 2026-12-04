---
layout: lesson
title: "Defect Analysis and Continuous Quality Improvement"
description: "Report, triage, and analyze defects, find root causes, learn from escapes, and use quality metrics to improve the process without blaming people."
course: ai-quality-engineering
lesson: 10
permalink: /courses/ai-quality-engineering/10-defect-analysis/
---

# Defect Analysis and Continuous Quality Improvement

## Introduction

Defects are information. Each one says something about the code, the process that allowed it, and the tests that missed it. Teams that only fix defects repeat them. Teams that analyze them improve.

This lesson covers the full cycle: writing reports that others can act on, triaging by severity and priority, finding root causes, analyzing escapes, and using metrics carefully.

## Learning Objectives

- Write clear, reproducible defect reports.
- Distinguish severity from priority and apply a triage process.
- Perform root-cause analysis using techniques such as the five whys and cause categories.
- Analyze defect escapes and turn findings into process and test improvements.
- Choose quality metrics that inform decisions and avoid metrics that distort behavior.
- Use AI to deduplicate, cluster, and analyze defects, while keeping judgment human.

## 1. Anatomy of a Good Defect Report

A good report lets someone reproduce the problem without asking questions.

| Field | Content |
|---|---|
| Title | Specific and searchable: "Import accepts rows with future dates and shows them as recent" |
| Environment | Version or commit, environment, browser, data |
| Steps to reproduce | Numbered, minimal, with input data attached |
| Expected result | And the requirement or source of that expectation |
| Actual result | What happened, with exact messages, screenshots, logs, and request IDs |
| Frequency | Always, intermittent (how often), once |
| Impact | Who is affected and how |
| Evidence | Attachments, traces, a failing test if available |

The best attachment is a **failing automated test** that reproduces the defect. It documents the bug, proves the fix, and prevents regression.

Do not include real customer data or secrets in defect reports or in anything pasted into tools.

## 2. Severity and Priority

These are different questions:

- **Severity:** how bad is the impact when it occurs?
- **Priority:** how soon should we fix it, considering severity, frequency, workarounds, deadlines, and cost?

| Severity | Definition (illustrative) | Example |
|---|---|---|
| Critical | Data loss or exposure, security breach, system unusable | One workspace can read another's feedback |
| High | Major function broken, no reasonable workaround | Imports silently drop valid rows |
| Medium | Function impaired, workaround exists | Rejected-row report shows wrong row numbers |
| Low | Minor or cosmetic | Misaligned label |

A low-severity defect may be high priority (a typo in a customer-facing legal notice before launch). A high-severity defect may be low priority if it is extremely rare and a workaround exists, but that is a business decision, recorded explicitly.

Write the severity definitions down so that triage is consistent. Include a rule: **security and data-integrity issues are triaged immediately,** by someone accountable.

## 3. Triage

A short, regular triage meeting (or rotating owner) for new defects:

1. **Confirm and reproduce.** Is it real? Is it a duplicate?
2. **Classify.** Severity, area, type (code, requirement, environment, data, documentation).
3. **Decide.** Fix now, schedule, defer with justification, or reject (not a defect, working as specified, with the requirement updated if the specification is wrong).
4. **Assign an owner and a target.**
5. **Link** to requirements, tests, and related defects.

Keep the backlog of open defects small and visible. A defect list that only grows is a signal that triage is not working. Defer decisions are fine; **ignoring** is not.

## 4. Root-Cause Analysis

Fixing the symptom prevents one recurrence. Fixing the cause prevents a class of defects.

**Five whys.** Ask "why?" repeatedly until you reach a cause you can act on:

```text
Defect: Some valid rows were dropped during import.
Why? The batch insert failed and the error was swallowed.
Why was the error swallowed? A broad exception handler logged and continued.
Why was it broad? It was generated and merged without review of error paths.
Why no test? No test simulated a failure in the middle of a batch.
Why not? The test strategy had no failure-injection guidance for jobs.
Action: add failure-injection tests; add "swallowed exceptions" to the
review checklist and a lint rule; update the strategy.
```

Stop at causes within the team's control. Avoid ending at "human error"; ask what allowed the error to reach production.

**Cause categories** help you see patterns across defects: requirements (ambiguous, missing), design, coding (logic, boundary, error handling), integration, data, configuration, environment, test gap, process, communication, and, increasingly, **AI-assisted development** (invented API, unreviewed generated code, weakened test).

**Blameless analysis.** The aim is to improve the system, not to find a culprit. If people fear blame, they hide problems, and the data becomes useless.

## 5. Escape Analysis

An **escaped defect** is one found after the stage where it should have been caught: in production, or by a customer rather than by the pipeline. For each significant escape, ask:

1. **Where was it introduced?** (requirements, design, code, configuration)
2. **Where could it have been caught earliest?** (review, unit test, integration test, E2E, monitoring)
3. **Why was it not caught there?** (no test, weak assertion, wrong level, test not run, flaky test ignored, no review)
4. **What is the smallest change that would catch the whole class next time?** (a test, a lint rule, a checklist item, an architectural guard, an alert)

Then **act**: add the regression test first, fix the defect, and implement the preventive measure. Record the action in the defect and review follow-through at the next retrospective.

## 6. Defect Patterns and Hotspots

Defects cluster. Look for patterns over time:

- Modules with the most defects and the most change (candidates for refactoring and extra tests).
- Recurring cause categories (for example, boundary conditions, error handling, tenant scoping).
- Defects by stage found, to see whether the pipeline catches what it should.
- Defects discovered by customers versus by the team.
- Links between defects and particular kinds of change (large pull requests, generated code, rushed releases).

Use these to adjust the test strategy: more tests where defects concentrate, new checks for recurring causes.

## 7. Quality Metrics That Help (and Hurt)

**Useful measures** (as trends, for the team, to inform decisions):

| Metric | What it tells you |
|---|---|
| Escaped defects by severity | How well the process protects users |
| Change failure rate and time to restore | Delivery stability |
| Defect detection by stage | Whether defects are caught early or late |
| Mean time to fix (by severity) | Responsiveness |
| Flaky-test rate and suite duration | Health of the safety net |
| Open defect age | Whether triage and fixing keep up |
| Requirement and risk coverage | Whether the risks are addressed |
| Mutation score on high-risk modules | Strength of critical tests |

**Harmful uses:**

- **Counting defects per developer or tester.** It rewards hiding and arguing and punishes honesty.
- **Rewarding numbers of bugs found or tests written.** It encourages quantity over value.
- **Treating a single number as the definition of quality.**

Metrics are conversation starters. Pair them with narrative: what happened, what we learned, what we changed.

## 8. Using AI for Defect Analysis

AI is useful for processing large amounts of defect data and text.

```text
Act as a quality analyst.

Inputs:
- Defect list for the last [period] (titles, descriptions, severity,
  component, how found, cause if known): [paste, anonymized]
- Recent changes and releases: [paste]

Tasks:
1. Identify likely duplicates and group related defects.
2. Cluster defects by apparent cause and by component.
3. Identify patterns: recurring causes, hotspots, stages where
   defects are found late.
4. For the three most significant clusters, suggest preventive
   measures (tests, checks, design changes, process changes).
5. List the questions I should investigate to confirm these
   patterns.
Do not assign blame to individuals. Separate observations from
inferences, and say where data is too thin to conclude anything.
```

Also useful: drafting reproduction steps from logs, summarizing long defect threads, suggesting the likely component from a stack trace, and drafting the five-whys structure for discussion. The assistant sees only what you give it, so verify the clusters and causes against the actual defects, and decide actions as a team.

## 9. Practical Exercise

For SignalDesk (or your project):

1. Define severity and priority levels, and a triage process with an owner and cadence.
2. Collect or create at least ten defects (from the increment's known issues, the exercises in earlier lessons, or a realistic set you write). Write reports with the standard fields, and attach a failing test for at least three.
3. Run triage on the set, and record the decision and reason for each.
4. Perform a five-whys analysis on the two most serious defects, including at least one that your tests should have caught.
5. Perform escape analysis on one defect: where could it have been caught earliest, and what check would catch the whole class?
6. Run the AI clustering prompt on the set; verify the clusters and the suggestions.
7. Choose five quality metrics for your team and write down, for each, how it will be used and how it could be misused.

## Verification

You are ready to continue when:

- Defect reports are reproducible by someone else.
- Severity definitions exist, and security and data-integrity issues have an immediate path.
- Each analyzed defect has a root cause expressed as an actionable process or system cause.
- Each escape produced at least one preventive change, and a regression test.
- Metrics are defined for team learning, not for evaluating individuals.

## Key Takeaways

- Defects are information about code, process, and tests.
- Separate severity (impact) from priority (timing), and triage consistently.
- Find root causes and fix classes of problems, blamelessly.
- Escape analysis turns each escaped defect into a stronger safety net.
- Measure trends for learning; never rank people by defect counts.

## What's Next?

You now have all the building blocks of a quality practice. In the capstone, you assemble them into a Quality Assurance Strategy for SignalDesk and assess the release candidate against it.
