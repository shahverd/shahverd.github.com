---
layout: lesson
title: "Capstone: Produce the Project Management Plan"
description: "Assemble, review, and baseline the SignalDesk Project Management Plan and prepare for execution."
course: ai-project-management
lesson: 11
permalink: /courses/ai-project-management/11-project-management-plan-capstone/
---

# Capstone: Produce the Project Management Plan

## Introduction

You now have a charter, a roadmap, a work breakdown structure, a delivery approach, a backlog and first sprint plan, estimates and forecasts, a resource and schedule analysis, a risk register, a tracking approach, and a communication plan.

The capstone assembles them into a single **Project Management Plan (PMP)**: a concise, coherent, and living document that the team, sponsor, and stakeholders can use to start and steer the project.

A good plan is **short enough to be read, specific enough to act on, and honest about uncertainty**. It is not a contract that freezes the future; it is a baseline from which changes are made consciously.

## Learning Objectives

- Assemble project artifacts into a coherent plan.
- Check the plan's internal consistency and alignment with requirements and architecture.
- Run a structured review and resolve findings.
- Define baseline, change, and re-planning mechanisms.
- Prepare to execute: the first sprint, the first reports, and the first decisions.

## 1. Plan Structure

```text
project-management-plan/
|
+-- 00-readme-and-navigation.md
+-- 01-charter.md                  (objectives, scope, success criteria, governance)
+-- 02-roadmap-and-milestones.md   (horizons, milestones, confidence)
+-- 03-wbs.md                      (work breakdown and work packages)
+-- 04-delivery-approach.md        (Scrum/Kanban tailoring, DoR, DoD, working agreements)
+-- 05-backlog-and-sprint-plan.md  (backlog overview, Sprint 1-2 plans)
+-- 06-estimates-and-forecast.md   (method, ranges, assumptions, forecast)
+-- 07-resources-and-schedule.md   (capacity, dependencies, critical path)
+-- 08-risk-management.md          (approach, register, cadence)
+-- 09-tracking-and-reporting.md   (metrics, thresholds, report template)
+-- 10-stakeholders-and-communication.md
+-- 11-change-and-escalation.md    (change control, decision rights, escalation)
+-- 12-assumptions-and-open-issues.md
+-- appendices/
    +-- a-raid-log.md              (risks, assumptions, issues, dependencies)
    +-- b-decision-log.md
    +-- c-traceability.md          (requirements -> WBS -> backlog)
    +-- d-glossary.md
```

Link to the authoritative source (the SRS, architecture, backlog tool) rather than copying content. Duplicated content drifts.

## 2. Consistency Checks

Review the plan as a system. Many problems appear only when documents are compared.

| Check | Question |
|---|---|
| Scope alignment | Does the WBS cover every Must requirement, and nothing outside the charter? |
| Architecture alignment | Do the first milestone and sprint plan implement the architecture's walking skeleton and spikes? |
| Capacity vs. scope | Does the forecast, using realistic capacity, fit the target with the stated confidence? |
| Schedule vs. critical path | Are critical-path items staffed and sequenced early? |
| Risks in the plan | Is every high risk mitigated by scheduled backlog work, with an owner and trigger? |
| Assumptions | Are the key assumptions listed, with owners and dates to confirm? |
| Quality | Is quality work (testing, performance, recovery, security) planned and in the Definition of Done? |
| Communication | Does every stakeholder in the register have a channel and cadence? |
| Decision rights | Is it clear who decides scope, date, and budget changes? |
| Honesty | Does the plan distinguish target, estimate, and commitment, and show confidence? |

Record each check as pass, fail, or accepted exception, with notes.

## 3. The Baseline

A **baseline** is the agreed version of the plan against which progress and change are measured. For an agile project, baseline the **goal, scope priorities, milestones, and constraints**, not every task.

Define:

- **What is baselined:** charter, milestones, Must scope, key constraints.
- **What is allowed to change freely:** the content and order of the backlog within the Must/Should/Could priorities, the sprint plans.
- **What requires a decision:** changes to the Must scope, the pilot date, the budget, or the team's size.
- **Re-planning cadence:** for example, a roadmap and forecast review at every sprint review, and a formal replan at each milestone.
- **Versioning:** how plan versions are stored and numbered.

Approval: record sponsor, product owner, and tech lead agreement with date and version.

## 4. Independent Review With AI

Use a fresh conversation with the plan sections. The review should come from a perspective that did not write the plan.

