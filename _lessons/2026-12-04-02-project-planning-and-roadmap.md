---
layout: lesson
title: "Project Planning: Milestones, Roadmap, and Planning Horizons"
description: "Plan at multiple horizons, define milestones tied to outcomes, and build a roadmap that is honest about uncertainty."
course: ai-project-management
lesson: 2
permalink: /courses/ai-project-management/02-project-planning-and-roadmap/
---

# Project Planning: Milestones, Roadmap, and Planning Horizons

## Introduction

Planning is not predicting. It is deciding what to do, in what order, with what information, and what to check along the way. The right level of detail depends on how far ahead you are looking: the near future can be planned precisely; the far future should be stated as intentions and bets.

Software projects fail in two opposite ways: by planning in false detail (a 200-line schedule that was wrong in week two) and by not planning at all. This lesson builds a plan with the right resolution at each distance.

## Learning Objectives

- Apply multi-horizon planning: detailed near term, coarse long term.
- Define milestones as verifiable outcomes, not dates on a calendar.
- Sequence work using risk and dependency, not only business value.
- Build an outcome-based roadmap with confidence levels.
- Use AI to explore sequencing and expose hidden dependencies.

## 1. Planning Horizons

| Horizon | Typical span | Detail | Certainty |
|---|---|---|---|
| Strategic | Project goal and timeline | Objectives, major milestones | Low; expect change |
| Release | 1-3 months | Features by milestone, epics | Medium |
| Iteration (sprint) | 1-4 weeks | Specific stories and tasks | High |
| Daily | Day-to-day | Coordination | Very high |

The further out, the coarser and more provisional. **Rolling-wave planning** keeps the next iteration detailed and the next release outlined, and refreshes both continuously. A plan is a living document that is re-planned at known intervals.

## 2. Milestones That Mean Something

A milestone is a point at which something verifiable is true. Avoid date-only milestones such as "Month 2". Define each by a demonstrable outcome and exit criteria.

| Milestone | Outcome | Exit criteria (illustrative) |
|---|---|---|
| M1: Architectural skeleton | The riskiest path works end to end | A CSV can be uploaded, queued, processed by the worker, stored, and found by search in a deployed test environment; tenant isolation tests pass |
| M2: Internal alpha | Core workflow usable by the team | A user can import, create themes, link evidence, and produce a summary; Must requirements for these flows pass acceptance criteria |
| M3: Pilot-ready | Safe to put real customer data in | Security and privacy requirements met; backup restore tested; runbook exists |
| M4: Pilot release | First customers using it | Five workspaces onboarded; support process active |
| M5: Pilot review | Learning captured | Pilot results reviewed against success criteria; go/no-go on next phase |

Notice that M1 corresponds to the architecture course's recommended first slice. Good milestones reduce risk early rather than leaving integration to the end.

## 3. Sequence by Risk and Dependency, Not Only Value

Delivering the highest-value feature first sounds right, but a high-value feature that rests on an unproven technical assumption is a trap. Consider three factors:

- **Value:** what stakeholders gain.
- **Risk:** how uncertain or hazardous the work is.
- **Dependency:** what must exist first.

A common good practice is to **front-load risk**: tackle the uncertain, structural, or integration-heavy work early while change is cheap and while there is time to react. Do the spikes and walking skeleton first; polish later.

Map dependencies explicitly:

```text
Tenant model --> Auth & workspace --> Import --> Themes --> Evidence --> Summaries
                                         \                       /
                                          +--> Search index ----+
```

Dependencies reveal the earliest feasible order and which work can proceed in parallel.

## 4. Outcome-Based Roadmap

A roadmap communicates direction without false precision. Prefer **Now / Next / Later** or time-boxed phases with outcomes, and indicate confidence.

| Phase | Outcome | Confidence | Notes |
|---|---|---|---|
| Now (weeks 1-4) | Prove the end-to-end skeleton; resolve the search spike | High | Detailed in sprint plans |
| Next (weeks 5-10) | Core workflow usable internally | Medium | Scope may shift after spike results |
| Later (weeks 11-16) | Hardening, pilot readiness, onboarding | Low-Medium | Depends on findings from Now and Next |

Confidence labels are an honest signal to stakeholders that not everything is equally certain. A roadmap with a hundred feature checkboxes and exact dates invites a false sense of precision.

## 5. Include More Than Features

A realistic plan includes non-feature work, which often decides whether the project succeeds:

- Environment setup, CI/CD, and observability.
- Security and privacy work.
- Data migration or import tooling.
- Documentation and runbooks.
- Testing, including performance and recovery tests.
- Onboarding of pilot customers and support readiness.
- Buffer for the unknown.

Teams that plan only features discover the rest at the end, as emergency work.

## 6. Buffers and Commitment

Software work has uncertainty that is not symmetric: tasks run late more often than early, and delays accumulate. Put contingency where it can be seen and managed: at the project or milestone level, not hidden in each task estimate. A common approach is to separate a **commitment** (the date you will meet with high confidence) from a **target** (the date you aim for) and tell stakeholders the difference.

Be honest with the sponsor: if the scope in the charter cannot fit the date with confidence, say so early, and offer options (reduce scope, extend date, add capacity with the cost of onboarding).

## 7. Use AI to Explore the Plan

AI is useful for exploring orderings, spotting dependencies, and generating checklists of overlooked work. It cannot know your actual dependencies or capacity unless you provide them.

```text
Act as an experienced delivery lead.

Inputs:
- Charter: objectives, scope, constraints, target dates.
- Requirements priorities (Must/Should/Could) and architecture
  summary, including the risk register and recommended first slice.
- Team: 4 engineers (one part-time on operations), product owner
  part-time. Mark these as assumptions.

Tasks:
1. Propose a milestone structure with outcomes and exit criteria.
2. Identify dependencies between major work areas, and list the
   work that can be parallelized.
3. Propose a risk-first sequence and explain the reasoning.
4. List work that is commonly forgotten in projects like this.
5. Identify where the charter's scope, dates, and capacity appear
   inconsistent.

Do not invent dates or effort numbers. Present alternatives where
there is a real trade-off.
```

Compare the result with your own plan. Keep what exposes something you missed; discard the generic.

## 8. Practical Exercise

For SignalDesk (or your own project):

1. Define five milestones with outcomes and exit criteria.
2. Draw the dependency map for the major work areas.
3. Create a Now / Next / Later roadmap with confidence levels.
4. List the non-feature work and add it to the plan.
5. Identify the earliest risk-reducing work and place it first, with the reasoning.
6. Write the commitment vs. target statement for the pilot release and what you will tell the sponsor about the confidence.
7. Run the AI review prompt and update the plan.

## Verification

You are ready to continue when:

- Milestones are defined by verifiable outcomes.
- Risky and structural work is sequenced early.
- Dependencies are explicit.
- Non-feature work and contingency are included.
- The roadmap shows confidence levels.

## Key Takeaways

- Plan in detail only as far as you can see; use rolling-wave planning.
- Milestones are outcomes with exit criteria, not dates.
- Front-load risk and respect dependencies.
- AI can expose gaps and options, but only your data makes a plan realistic.

## What's Next?

With the roadmap defined, we break the work down to a level where it can be assigned, estimated, and tracked: the work breakdown structure.
