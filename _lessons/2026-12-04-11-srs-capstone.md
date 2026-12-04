---
layout: lesson
title: "Capstone: Produce the Software Requirements Specification"
description: "Review, correct, and baseline the SignalDesk SRS using a structured quality gate, and prepare it as input to architecture."
course: ai-requirements-engineering
lesson: 11
permalink: /courses/ai-requirements-engineering/11-srs-capstone/
---

# Capstone: Produce the Software Requirements Specification

## Introduction

Over ten lessons you built the parts of a specification: stakeholders, scope, elicited needs, functional and non-functional requirements, stories and use cases, acceptance criteria, logs of ambiguities and conflicts, and a traceability matrix.

In this capstone, you bring them together as a reviewed, baselined **Software Requirements Specification** that the architecture team can use. The emphasis is on quality gates and honesty: a good SRS makes its open questions visible.

## Learning Objectives

- Run a complete quality gate on an SRS.
- Resolve review findings with recorded decisions.
- Demonstrate end-to-end traceability for a sample of requirements.
- Baseline the SRS and prepare it for handoff to architecture.
- Reflect on where AI helped and where it misled.

## 1. Final Package Structure

```text
srs/
|
+-- 00-readme-and-conventions.md
+-- 01-introduction-and-scope.md
+-- 02-overall-description.md
+-- 03-functional-requirements.md
+-- 04-non-functional-requirements.md
+-- 05-interfaces-and-data.md
+-- 06-use-cases-and-stories.md
+-- 07-acceptance-criteria.md
+-- 08-open-issues-risks-decisions.md
+-- appendices/
    +-- a-traceability-matrix.md
    +-- b-glossary.md
    +-- c-stakeholder-register.md
    +-- d-elicitation-log.md
    +-- e-ambiguity-and-conflict-log.md
    +-- f-change-history.md
```

Store raw interview notes and any personal data separately and securely. The SRS should contain only what its audience needs.

## 2. The Quality Gate

Work through each check and record pass, fail, or accepted exception.

**Per-requirement checks (sample at least 20%)**

- Atomic, unambiguous, and verifiable.
- Has ID, rationale, source, priority, and status.
- Solution-neutral unless a constraint is recorded.
- Has acceptance criteria if Must or Should.

**Set-level checks**

- Glossary covers all terms used.
- CRUD and role matrix has no unexplained gaps.
- No unresolved conflicts among Must requirements.
- NFRs have measures, targets, and context; placeholders are labeled.
- Security, privacy, accessibility, and operations are all addressed.

**Traceability checks**

- Every Must traces to a source and has at least one criterion and planned test.
- No orphan test or criterion.
- Derived requirements reference their parent.

**Document checks**

- Structure complete or omissions justified.
- Open issues have owners and dates.
- Version, baseline, and approval information are present.

## 3. Independent AI Review

Use a fresh conversation, with no memory of how the document was written, so that the review is independent.

```text
Act as an independent requirements reviewer who did not write this
SRS.

I will provide the SRS sections and the traceability matrix.

Audit for:
1. Ambiguous or unverifiable requirements (quote the ID and wording).
2. Contradictions between requirements, or between requirements and
   scope.
3. Gaps: roles/permissions, lifecycle, error handling, interfaces,
   data retention, non-functional categories.
4. Must requirements without a source, criteria, or planned test.
5. Placeholder targets presented as final.
6. Assumptions treated as facts.
7. Requirements that appear to specify a design rather than a need.
8. Risks that are missing from the open issues.

For each finding: cite the section or ID, explain the concern, give a
severity (high/medium/low), and state whether it is a definite defect
or a possible issue needing confirmation.
Do not invent requirements or facts. Do not rewrite the document yet.
```

Triage the results:

| Outcome | Action |
|---|---|
| Confirmed defect | Fix and record in the change history |
| Needs stakeholder decision | Add to open issues with an owner |
| False positive | Record briefly why it is not a defect |

Do not accept a rewritten document from AI wholesale. Make corrections yourself in the source files, so the version history reflects human accountability.

## 4. Traceability Walkthrough

Choose three Must requirements, one functional, one non-functional, and one involving privacy. For each, demonstrate the chain:

```text
Source (E-ID) -> Requirement -> Acceptance criteria -> Planned test -> (Design: TBD)
```

If a link cannot be shown, fix the gap. Then perform one change simulation: choose a plausible change request, and use the matrix to list every artifact affected. Record how long it took and what was hard to find.

## 5. Stakeholder Review and Approval

Prepare the review package: sponsor summary, the list of open decisions, and the sections relevant to each reviewer. Run at least one walkthrough of an end-to-end scenario with a real stakeholder or a knowledgeable peer. If this is not possible, state in the SRS that validation with real stakeholders is pending and identify who must approve.

Record:

- Reviewers, roles, and dates.
- Findings and resolutions.
- Approvers and approval date, or "approval pending".
- Accepted open issues and their owners.

Baseline the SRS as version 1.0, tag it in version control, and activate change control.

## 6. Handoff to Architecture

The next course, *AI-Driven Software Architecture*, uses the SRS as its primary input. Prepare a short handoff note that lists:

- The five to ten most architecturally significant requirements (usually key NFRs and constraints).
- Known quality attribute conflicts and their priorities.
- Interfaces and data classification.
- Open issues that could affect architecture.
- Assumptions that still need validation.

Architecturally significant requirements are those that are costly to change later: scale, availability, security boundaries, data residency, integration style, and latency targets.

## 7. Capstone Acceptance Criteria

Your SRS is complete when:

- All required sections are present or their omission is justified.
- Every requirement has ID, source, priority, and status.
- All Must requirements have acceptance criteria and planned tests.
- Functional and non-functional requirements are verifiable and atomic.
- Ambiguities and conflicts are logged and resolved or explicitly open.
- The traceability matrix passes coverage checks.
- Placeholders, assumptions, and unvalidated inputs are labeled.
- An independent review was conducted, and its findings triaged.
- A baseline version, change-control process, and handoff note exist.

## 8. Final Reflection

1. Which requirement changed the most between its first draft and the final version, and why?
2. Which stakeholder input most changed the specification?
3. Where did AI find defects you had missed?
4. Where did AI produce an invented rule, a false finding, or an unsupported link?
5. Which requirements are still based on assumptions rather than evidence?
6. What would you do differently on the next project?

## Key Takeaways

- A specification is good when it is understandable, verifiable, traceable, and honest about open issues.
- Quality gates and independent review catch defects before they become code.
- Approval is a human decision with named owners.
- AI accelerates drafting and review, but it cannot replace stakeholders or accountability.

## What's Next?

The Requirements Engineering course is complete. The next course in the series is **AI-Driven Software Architecture**, where the SRS becomes the basis for architectural patterns, system design, data and API design, and recorded architecture decisions.
