---
layout: lesson
title: "Agile and Scrum: Choosing and Tailoring a Delivery Approach"
description: "Understand agile principles, the Scrum framework, and alternatives such as Kanban, and tailor a delivery approach to a small team."
course: ai-project-management
lesson: 4
permalink: /courses/ai-project-management/04-agile-and-scrum/
---

# Agile and Scrum: Choosing and Tailoring a Delivery Approach

## Introduction

Software requirements and understanding change as the work progresses. A delivery approach that assumes everything is known upfront will be repeatedly surprised. **Agile** approaches accept this and organize work in short cycles that deliver working software and produce feedback.

"Agile" is a set of values and principles, not a method. **Scrum** and **Kanban** are specific frameworks. You do not need to adopt one in full; you need to adopt practices that fit your team and context, and understand why each exists.

## Learning Objectives

- Explain the agile values and the problems they address.
- Describe Scrum's roles, events, and artifacts and their purposes.
- Compare Scrum, Kanban, and hybrid approaches.
- Tailor a delivery approach and working agreements for a small team.
- Recognize common anti-patterns.
- Use AI to support agile practices without replacing the human conversations that make them work.

## 1. Agile in Brief

The Agile Manifesto values:

- Individuals and interactions over processes and tools.
- Working software over comprehensive documentation.
- Customer collaboration over contract negotiation.
- Responding to change over following a plan.

The right-hand items still matter; the left-hand items matter more. Practically, agile means: deliver in small increments, get feedback early and often, keep the product always in a releasable or near-releasable state, and adapt the plan as you learn.

Note the relationship to the earlier courses: documentation such as the SRS and architecture remains valuable; agile does not forbid it. It asks for **just enough** and for it to evolve with the product.

## 2. Scrum Framework

Scrum organizes work into fixed-length **sprints** (commonly one to four weeks) that each produce a potentially releasable increment.

**Roles**

| Role | Accountability |
|---|---|
| Product Owner | Maximizes the value of the product; owns and orders the product backlog |
| Scrum Master | Helps the team understand and use Scrum; removes impediments; coaches the team and organization |
| Developers | Deliver the increment; own how the work is done and how much they take on |

**Events**

| Event | Purpose |
|---|---|
| Sprint | The container for all work: a fixed time-box |
| Sprint Planning | Decide why the sprint is valuable (goal), what can be done, and how the work will be done |
| Daily Scrum | A short check for the developers to inspect progress toward the sprint goal and adapt the plan for the day |
| Sprint Review | Inspect the increment with stakeholders and adapt the backlog |
| Sprint Retrospective | Inspect how the team worked and decide improvements |

**Artifacts and commitments**

| Artifact | Commitment |
|---|---|
| Product Backlog | Product Goal |
| Sprint Backlog | Sprint Goal |
| Increment | Definition of Done |

Scrum is intentionally minimal. It is often misunderstood as a ceremony schedule; its real mechanism is the transparency-inspection-adaptation loop.

## 3. Kanban and Alternatives

**Kanban** visualizes work on a board, limits work in progress (WIP), and manages flow. It has no fixed iterations or roles.

| Aspect | Scrum | Kanban |
|---|---|---|
| Cadence | Fixed sprints | Continuous flow |
| Commitment | Sprint goal and selected backlog items | Work-in-progress limits |
| Roles | Defined | None prescribed |
| Change within cycle | Discouraged during the sprint | Allowed any time within WIP limits |
| Metrics | Velocity, burndown, sprint goal achievement | Cycle time, throughput, WIP age |
| Suits | Product development with planned increments | Support, operations, highly unpredictable work |

Many teams use **Scrumban**: sprints and goals for planning, with Kanban-style WIP limits and flow metrics. Choose based on the work, not ideology.

When might a more plan-driven approach be appropriate? When requirements are fixed and well understood, when contracts demand it, or when external dependencies impose sequence (for example hardware or regulatory approvals). Even then, iterative delivery of the software inside the plan helps.

## 4. Tailoring for SignalDesk

Context (illustrative): four engineers, part-time product owner, high uncertainty in the first weeks, pilot customers as eventual users, a fixed pilot window.

A reasonable tailoring:

