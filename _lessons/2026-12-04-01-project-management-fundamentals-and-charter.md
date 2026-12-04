---
layout: lesson
title: "Project Management Fundamentals and the Project Charter"
description: "Understand what a software project is, what project management controls, and create a charter that aligns objectives, scope, constraints, and governance."
course: ai-project-management
lesson: 1
permalink: /courses/ai-project-management/01-project-management-fundamentals-and-charter/
---

# Project Management Fundamentals and the Project Charter

## Introduction

You now have a specification and an architecture. What you do not yet have is an agreement about **how, when, by whom, and at what cost** they will become working software. Without that agreement, a team can be busy for months and still miss what the sponsor expected.

Project management provides the agreement and the machinery to keep it honest as reality changes. The first artifact is a short **project charter**.

## Learning Objectives

- Define a project and distinguish it from ongoing product work.
- Explain the project constraints and how they trade off.
- Describe the role of a project manager in a modern software team.
- Write a project charter with objectives, scope, success criteria, constraints, and governance.
- Use AI to challenge a charter without letting it invent commitments.

## 1. Projects, Products, and Operations

A **project** is a temporary effort with a defined goal, a start, and an end. A **product** lives on, evolving through many projects and releases. **Operations** keep the running system healthy.

SignalDesk's pilot release is a project inside a longer-lived product. It is useful to treat it as a project because it has a target outcome, a deadline pressure, and a bounded budget. After the pilot, the same team will likely continue in a product mode with continuous delivery. Agile teams blur the line, but the questions remain: what are we delivering, by when, with what, and how will we know?

## 2. The Constraints

Every project is shaped by interdependent constraints:

```text
              Scope
               / \
              /   \
             /     \
        Time ------- Cost / Resources
              Quality
```

Changing one affects the others. Adding scope without adding time or people lowers quality or breaks the date. A common mistake is to fix scope, time, and cost simultaneously and let quality absorb the pressure, usually invisibly.

In software, **quality** and **risk** are best treated as explicit dimensions, not as leftovers. Ask the sponsor which of scope, date, and budget is most flexible; the answer guides every later trade-off. For many agile projects, the date and budget are fixed and scope flexes in priority order.

## 3. What a Project Manager Does

Titles vary: project manager, delivery lead, engineering manager, product owner, Scrum master. The responsibilities exist regardless:

- **Clarify** objectives, scope, and success criteria.
- **Plan** the work at an appropriate level of detail.
- **Coordinate** people, dependencies, and decisions.
- **Forecast** honestly and update the forecast as evidence arrives.
- **Manage risk** and escalate issues early.
- **Communicate** with stakeholders.
- **Protect** the team from thrash and unmanaged change.

In small teams these hats are shared. What matters is that each responsibility has an owner.

## 4. The Project Charter

The charter is a short document (one to two pages) that the sponsor and the team agree on before detailed planning. It answers the questions everything else depends on.

| Section | Content | SignalDesk (illustrative) |
|---|---|---|
| Purpose and objectives | Why the project exists; outcomes sought | Deliver an MVP to 5-10 pilot customers to validate the evidence-to-decision workflow |
| Success criteria | How we will know it worked, measurable | At least 5 pilot workspaces import real feedback and produce a decision summary within 8 weeks of release |
| Scope: in | Major deliverables | Import (CSV, email), themes, evidence linking, summaries, workspace administration |
| Scope: out | Explicit exclusions | Live helpdesk sync, customer portal, automated prioritization |
| Deliverables | What will be handed over | Running pilot system, documentation, operations runbook |
| Milestones | Key dates | Architectural skeleton at week 4; internal alpha at week 10; pilot release at week 16 |
| Constraints | Fixed limits | Four engineers; EU data residency; budget ceiling |
| Assumptions | Believed, unconfirmed | Pilot customers available; spike confirms search performance |
| Key risks | Top risks at the start | Search latency; import reliability; pilot recruitment |
| Stakeholders | Who and their role | Sponsor, product owner, pilot customers, operations |
| Governance | Decision rights and escalation | Product owner decides scope priority; sponsor decides date or budget changes |
| Approval | Who signs | Sponsor, product owner, tech lead |

Take scope, requirements, and architecture from the previous courses by reference rather than copying. Use the SRS requirement IDs and ADRs.

## 5. Good Objectives and Success Criteria

Objectives describe outcomes, not activities. "Build the import module" is an activity. "Pilot customers can bring their feedback into the system without manual rework" is an outcome.

Make success criteria specific and measurable, and distinguish:

- **Delivery success:** on time, on budget, to scope.
- **Product success:** adoption, value realized.
- **Learning success:** the questions the pilot must answer.

A project can deliver successfully and fail the product goal. The charter should say which matters most.

## 6. Governance and Decision Rights

Decide upfront:

- **Who decides** scope priority, date changes, budget, and technical direction.
- **How** decisions are made and recorded.
- **When and how** issues are escalated, and thresholds that trigger escalation (for example, a forecast slip of more than two weeks).
- **How** change requests are handled (see the SRS change process).

Ambiguous decision rights produce slow or repeated decisions. A one-paragraph RACI (Responsible, Accountable, Consulted, Informed) for the top ten decisions is often enough.

## 7. Using AI With the Charter

AI is useful for spotting inconsistencies and missing items in a charter. It is not a source of objectives, dates, or budgets.

```text
Act as an experienced delivery lead reviewing a project charter.

Inputs:
- Draft charter: [paste]
- SRS summary and priorities: [paste]
- Architecture risks and open questions: [paste]

Tasks:
1. List ambiguities and unmeasurable success criteria.
2. Identify inconsistencies between scope, timeline, and team
   capacity.
3. Identify missing constraints, assumptions, or stakeholders.
4. Identify decisions with no clear owner.
5. List questions the sponsor must answer before we plan in detail.

Do not invent dates, budgets, or commitments. Mark any assumption
you make.
```

Bring the resulting questions to the sponsor. Record answers and update the charter yourself.

## 8. Practical Exercise

Write a two-page project charter for SignalDesk (or your own project):

1. State objectives, success criteria (delivery, product, and learning), scope in and out, milestones, constraints, and assumptions.
2. Rank scope, date, and budget by flexibility, and obtain the sponsor's confirmation (or mark it as pending).
3. List the ten most important decisions and a RACI for each.
4. Define escalation thresholds.
5. Run the AI review, verify each point, and update the charter.

Add a project workspace: a folder with the charter, an assumptions log, a decision log, and a place for later plan documents.

## Verification

You are ready to continue when:

- Objectives are outcomes, and success criteria are measurable.
- Scope has explicit exclusions.
- The flexible constraint is identified and agreed or flagged as open.
- Decision rights and escalation thresholds are documented.
- Assumptions are logged with owners.

## Key Takeaways

- A charter aligns the sponsor and team before detailed planning begins.
- Scope, time, cost, and quality trade off; decide which flexes.
- Objectives are outcomes with measurable criteria.
- AI can critique a charter, but people set objectives and commitments.

## What's Next?

With the charter agreed, we plan the work. Next, we turn objectives into a milestone roadmap and a planning approach that balances commitment with uncertainty.