```text
Act as an independent project reviewer who did not write this plan.

I will provide the Project Management Plan sections, the SRS
priorities, and the architecture risks and first-slice recommendation.

Review for:
1. Scope in the SRS Must list that is not covered by the WBS or the
   backlog, and plan items with no requirement or goal behind them.
2. Inconsistencies between the charter, roadmap, forecast, and
   capacity (for example dates that the capacity cannot support).
3. High risks without scheduled mitigation, owners, or triggers.
4. Estimates presented as commitments, or single-number forecasts
   without confidence.
5. Missing work: security, privacy, deletion, testing, performance,
   recovery, operations, documentation, pilot onboarding.
6. Single points of failure in people, skills, or external
   dependencies.
7. Stakeholders without a communication channel, or decisions
   without an owner.
8. Metrics that could be gamed or that target individuals.
9. Assumptions treated as facts.

For each issue, cite the section, explain the concern, rate severity,
and say whether it is a definite defect or a possible issue.
Do not rewrite the plan. Do not invent facts.
```

Triage the result as before: fix confirmed defects yourself in the source documents; turn open questions into logged items with owners; record false positives briefly.

Also ask a human outside the project (a sponsor, a peer lead) to read the plan and explain it back. Where they hesitate, the plan is unclear.

## 5. Pre-Mortem on the Plan

Run a final pre-mortem on the whole plan: "It is the pilot date and we have failed. What happened?" Compare the answers with the register. Anything new should be added. This is the cheapest way to catch what the review did not.

## 6. Prepare to Execute

Before declaring the plan ready, make sure the first steps are concrete.

- **Sprint 1** goal, items, and capacity are agreed; the environment and access are available.
- **Spikes** with questions, time-boxes, and success criteria are scheduled early.
- **Pilot recruitment** has started, since external dependencies have long lead times.
- **Reporting** has an owner and a date for the first report.
- **Risk review** and **retrospective** are on the calendar.
- **Decisions needed** in the first month are listed with owners.
- **Kickoff:** a short session to share goals, the plan, working agreements, and the Definition of Done with the whole team and key stakeholders.

## 7. Handoff to the Next Courses

The Project Management Plan feeds the next phase of the series:

- **Development:** the backlog, sprint plan, working agreements, and Definition of Done.
- **Quality engineering:** the quality scope, acceptance criteria, and test milestones.
- **Delivery and operations:** release milestones, environment and pipeline work packages, operational readiness criteria.
- **Security:** security and privacy work packages and risks.

State clearly which items other courses will elaborate (for example the test strategy and the deployment pipeline) so that no work is orphaned.

## 8. Capstone Acceptance Criteria

Your Project Management Plan is complete when:

- The charter has measurable success criteria, scope in and out, constraints, and governance.
- The roadmap shows milestones with exit criteria and confidence levels.
- The WBS covers all Must requirements and includes non-feature work.
- The delivery approach, Definitions of Ready and Done, and working agreements are documented with rationale.
- The backlog is ordered, the top is ready, and Sprint 1 has a goal and a capacity-based plan.
- Estimates are ranges with assumptions, and the forecast states confidence, target, and commitment separately.
- The resource plan reflects real capacity; the critical path, external dependencies, and bus-factor risks are identified.
- The risk register has owners, triggers, and scheduled mitigation.
- The tracking plan has outcome-oriented metrics, thresholds, and a report template.
- The communication plan covers every stakeholder; bad-news and change procedures are defined.
- Consistency checks and an independent review have been done and findings resolved or logged.
- The baseline and re-planning rules are approved, or approval is recorded as pending with the approvers named.

## 9. Final Reflection

1. Which assumption in your plan is most likely to be wrong, and how will you learn that early?
2. Where did the forecast surprise you when you used realistic capacity?
3. Which risk changed the sequence of your plan the most?
4. Where did AI help you notice something you had missed, and where did it give generic or wrong output?
5. Which part of the plan depends most on people outside your control?
6. What would cause you to re-plan, escalate, or stop?

## Key Takeaways

- A good plan is concise, consistent, honest about uncertainty, and easy to update.
- Check the plan across documents; inconsistencies hide between them.
- Baseline the goal, scope priorities, milestones, and constraints; let detail flex.
- AI helps with drafting and independent review, but commitments and decisions remain with accountable people.

## What's Next?

The Project Management course is complete. The next course in the series is **AI-Assisted Software Development**, where the team begins implementing the backlog: working with AI coding assistants, prompting for development, refactoring, code review, version control, and human-in-the-loop practices.
