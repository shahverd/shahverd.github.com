---
layout: lesson
title: "Work Breakdown Structure (WBS)"
description: "Decompose the project into deliverable-oriented work packages that cover the full scope and can be estimated, assigned, and tracked."
course: ai-project-management
lesson: 3
permalink: /courses/ai-project-management/03-work-breakdown-structure/
---

# Work Breakdown Structure (WBS)

## Introduction

A project is too big to estimate, assign, or track as one thing. A **work breakdown structure (WBS)** decomposes the total scope into smaller, manageable pieces, hierarchically, until each piece can be understood, estimated, and owned.

The WBS is about **what** must be delivered, not **when** or **in what order**. Its core virtue is completeness: work that is not in the WBS is not in the plan, and will surface later as a surprise.

## Learning Objectives

- Explain the purpose and principles of a WBS, including the 100% rule.
- Build a deliverable-oriented WBS for a software project.
- Define work packages with clear completion criteria.
- Connect the WBS to the backlog, requirements, and architecture.
- Use AI to draft and check a WBS for gaps and overlaps.

## 1. Principles

| Principle | Meaning |
|---|---|
| 100% rule | The WBS includes all the work needed to deliver the scope, and nothing outside it. Children sum to their parent |
| Deliverable-oriented | Elements are things produced (nouns), not activities (verbs), at the upper levels |
| Mutually exclusive | No overlap between elements; every piece of work has one home |
| Right-sized | Lowest-level work packages are small enough to estimate and assign, not so small that tracking overwhelms the work |
| Outcome-defined | Each work package has a definition of done |

A WBS is not a schedule and not a task list. It is the structure from which schedules and task lists are derived.

## 2. Choosing the Decomposition

You can decompose along different axes. Pick the one that best supports ownership and tracking.

| Axis | Example top level | Good when |
|---|---|---|
| By deliverable / product component | Import, Themes, Summaries, Admin | Components map to modules or owners |
| By phase | Design, Build, Test, Release | Sequential, plan-driven work |
| By capability or user-facing feature | Epics from the SRS | Product-driven agile teams |
| By work type | Features, infrastructure, quality, operations | Mixed teams with distinct skill areas |

For agile software projects, a hybrid works well: **top level by deliverable or capability; below that, include explicit branches for cross-cutting and non-feature work**.

## 3. A SignalDesk WBS (Excerpt)

```text
1 SignalDesk Pilot Release
  1.1 Project management
      1.1.1 Planning and governance
      1.1.2 Risk and stakeholder management
      1.1.3 Reporting
  1.2 Platform foundation
      1.2.1 Repository, CI/CD, environments
      1.2.2 Tenant model and workspace access (ADR-0004)
      1.2.3 Observability baseline (logs, metrics, alerts)
      1.2.4 Infrastructure as code, EU hosting setup
  1.3 Ingestion
      1.3.1 CSV upload and validation (FR-IMP-001..)
      1.3.2 Import worker and job lifecycle
      1.3.3 Duplicate detection (FR-IMP-002)
      1.3.4 Forwarded email ingestion
  1.4 Feedback, themes, and evidence
      1.4.1 Feedback item management
      1.4.2 Theme assignment and suggestions
      1.4.3 Evidence linking
  1.5 Search
      1.5.1 Search spike (50k items)
      1.5.2 Search implementation and indexing
  1.6 Summaries
      1.6.1 Summary generation from theme and evidence
      1.6.2 Export
  1.7 Security and privacy
      1.7.1 Authorization and isolation tests
      1.7.2 Deletion and retention job
      1.7.3 Audit trail
  1.8 Quality assurance
      1.8.1 Test strategy and automation
      1.8.2 Performance and recovery tests
  1.9 Documentation and operations
      1.9.1 User documentation
      1.9.2 Runbook and on-call setup
  1.10 Pilot onboarding
      1.10.1 Pilot customer selection and onboarding
      1.10.2 Feedback collection and pilot review
```

Note how the structure includes platform, security, quality, operations, and onboarding work, not only features. The IDs let you reference requirements and ADRs for traceability.

## 4. Work Packages

The lowest level of the WBS is the **work package**. For each, record:

