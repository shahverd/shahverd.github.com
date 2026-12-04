---
layout: lesson
title: "Requirements Traceability and Change Control"
description: "Link requirements to sources, design, tests, and decisions, and manage change with baselines and impact analysis."
course: ai-requirements-engineering
lesson: 9
permalink: /courses/ai-requirements-engineering/09-traceability-and-change-control/
---

# Requirements Traceability and Change Control

## Introduction

Requirements change. Markets move, stakeholders learn, and engineering discovers constraints. The goal is not to prevent change but to make it visible, assessed, and deliberate.

**Traceability** is what makes that possible. If you can trace a requirement back to its source and forward to its design, code, and tests, you can answer questions such as: *Why does this exist? What breaks if we change it? Is it tested? Is anything built that nobody asked for?*

## Learning Objectives

- Explain forward, backward, and bidirectional traceability.
- Build a requirements traceability matrix (RTM).
- Set baselines and define a change-control process.
- Perform impact analysis for a proposed change.
- Use AI to detect missing links and assess change impact, with human verification.

## 1. Types of Traceability

```text
Stakeholder need  <--->  Requirement  <--->  Design element
                              ^                    ^
                              |                    |
                         Acceptance criteria  <--->  Test case  <--->  Code / release
```

| Direction | Question answered |
|---|---|
| Backward (to source) | Why does this requirement exist? Who asked? |
| Forward (to design, code, tests) | Where is it implemented and verified? |
| Bidirectional | Both, enabling impact analysis and coverage checks |

Traceability finds two classes of problem:

- **Orphan requirements:** nothing in the system or tests relates to them (not implemented or not verified).
- **Gold plating:** design or code with no requirement behind it.

## 2. The Requirements Traceability Matrix

Start simple; a spreadsheet is enough.

| Req ID | Source | Priority | Acceptance criteria | Design ref | Test case(s) | Status |
|---|---|---|---|---|---|---|
| FR-IMP-001 | E-001, E-004 | Must | AC-IMP-01..03 | TBD (Architecture course) | TC-IMP-001..004 | Agreed |
| FR-IMP-002 | E-005 | Should | AC-IMP-04 | TBD | TC-IMP-005 | Draft |
| NFR-PRV-003 | E-002, CON-001 | Must | AC-PRV-02 | TBD | TC-PRV-003 | Agreed |

Design references will be filled in during the architecture course; keep the column now so the structure is ready.

Maintain traceability from the start. Reconstructing it at the end is painful and rarely accurate. Keep the number of link types small; every link type is a maintenance cost.

## 3. Coverage Checks

Use the matrix to check:

- Every **Must** requirement has at least one acceptance criterion and one test.
- Every requirement has a source (or is explicitly marked as derived, with its parent).
- Every test case traces to a requirement.
- No requirement is "Agreed" without criteria.

Report coverage as simple counts, for example "42 of 45 Must requirements have criteria; 3 missing". Counts show where to look; they do not show that the requirements are right.

## 4. Baselines and Versioning

A **baseline** is an agreed, versioned snapshot of the requirements that serves as the basis for further work. After baselining, changes go through change control.

- Version the SRS (for example 0.1 draft, 0.9 review, 1.0 baseline).
- Store requirements in a version-controlled repository or tool with history.
- Give every requirement a status: Draft, Reviewed, Agreed, Implemented, Verified, Deprecated.
- Never delete or reuse an ID; deprecate it with a reason.

## 5. Change Control

A lightweight process is better than none, and better than an elaborate one nobody follows.

1. **Request:** anyone may propose a change, with rationale and source.
2. **Impact analysis:** which requirements, designs, tests, schedule, and cost are affected?
3. **Decision:** an accountable owner approves, rejects, or defers.
4. **Update:** change the requirement, criteria, traceability, and version.
5. **Communicate:** inform affected stakeholders and teams.
6. **Record:** keep the request, analysis, decision, and date.

Change request record:

| Field | Example |
|---|---|
| CR ID | CR-007 |
| Requested by | Support lead |
| Description | Add Slack as an import source |
| Rationale | E-021: support captures feedback in Slack |
| Affected items | New FR-IMP-010; NFR-SEC-006; UC-03; tests |
| Effort / risk | Medium; depends on workspace admin approvals |
| Decision | Deferred to release 2 |
| Decided by / date | Product owner, 2026-12-18 |

In agile teams the backlog is the living requirements store, and change happens each iteration. The principles still apply: record why, assess impact, decide consciously.

## 6. Impact Analysis

When a change is proposed, follow the links:

- **Upstream:** does it still serve the original need and stakeholders?
- **Sideways:** which other requirements share the entity, rule, or quality attribute?
- **Downstream:** which designs, code, tests, documentation, and operations procedures are affected?
- **Non-functional:** does it affect performance, security, privacy, or accessibility?
- **Schedule and cost.**

Without traceability, impact analysis is guesswork.

## 7. Use AI for Traceability and Impact Analysis

AI can compare lists and suggest links, flag requirements with no criteria, and draft a first-pass impact analysis. Link suggestions are **candidates**; a person confirms each.

```text
Act as a requirements traceability analyst.

Inputs:
- Requirements with IDs: [paste]
- Acceptance criteria with IDs: [paste]
- Test case titles with IDs: [paste]

Tasks:
1. Suggest links between requirements and criteria/tests. For each
   suggestion, quote the text that justifies it.
2. List requirements with no criteria or no tests.
3. List criteria or tests that match no requirement.
4. Do not create links when the evidence is unclear; list them as
   "uncertain".
```

For change impact:

```text
Change request: [paste]
Current requirements and traceability matrix: [paste]

Identify requirements, criteria, tests, and constraints likely
affected. Cite IDs. Separate "directly affected" from "possibly
affected". List questions the change owner must answer.
```

A missed dependency in an AI impact analysis can produce a false sense of safety. Treat the result as a checklist to extend, not as the complete answer.

## 8. Practical Exercise

For SignalDesk:

1. Build an RTM covering all requirements, with sources, priority, criteria, and tests (tests may be planned titles at this stage).
2. Run the coverage checks and list every gap. Fix or record each.
3. Define your baseline policy: versions, statuses, who approves.
4. Create a change request template and process, and apply it to one realistic change, such as adding a new import source or changing the data retention period. Complete the impact analysis using the RTM, then compare with an AI-assisted one. Note what each missed.

## Verification

You are ready to continue when:

- Every Must requirement traces back to a source and forward to criteria and test titles.
- Orphan requirements and unlinked tests are identified.
- A baseline, versioning, and ID policy are written.
- A change process exists with an applied example and recorded decision.
- AI-suggested links were confirmed by a person.

## Key Takeaways

- Traceability answers why, where, and whether verified.
- Start the matrix early; keep link types few.
- Baselines make change visible; change control makes it deliberate.
- AI suggests links and impacts, but humans confirm them.

## What's Next?

With a traced, reviewed requirement set, we are ready to assemble the formal specification. Next, we structure the SRS.
