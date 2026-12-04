---
layout: lesson
title: "Requirements Engineering Fundamentals: From Discovery to Specification"
description: "Understand what requirements are, why they fail, and how to set up a requirements workspace for SignalDesk."
course: ai-requirements-engineering
lesson: 1
permalink: /courses/ai-requirements-engineering/01-requirements-engineering-fundamentals/
---

# Requirements Engineering Fundamentals: From Discovery to Specification

## Introduction

In the Product Discovery course, you decided what is worth building and for whom. Requirements engineering answers the next question: **what, precisely, must the system do and how well must it do it?**

A product direction such as "help small B2B teams turn scattered feedback into evidence-backed decisions" is not yet buildable. Two engineers can read it and build very different systems. Requirements remove that ambiguity, make expectations shareable, and create a basis for design, testing, and acceptance.

## Learning Objectives

- Define a requirement and distinguish its main types.
- Describe the requirements engineering activities and how they iterate.
- Recognize the most common causes of requirements failure.
- Set up a requirements workspace with IDs, sources, and status.
- Use AI as a drafting and review assistant without letting it invent needs.

## 1. What Is a Requirement?

A requirement is a statement of a need or constraint that a system must satisfy, agreed by stakeholders and verifiable. Useful types include:

| Type | Describes | Example for SignalDesk |
|---|---|---|
| Business requirement | Why the system exists | Help small teams make feedback-driven decisions faster |
| Stakeholder / user need | What a person or group needs | A product manager needs to see all evidence behind a theme |
| Functional requirement | What the system does | The system shall let a user link a feedback item to a theme |
| Non-functional requirement | How well it does it | Theme pages shall load within 2 seconds for 95% of requests |
| Constraint | A limit on solutions | Customer data shall be stored in the EU |
| Interface requirement | How it connects | The system shall import tickets from a CSV export |

Keep the distinction between **need** (the problem) and **requirement** (a verifiable statement the system must satisfy). Do not hide a design decision inside a requirement unless it is a genuine constraint.

## 2. The Requirements Engineering Cycle

Requirements engineering is iterative, not a one-time handoff.

```text
Elicit  -->  Analyze  -->  Specify  -->  Validate  -->  Manage
  ^                                                        |
  +--------------------------------------------------------+
```

- **Elicit:** discover needs from people, documents, and observation.
- **Analyze:** resolve gaps, conflicts, and priorities.
- **Specify:** write requirements and models in agreed formats.
- **Validate:** confirm with stakeholders that the specification is correct.
- **Manage:** trace, version, and control changes.

New information at any step can send you back to an earlier one. That is normal.

## 3. Why Requirements Fail

| Failure | Typical symptom |
|---|---|
| Missing stakeholders | A key user group is discovered after release |
| Vague wording | "Fast", "easy", "flexible" mean different things to different people |
| Hidden assumptions | Everyone assumed single sign-on, nobody wrote it down |
| Solution-first writing | A database or screen is specified before the need is understood |
| Conflicts left unresolved | Sales wants customization; support wants simplicity |
| No traceability | Nobody can explain why a feature exists |
| Uncontrolled change | Scope grows silently |

Most of this course is about preventing these failures.

## 4. Characteristics of a Good Requirement

A single requirement should be:

- **Necessary:** removing it would leave a real gap.
- **Unambiguous:** it has one reasonable interpretation.
- **Verifiable:** you can define a test, inspection, or measurement.
- **Feasible:** it is achievable within known constraints.
- **Atomic:** it states one thing.
- **Traceable:** it has an ID and a source.

A set of requirements should additionally be **complete enough**, **consistent**, and **modifiable** without unnecessary duplication.

Compare:

| Weak | Better |
|---|---|
| The system should be user friendly. | A new user shall be able to link a feedback item to a theme within 3 minutes of first login without training. |
| The system shall handle lots of feedback. | The system shall support at least 50,000 feedback items per workspace without degrading search response beyond 1 second at the 95th percentile. |

The "better" examples are still candidates until stakeholders confirm the numbers. Numbers must come from need, not from convenience.

## 5. Starting Point for SignalDesk

If you completed the Product Discovery dossier, take its MVP definition, evidence, and non-goals as input. Otherwise, use this **illustrative** starting point (not validated evidence):

> The SignalDesk MVP lets a small B2B product team import feedback from a few sources, group items into themes, attach evidence to each theme, and produce a short evidence-backed summary for a product decision.

Record the input explicitly. The SRS inherits uncertainty from discovery, and you should know which statements are validated and which are assumptions.

## 6. Use AI as a Requirements Assistant

Good uses of AI at this stage: restating a goal in different words, suggesting questions to ask, checking a draft for common defects, and proposing a structure.

Poor uses: deciding what stakeholders need, choosing priorities, or "completing" a specification from a one-line idea.

```text
Act as a senior requirements analyst.

Context:
[Paste the MVP definition or the illustrative statement above.]

Tasks:
1. List the stakeholder groups that may be affected. Mark each as a
   hypothesis.
2. List ten questions we should answer before writing requirements.
3. Identify terms in the statement that are ambiguous.
4. Identify possible hidden assumptions.

Do not write requirements yet.
Do not invent facts about our users or market.
```

Review the output critically. Keep what is useful, discard what is generic, and record questions in your workspace.

## 7. Practical Exercise: Create the Requirements Workspace

Create a document or spreadsheet with these sections:

1. **Inputs:** discovery dossier references or the illustrative statement.
2. **Glossary:** key terms with definitions (start with "feedback item", "theme", "evidence", "workspace").
3. **Requirements register:** columns for ID, statement, type, source, priority, status, owner.
4. **Open questions log:** question, owner, due date, status.
5. **Assumptions log:** assumption, risk if false, how to confirm.

Use an ID scheme from the start, for example `FR-IMP-001` (functional, import), `NFR-PER-001` (non-functional, performance), `CON-001` (constraint). IDs must never be reused.

## Verification

You are ready to continue when:

- You can explain the difference between a need and a requirement.
- Your workspace has a glossary, a register, and open-question and assumption logs.
- Your inputs from discovery are referenced, with validated and unvalidated statements distinguished.
- No AI-generated item is recorded as a confirmed requirement.

## Key Takeaways

- Requirements turn a product direction into something that can be designed and tested.
- Requirements engineering is iterative: elicit, analyze, specify, validate, manage.
- Most failures come from vagueness, hidden assumptions, and missing stakeholders.
- AI can draft and challenge, but stakeholders define the need.

## What's Next?

Next, we identify the stakeholders, define the scope, and draw the system context, so we know whose requirements we are collecting and where the system boundary lies.
