---
layout: lesson
title: "Backlog Management and Sprint Planning"
description: "Build and order a product backlog, refine items, and plan sprints around a goal and realistic capacity."
course: ai-project-management
lesson: 5
permalink: /courses/ai-project-management/05-backlog-and-sprint-planning/
---

# Backlog Management and Sprint Planning

## Introduction

The product backlog is the single ordered list of what the team might do. Sprint planning picks a portion of it, forms a goal, and decides how to start. When these two practices work, the team always knows what is most important and what it is committing to now. When they do not, the backlog becomes a graveyard of wishes and sprints become lists of unrelated tickets.

## Learning Objectives

- Create a product backlog from requirements, the WBS, and architecture work.
- Order the backlog using value, risk, dependency, and cost.
- Run backlog refinement and apply Definition of Ready.
- Plan a sprint around a goal using capacity, not wishes.
- Apply slicing techniques to get small, valuable items.
- Use AI to prepare backlog and sprint planning artifacts, with human decisions.

## 1. What Belongs in the Backlog

The backlog contains everything that may be needed to deliver and improve the product:

- **Features:** user stories derived from the SRS.
- **Technical work:** infrastructure, refactoring, observability, security tasks.
- **Quality work:** test automation, performance and recovery tests.
- **Spikes:** time-boxed investigations of unknowns.
- **Defects:** bugs found in the product.
- **Operational and documentation work.**

Hiding technical and quality work outside the backlog means it competes invisibly with features, and always loses. Put it where it can be prioritized.

Each item should carry a WBS ID and requirement IDs (traceability), a short description, acceptance criteria when ready, and an estimate when appropriate.

## 2. The Shape of a Healthy Backlog

```text
Top   ->  small, clear, ready items (next 1-2 sprints)
Middle ->  medium items, partially refined
Bottom ->  large epics and ideas, coarse and unrefined
```

The top is detailed; the bottom is coarse. Refining everything is waste because priorities will change. Review and prune: delete items no one will ever do. A backlog of 500 items that nobody reads has no value.

## 3. Ordering

Ordering expresses priority. Combine several considerations:

| Factor | Question |
|---|---|
| Value | How much do users or the business benefit? |
| Risk and uncertainty | Does it reduce a major unknown or an architectural risk? |
| Dependency | Does other work need it first? |
| Cost | How big is it? |
| Time sensitivity | Is there a deadline or a window? |
| Learning | Will it generate valuable feedback? |

Simple techniques to help:

