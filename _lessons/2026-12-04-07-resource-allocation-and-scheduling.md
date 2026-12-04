---
layout: lesson
title: "Resource Allocation, Capacity, and Scheduling"
description: "Allocate people and other resources realistically, manage skills and dependencies, and analyze the critical path to build a credible schedule."
course: ai-project-management
lesson: 7
permalink: /courses/ai-project-management/07-resource-allocation-and-scheduling/
---

# Resource Allocation, Capacity, and Scheduling

## Introduction

Estimates describe the size of work. They do not tell you when it will finish, because that depends on **who is available, with which skills, and what must happen first**. Two common planning failures come from ignoring these: assuming everyone is 100% available and interchangeable, and ignoring dependencies until work is blocked.

This lesson covers capacity planning, skill allocation, dependency and critical path analysis, and how to build a schedule that is a decision tool rather than a fiction.

## Learning Objectives

- Compute realistic team capacity and plan allocation.
- Identify skills, single points of dependency, and bus-factor risks.
- Build a dependency network and find the critical path.
- Apply schedule compression and levelling techniques, and understand their costs.
- Understand why adding people to a late project often does not help.
- Use AI to analyze dependency and capacity scenarios, with human validation.

## 1. Capacity Is Not Headcount

A person's availability for project work is reduced by:

- Holidays, leave, and public holidays in the country.
- Operations, support, and on-call duties.
- Meetings, refinement, and coordination.
- Learning and onboarding.
- Context switching across multiple projects.
- Unplanned work.

A rough planning guide: a full-time engineer on a single project provides about 60-70% of their calendar time as productive project capacity; less if they are shared across projects. Replace this rule of thumb with your own measured data as soon as possible.

Context switching is costly: a person working on three projects does not deliver one-third of a person to each, but typically less.

## 2. Resource Plan

Create a table covering the project period:

| Person / role | Allocation | Skills | Constraints |
|---|---|---|---|
| Engineer A (tech lead) | 80% | Architecture, backend, data | Also Scrum master (about 10%) |
| Engineer B | 100% | Backend, queues, import | |
| Engineer C | 100% | Frontend, UX implementation | Leave in weeks 7-8 |
| Engineer D | 60% | Operations, infrastructure, security | 40% operations duties |
| Product owner | 40% | Domain, priorities | Pilot customer meetings |
| Designer (as needed) | 10% | UX | External |

Also plan non-human resources: environments, tools, licenses, test data, hosting budget, and third-party services, and their lead times (for example provisioning an EU hosting account or obtaining legal review of a privacy policy).

## 3. Skills, Bottlenecks, and the Bus Factor

Look at the plan through skills, not only through people.

- **Skill bottlenecks:** if only one person can do infrastructure or security work, everything needing it queues behind them.
- **Bus factor:** how many people could leave before a critical area has no one who understands it? A bus factor of one is a risk.
- **Mitigations:** pairing, rotation, documentation, and deliberate cross-training. These cost speed now to buy resilience.

In small teams, resist designating a "specialist for X" who does all of X. Use specialists to lead and teach.

## 4. Dependencies

Types of dependencies:

| Type | Meaning | Example |
|---|---|---|
| Finish-to-start | B cannot start until A finishes | Tenant model before import |
| Start-to-start | B can start once A has started | Search indexing starts once items are stored |
| Finish-to-finish | B cannot finish until A finishes | Documentation done when the feature is done |
| External | Depends on someone outside the team | Pilot customer data, legal approval, a vendor |

External dependencies are the most dangerous because you do not control them. Record each with an owner, the date needed, and a fallback. Chase them early.

## 5. Critical Path

The **critical path** is the longest chain of dependent work from start to end. It determines the minimum project duration: any delay on it delays the project. Work not on it has **float** (slack).

Illustrative network (durations in weeks):

```text
Platform foundation (2) -> Tenant model (2) -> Import worker (3) -> Summaries (3) -> Hardening (3)
                        \-> Search spike (1) -> Search impl (3) --/
Critical path: Platform -> Tenant -> Import -> Summaries -> Hardening = 13 weeks
Search path = 2 + 1 + 3 = 6 weeks, but Summaries can only start in week 7 (2 + 2 + 3): float of 1 week
```

