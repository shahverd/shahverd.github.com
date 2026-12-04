---
layout: lesson
title: "SRS Documentation: Structure, Writing, and Review"
description: "Assemble requirements into a Software Requirements Specification with a clear structure, and review it with stakeholders."
course: ai-requirements-engineering
lesson: 10
permalink: /courses/ai-requirements-engineering/10-srs-documentation/
---

# SRS Documentation: Structure, Writing, and Review

## Introduction

The **Software Requirements Specification (SRS)** is the document, or living set of documents, that presents the agreed requirements to everyone who must build, test, approve, or rely on the system.

An SRS is not a ritual. It is a communication tool with two jobs: let stakeholders confirm "yes, this is what we need", and let engineers and testers act without guessing. Its length and formality should match the risk of the project; a small team may keep a compact SRS in a repository, while a regulated project needs more rigor.

## Learning Objectives

- Describe the standard sections of an SRS and their purpose.
- Assemble previous artifacts into a coherent specification.
- Write for different audiences without duplicating content.
- Review an SRS with stakeholders and prepare it for approval.
- Use AI to check completeness and consistency of the document.

## 1. A Practical SRS Structure

The structure below is adapted from common standards such as ISO/IEC/IEEE 29148. Use it as a guide, not as a template to fill mechanically.

```text
1. Introduction
   1.1 Purpose
   1.2 Scope (in scope, out of scope)
   1.3 Definitions, acronyms, glossary
   1.4 References (discovery dossier, policies)
   1.5 Document conventions (ID scheme, modal verbs, priority)
2. Overall Description
   2.1 Product perspective and system context
   2.2 Stakeholders and user classes
   2.3 Operating environment
   2.4 Assumptions, constraints, dependencies
3. Functional Requirements (grouped by feature area)
4. Non-Functional Requirements (grouped by quality attribute)
5. External Interface Requirements
   5.1 User interfaces
   5.2 Software / API interfaces
   5.3 Data import/export formats
6. Data Requirements (entities, retention, privacy)
7. Use Cases and User Stories (or reference to backlog)
8. Acceptance Criteria (or reference)
9. Open Issues, Risks, and Decisions
Appendices
   A. Traceability matrix
   B. Change history
   C. Ambiguity and conflict log (resolved items)
```

Not every project needs every section. If you omit one, state why.

## 2. Section Guidance

**Purpose and scope.** One page. A reader should understand what the system is, who it is for, and what it is not. Link to the discovery dossier instead of repeating it.

**Definitions.** Use the glossary you built from Lesson 1. Inconsistent terminology is a major source of misunderstanding.

**Overall description.** Context diagram, stakeholder summary, user classes, and the environment. Describe perspective and constraints, not detailed requirements.

**Functional requirements.** Grouped by capability, each with ID, statement, rationale, priority, and source. Avoid mixing design discussion into the statements.

**Non-functional requirements.** Grouped by quality attribute with measure, target, and context. Mark placeholder targets clearly.

**Interfaces and data.** What crosses each boundary on the context diagram: formats, protocols, error behavior, data classification, retention, and deletion rules.

**Open issues.** Visible and honest. A reviewer should see what is unresolved, who owns it, and what depends on it.

## 3. Writing for Your Readers

| Reader | Needs |
|---|---|
| Sponsor / product owner | Scope, priorities, risks, open decisions |
| Engineers / architects | Precise requirements, constraints, interfaces, quality targets |
| Testers | Verifiable statements and acceptance criteria |
| Operations / security / legal | Data, security, privacy, availability, audit requirements |
| New team members | Context, glossary, rationale |

Put the most important summary first. Use tables for requirements, and keep paragraphs short. Prefer a requirement and a reference to its detail over duplicating content; duplication drifts.

## 4. Living Documentation

For many teams, a single Word file becomes outdated quickly. Consider keeping the SRS as version-controlled text, such as Markdown files in a repository, with:

- One file per section or feature area.
- IDs that are stable and unique.
- A generated or maintained traceability matrix.
- Reviews through pull requests with comments and approvals.

This approach fits a documentation-as-code practice, which the documentation course explores later. Whatever format you use, make sure there is one authoritative version.

## 5. Review and Validation

Before baselining, review the SRS with the people who can judge it:

- **Stakeholder review:** "Is this what you need? Is anything missing or wrong?"
- **Technical review:** feasibility, consistency, missing constraints.
- **Test review:** is each requirement verifiable?
- **Security / privacy review:** data handling, access, retention.

Techniques include walkthroughs of key scenarios, prototype demonstrations, and checklist-based inspection. For each review, record who reviewed, what they found, and what changed.

A useful validation question for any section: **"If this were the only document the team had, could they build and test the right thing?"**

## 6. Use AI for Document Assembly and Checking

AI is useful for consistency checks across a long document, for building a summary, and for generating review checklists tailored to the content.

```text
Act as an independent SRS reviewer.

I will provide the SRS sections.

Check for:
1. Sections required by our structure that are missing or empty.
2. Terms used but not defined in the glossary.
3. Requirements without a source, priority, or acceptance criteria.
4. Contradictions between sections (for example scope versus
   functional requirements).
5. Non-functional requirements without measures or targets.
6. Open issues that block Must requirements.
7. Statements in the introduction that are not supported by the
   requirements.

Cite section numbers and requirement IDs. Separate definite defects
from possible concerns. Do not rewrite the document.
```

To prepare stakeholders:

```text
Write a one-page summary of this SRS for a non-technical sponsor.
Include scope, the five most important capabilities, key quality
targets, open decisions that need their input, and known risks.
Use only the SRS content; do not add claims.
```

Check the summary against the SRS yourself. A summary is a place where AI can slip in an unsupported claim without anyone noticing.

## 7. Approval and Baseline

Approval means named stakeholders agree the SRS is an adequate basis for design and implementation. Record:

- Approvers, roles, and date.
- Version and baseline identifier.
- Known open issues accepted at approval.
- The change-control process that applies from now on.

Approval does not mean the requirements will never change; it means changes are now controlled.

## 8. Practical Exercise

Assemble the SignalDesk SRS (version 0.9) from your artifacts:

1. Create the structure above, adapting it where justified.
2. Fill each section from your earlier work (glossary, stakeholder register, scope, requirements, NFRs, stories, use cases, criteria, RTM, logs).
3. Add the external interface and data requirement sections, with at least five interface and five data requirements.
4. Run the AI review prompt, verify each finding, and fix real defects.
5. Write a one-page sponsor summary and verify every claim against the SRS.
6. Prepare a review checklist for each reviewer type.

## Verification

You are ready to continue when:

- Every section of the SRS is complete, or its omission is justified.
- The glossary covers all terms in use.
- Every requirement has an ID, source, priority, and criteria (or a recorded reason).
- Open issues are visible with owners.
- The sponsor summary is consistent with the SRS.

## Key Takeaways

- An SRS is a communication and agreement tool, not a ritual.
- Structure for the readers who must act on it.
- Keep one authoritative, versioned source.
- AI checks consistency and drafts summaries; stakeholders approve.

## What's Next?

In the capstone, you will review the SRS with a structured process, resolve the findings, and produce the baselined Software Requirements Specification.