| Choice | Decision | Rationale |
|---|---|---|
| Framework | Scrum with Kanban-style WIP limits | Need sprint goals and cadence; also want flow visibility |
| Sprint length | Two weeks | Fast feedback; short enough to adjust after spikes |
| Roles | Product owner (part-time), tech lead also acts as Scrum master | Team is small; keep overhead low; make the dual role explicit |
| Events | Planning (1 hr per sprint week), Daily (15 min), Review (45 min), Retrospective (45 min) | Proportionate overhead |
| Definition of Done | Code reviewed, tests passing, acceptance criteria met, deployed to test environment, docs updated, no known security regressions | Shared quality bar |
| First sprints | Sprint 0/1 focuses on walking skeleton and spikes | Risk-first plan from the roadmap |

Write the choices as **working agreements** with the reasons. A team that understands why a practice exists will adapt it sensibly; a team that follows it blindly will resent it.

## 5. Definition of Ready and Definition of Done

- **Definition of Ready:** a backlog item is ready for a sprint when it has a clear outcome, acceptance criteria, no blocking unknowns, and is small enough to finish in the sprint.
- **Definition of Done:** the shared checklist that an item must satisfy to count as done. It applies to every item and is how quality is made visible.

Keep both short and visible. Review them in retrospectives, and strengthen the Definition of Done as the team matures (for example adding automated tests, performance checks, accessibility checks).

## 6. Anti-Patterns

| Anti-pattern | Why it hurts | Remedy |
|---|---|---|
| Mini-waterfall in a sprint (design, then code, then test) | Feedback arrives too late; sprint ends with unfinished work | Slice work vertically; integrate and test continuously |
| Product owner as a ticket writer without authority | Slow decisions; unclear priorities | Give real decision rights; ensure availability |
| Velocity as a performance target | Teams inflate estimates; quality drops | Use velocity only for forecasting |
| Meetings that report status to a manager | Wasted time; hides problems | Focus events on the goal and adaptation |
| No sprint goal | Sprint is a list of tickets | Write a goal that expresses value |
| Skipping retrospectives | No improvement | Keep them short but act on at least one improvement |
| Carry-over as normal | Planning is unrealistic | Plan to capacity; learn from misses |
| "Agile" means no documentation or no planning | Chaos | Keep just-enough documents and plans |

## 7. Agile at Scale and With Stakeholders

Even small teams interact with stakeholders and other teams. Agile planning still needs:

- A **product goal** and roadmap communicated to stakeholders.
- A way to give stakeholders visibility: sprint review, a shared board, a short report.
- A way to handle dependencies and external commitments.

Do not scale process before you need to. Add structure when a real coordination problem appears.

## 8. Using AI in Agile Practice

AI can support the team's preparation and follow-up. It should not replace the conversations that agile depends on.

Good uses:

- Drafting sprint goal options from a set of backlog items.
- Summarizing retrospective notes and suggesting themes, which the team then discusses.
- Checking backlog items against the Definition of Ready.
- Preparing a sprint review summary from completed items.

Poor uses: running the retrospective for the team, deciding sprint scope, or using AI summaries to monitor individual developers.

```text
Act as an experienced agile coach.

Context: team size and roles, product goal, sprint length, current
Definition of Done, and the retrospective notes below (anonymized):
[Paste.]

Tasks:
1. Group the notes into themes and indicate how often each appears.
2. For each theme, suggest two experiments the team could try in the
   next sprint, with a success measure.
3. Identify anything in the notes that suggests a systemic problem
   rather than a one-off.

Do not attribute comments to individuals. Do not evaluate
individuals. Suggestions are for the team to discuss, not decide.
```

## 9. Practical Exercise

For SignalDesk (or your own project):

1. Choose a framework (Scrum, Kanban, or hybrid) and write your reasons, tied to the project context.
2. Define roles (including who covers multiple roles), sprint length, and events with durations and purposes.
3. Write a Definition of Ready and a Definition of Done with at least six items each.
4. Write a one-page set of working agreements, including how decisions are made and how impediments are escalated.
5. List the three anti-patterns most likely in your context and your countermeasures.
6. Write a sprint goal for the first sprint based on your roadmap.

## Verification

You are ready to continue when:

- The chosen approach is justified by context, not by habit.
- Roles, events, and artifacts have defined purposes.
- Definitions of Ready and Done are written and visible.
- Working agreements record decisions and rationale.
- The first sprint has a value-expressing goal.

## Key Takeaways

- Agile is about feedback and adaptation; Scrum and Kanban are tools to achieve them.
- Tailor practices to the team and keep overhead proportionate.
- Definitions of Ready and Done make quality and scope visible.
- AI can prepare and summarize, but the team's conversations do the real work.

## What's Next?

With an approach chosen, we put it to work: building and ordering the product backlog, and planning sprints around goals and capacity.