| Field | Example (1.3.2 Import worker and job lifecycle) |
|---|---|
| Description | Background worker that processes queued import jobs with status tracking |
| Source requirements | FR-IMP-001, FR-IMP-003, NFR-REL-002 |
| Architecture reference | Runtime view: CSV import; ADR-0003 |
| Deliverables | Worker process, job status API, retry and idempotency logic |
| Definition of done | Acceptance criteria AC-IMP-01..05 pass; failure handling tested; metrics and alerts exist |
| Dependencies | 1.2.1, 1.2.2 |
| Owner | Named engineer |
| Estimate | To be added in the estimation lesson |

The definition of done must be verifiable. "Import mostly works" is not a definition of done.

## 5. Right-Sizing

A rough guide: a work package should be small enough to be completed and verified within one to two sprints and by one person or a pair. If a package is much larger, decompose it. If you have hundreds of tiny packages, you have probably planned tasks, not deliverables, and tracking will consume effort without adding insight.

Decompose **just in time** for work further out. Detail near-term packages thoroughly; leave far-term ones at a higher level and refine as you approach them.

## 6. Linking the WBS to Agile Artifacts

In an agile project, the WBS does not compete with the product backlog; it organizes it.

- WBS elements map to **epics** or groups of backlog items.
- Backlog items carry the WBS ID as a tag, so work can be rolled up for reporting.
- Non-feature packages (platform, security, documentation) become backlog items too, not hidden work.
- The WBS provides the completeness check; the backlog provides the order and the day-to-day flow.

This avoids having two disconnected plans.

## 7. Common Mistakes

| Mistake | Consequence | Fix |
|---|---|---|
| Missing non-feature work | Late surprises | Review against a checklist of cross-cutting work |
| Activity-based top level ("Coding", "Testing") | Cannot tell what is delivered | Decompose by deliverable first |
| Overlap between elements | Double counting or gaps in ownership | Check mutual exclusivity |
| Too much detail too early | Wasted effort, rapid obsolescence | Decompose progressively |
| WBS treated as a schedule | Confusion of structure and sequence | Keep sequencing in the roadmap and backlog |
| No definition of done | Work is "90% complete" forever | Define verifiable completion |

## 8. Use AI to Draft and Audit the WBS

AI is good at producing a first structure and at completeness checks against typical software project work. You must provide the scope and architecture and then check for fit.

```text
Act as a delivery lead building a work breakdown structure.

Inputs:
- Scope from the charter, SRS requirement areas (with IDs), and
  the architecture building blocks and ADR list.
[Paste.]

Tasks:
1. Propose a WBS to level 3, organized by deliverable, with a
   numbering scheme.
2. Include cross-cutting and non-feature work (infrastructure,
   security, quality, documentation, operations, onboarding).
3. For each level-3 element, give a one-line description and the
   requirement IDs or ADRs it relates to.
4. Identify requirements that map to no WBS element, and WBS
   elements that map to no requirement.
5. Identify overlaps and unclear boundaries.

Do not estimate effort. Do not add scope not in the inputs;
list suggested additions separately as questions.
```

Then verify the 100% rule yourself, by checking every Must requirement against the WBS. AI will often produce a tidy structure that quietly omits something specific to your project, such as the deletion job or EU hosting setup.

## 9. Practical Exercise

For SignalDesk (or your own project):

1. Build a WBS to at least three levels with a numbering scheme, organized by deliverable.
2. Include branches for platform, security, quality, documentation, operations, and onboarding.
3. Write work package descriptions for at least ten packages, each with source requirements, definition of done, dependencies, and an owner (or a role).
4. Create a coverage table mapping every Must requirement to one or more WBS elements.
5. Run the AI audit, verify the findings, and fix gaps and overlaps.
6. Tag your backlog (or draft backlog) with WBS IDs.

## Verification

You are ready to continue when:

- Every Must requirement maps to at least one WBS element.
- The WBS contains non-feature work and no overlapping elements.
- Work packages have a verifiable definition of done.
- Work packages are small enough to complete within one or two sprints, or are marked for later decomposition.
- WBS IDs link to backlog items.

## Key Takeaways

- The WBS defines all the work; if it is not in the WBS, it is not in the plan.
- Decompose by deliverable, include non-feature work, and keep elements mutually exclusive.
- Define done for each work package; decompose progressively.
- AI drafts structure and spots gaps, but only you can confirm completeness for your project.

## What's Next?

Now that we know what the work is, we need an approach for organizing and delivering it. Next, we look at Agile and Scrum: how to choose a delivery approach and tailor it to the team.