Uses of the critical path:

- Focus management attention and your best people on it.
- Know which tasks can slip without affecting the date, and which cannot.
- Evaluate options: shortening a non-critical task gains nothing.
- Reveal long-lead items to start early.

In agile projects the network is coarser (epics or milestones), and updates as the backlog changes, but the reasoning stays useful.

## 6. Shortening a Schedule: Options and Costs

When the forecast exceeds the target, you have options. Each has a cost.

| Option | How it helps | Cost / risk |
|---|---|---|
| Reduce scope | Less work | The most reliable lever; needs stakeholder agreement |
| Reorder for earlier value or risk reduction | Better use of time | Requires change of plan |
| Parallelize | Work on independent items simultaneously | Integration risk; needs capacity |
| Add people | More capacity | Onboarding and coordination overhead; benefits only parallelizable work |
| Overtime | Short-term capacity | Burnout, errors, and attrition; not sustainable |
| Cut quality | Faster now | Rework, defects, and risk later; usually the worst option |
| Remove blockers | Unblocks critical work | Requires attention and authority |

**Brooks' law** observes that adding people to a late software project tends to make it later, because of the time needed to bring them up to speed and the added communication paths. This is not absolute (adding capacity early to a parallelizable work area can help), but it is a strong warning for late additions to critical-path work.

## 7. Levelling and Overallocation

Check that no person is allocated more than their capacity across tasks and time. Overallocation shows up as the schedule slipping at the people who are the bottleneck. When two tasks need the same scarce person at the same time, you must sequence them or find another resource.

Resist the temptation to fill every available hour. A fully loaded team has no room to react to the unexpected, and queues grow rapidly at high utilization.

## 8. Schedule as a Communication Tool

Present the schedule at the right level of detail for each audience:

- **Sponsor:** milestones, confidence, key dependencies, decisions needed.
- **Team:** near-term backlog, sprint plan, current dependencies.
- **Pilot customers or partners:** dates they must act on.

Show dates with ranges or confidence. When the forecast changes, tell stakeholders promptly, with reasons and options.

## 9. Using AI

AI is useful for dependency analysis, "what if" scenarios, and checking a schedule's logic. It does not know about holidays, hidden dependencies, or skill levels unless you tell it.

```text
Act as a project scheduling analyst.

Inputs:
- Work packages with estimate ranges and dependencies: [paste]
- Team members with allocation, skills, and known absences: [paste]
- Target milestone dates: [paste]

Tasks:
1. Compute the critical path using the most likely estimates, showing
   the path and durations. Then show how it changes using pessimistic
   estimates.
2. Identify work with float, and the amount of float.
3. Identify overallocated people or skill bottlenecks by week.
4. Identify external dependencies and when they must be resolved.
5. Evaluate three schedule-compression options for missing the
   target, with costs and risks.

Show your calculations. Do not invent data. State all assumptions.
```

Check the arithmetic and the logic by hand for the critical path; AI can mis-sequence dependencies or miss absences. Then discuss the scenarios with the team.

## 10. Practical Exercise

For SignalDesk (or your own project):

1. Build the resource plan with realistic allocation and absences.
2. Compute the sprint capacity for the next six sprints.
3. Draw the dependency network for the major work areas and identify the critical path with most-likely and pessimistic durations.
4. List external dependencies with owners, needed-by dates, and fallbacks.
5. Identify skill bottlenecks and bus-factor risks, and write mitigations.
6. Compare the forecast with the target and prepare three options for the sponsor if it does not fit.
7. Run the AI analysis, verify the critical path by hand, and reconcile differences.

## Verification

You are ready to continue when:

- Capacity reflects real availability, not headcount.
- Skill bottlenecks and bus-factor risks are identified.
- The critical path and float are known.
- External dependencies are owned and have fallbacks.
- Schedule options include costs and risks.

## Key Takeaways

- Capacity is lower than headcount; plan with real availability.
- The critical path determines duration; float shows where you have slack.
- Schedule compression always costs something; scope is the most honest lever.
- AI can analyze scenarios, but only you know the real constraints.

## What's Next?

A schedule built on assumptions needs a way to deal with what might go wrong. Next, we manage risk: identification, assessment, response, and monitoring.