- **MoSCoW** from the SRS (Must, Should, Could, Won't) as a first filter.
- **Weighted shortest job first (WSJF):** cost of delay divided by job size, useful when you have estimates.
- **Value vs. effort** plots to find quick wins and expensive low-value items.

A scoring formula supports a conversation; it does not replace one. The product owner decides the order and takes responsibility for it.

## 4. Refinement

Backlog refinement is the ongoing activity of adding detail, estimates, and order to items so they are ready for upcoming sprints. Typical practice: a short session each week with the product owner and developers, with about 10% of capacity.

In refinement:

1. Review items near the top.
2. Clarify the outcome and acceptance criteria.
3. Identify unknowns; create spikes when needed.
4. Split items that are too big.
5. Estimate (next lesson).
6. Confirm Definition of Ready.

## 5. Slicing: Getting Items Small and Valuable

Small items give faster feedback, steadier flow, and more predictable forecasts. Slice **vertically**, so each slice delivers some value through all layers (interface, logic, data), instead of horizontally by layer.

Common slicing patterns:

| Pattern | Example |
|---|---|
| Workflow steps | Upload CSV, then map columns, then confirm import |
| Happy path first, then exceptions | Import a valid file; then handle invalid rows; then large files |
| Data variations | One source format first, then others |
| Business rules | Basic duplicate detection, then similarity-based detection |
| Simple then complex | Manual theme assignment, then suggested themes |
| Role | Editor flows first, then Viewer and Admin |
| Spike then build | Investigate search approach, then implement |

If you cannot slice an item, you may not understand it yet. Ask what the smallest version is that a user could notice.

## 6. Sprint Planning

Sprint planning answers three questions:

1. **Why is this sprint valuable?** The product owner proposes a sprint goal.
2. **What can be done in this sprint?** Developers select backlog items, using their capacity and past performance.
3. **How will the chosen work get done?** Developers plan the first steps, usually tasks for the first days.

Inputs: the ordered, refined backlog; the Definition of Done; team capacity; recent performance; known events (holidays, releases, on-call).

Outputs: a **sprint goal** and a **sprint backlog** with a plan.

### The Sprint Goal

A sprint goal is a short statement of the purpose of the sprint, giving the team coherence and flexibility on scope.

Weak: "Complete tickets 41, 42, 45, 47, and 50."
Better: "A user can upload a CSV file and see imported feedback items listed in their workspace, with isolation between workspaces verified."

The goal is the commitment; the selected items are a forecast. If the team discovers the work is larger than expected, it negotiates scope with the product owner while preserving the goal.

## 7. Capacity-Based Planning

Compute capacity honestly:

| Item | Example |
|---|---|
| Engineers | 4 (one at 60% because of operations) |
| Working days in sprint | 10 |
| Raw capacity | 4 x 10 = 40 person-days |
| Adjustments | Operations share (-4), holidays (-2), meetings and refinement (-10%), planned support and on-call (-2) |
| Planning capacity | about 28 person-days, which is not all available for feature work |

Then compare with the size of the selected work, using the team's **historical throughput** once you have it. In the first sprints there is no history; plan conservatively and learn. Do not plan to 100% of capacity: leave slack for the unexpected, since work is rarely perfectly predictable.

## 8. Sprint Zero and the Walking Skeleton

For a new project, the first sprint or two often focus on getting the foundation and the riskiest path working: repository, CI/CD, environments, the tenant model, and a thin end-to-end flow. This corresponds to the architecture's recommended first slice. Resist the temptation to call this "setup" and show no working software: aim for a **walking skeleton**, a minimal but real end-to-end flow that can be demonstrated in the sprint review.

## 9. Using AI

AI can draft stories from requirements, propose slices, check items against the Definition of Ready, and suggest sprint goals. Provide your real backlog and capacity; ask for options.

```text
Act as an agile delivery coach helping prepare sprint planning.

Inputs:
- Top of the ordered backlog with descriptions and acceptance
  criteria: [paste]
- Definition of Ready and Definition of Done: [paste]
- Team capacity for the sprint: [numbers and adjustments]
- Roadmap milestone this sprint contributes to: [paste]

Tasks:
1. Check each item against the Definition of Ready; list gaps.
2. Identify items that are too large, and propose vertical slices.
3. Propose two or three candidate sprint goals and the items that
   support each, and the trade-offs between them.
4. Flag dependencies or risks that could prevent the goal.
5. List questions the product owner and developers must answer.

Do not select the sprint scope for the team. Present options only.
Do not invent estimates.
```

The team and product owner decide goal and scope in the planning conversation. Use AI beforehand to prepare, not during to replace the discussion.

## 10. Practical Exercise

For SignalDesk (or your own project):

1. Build the initial backlog (at least 40 items) from the SRS, WBS, and architecture risks, including technical, quality, and spike items, each with WBS and requirement IDs.
2. Order the top 20 items and write the reasoning for the ordering.
3. Refine the top 10 to Definition of Ready, slicing items vertically where needed.
4. Compute sprint capacity with adjustments.
5. Write a sprint goal and select a plan for Sprint 1 (and a draft for Sprint 2), clearly marked as forecasts.
6. Run the AI preparation prompt and compare the options with your own.

## Verification

You are ready to continue when:

- The backlog includes feature, technical, quality, and spike items with traceability.
- The top of the backlog is ordered with stated reasons and meets Definition of Ready.
- Items are sliced vertically.
- Sprint 1 has a value-expressing goal and a capacity calculation.
- No AI-generated estimate or scope decision was accepted without team confirmation.

## Key Takeaways

- One ordered backlog holds all work, including technical and quality work.
- Refine the top; keep the bottom coarse; slice vertically.
- A sprint goal gives purpose; selected items are a forecast.
- Plan to realistic capacity; AI prepares options, the team decides.

## What's Next?

To plan to capacity you need estimates. Next, we look at estimation: how to estimate honestly, with ranges and evidence, and how to use estimates for forecasting without turning them into promises.
