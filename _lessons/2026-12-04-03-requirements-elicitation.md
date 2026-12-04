---
layout: lesson
title: "Requirements Elicitation: Interviews, Workshops, and Observation"
description: "Choose elicitation techniques, prepare sessions, capture raw needs with sources, and use AI to prepare and synthesize without inventing needs."
course: ai-requirements-engineering
lesson: 3
permalink: /courses/ai-requirements-engineering/03-requirements-elicitation/
---

# Requirements Elicitation: Interviews, Workshops, and Observation

## Introduction

Stakeholders rarely hand you requirements. They describe pain, preferences, workarounds, and solutions they have seen elsewhere. **Elicitation** is the work of drawing out underlying needs, separating them from proposed solutions, and recording them with their sources.

In discovery, interviews tested whether a problem exists. In requirements engineering, you already believe the problem is worth solving; you now need enough detail to specify a system.

## Learning Objectives

- Select suitable elicitation techniques for different situations.
- Prepare a focused elicitation session.
- Distinguish needs from solutions and wishes.
- Capture raw statements with traceable sources.
- Use AI to prepare for and organize elicitation without fabricating stakeholder input.

## 1. Elicitation Techniques

| Technique | Best for | Watch out for |
|---|---|---|
| Interviews | Individual needs, context, rationale | Interviewer bias, people describing ideals rather than practice |
| Workshops | Alignment, conflict surfacing, shared vocabulary | Dominant voices, groupthink |
| Observation | Real workflows, workarounds | Observer effect, narrow sample |
| Document analysis | Existing rules, policies, tickets, contracts | Outdated or aspirational documents |
| Prototyping | Making abstract needs concrete | Mistaking feedback on a mockup for validated need |
| Surveys | Breadth after you know what to ask | Shallow answers, poor questions |
| Existing-system analysis | Features and defects of current tools | Copying legacy behavior blindly |

Use more than one technique. What people say, what documents say, and what people actually do often differ.

## 2. Prepare an Elicitation Session

Before each session, define:

- **Objective:** what decision or specification this session informs.
- **Participants:** who and why.
- **Topics:** three to five, not twenty.
- **Materials:** context diagram, glossary, a sample artifact.
- **Consent and privacy:** how notes are stored, and whether recording is permitted.
- **Output:** what you will have afterwards.

Use open questions anchored in real situations:

- "Walk me through the last time you had to prepare for a roadmap discussion."
- "What did you do when the information was missing?"
- "What would have made that easier?"
- "What happens if this cannot be done?"

Avoid leading questions such as "Would you like a dashboard?" People say yes to features that never get used.

## 3. Needs, Solutions, and Wishes

Stakeholders often state solutions. Dig for the need behind them.

| Stated | Probe | Underlying need (candidate) |
|---|---|---|
| "I want a Slack integration." | "What would that let you do?" | Receive new evidence without opening another tool |
| "Add sentiment scores." | "How would you use them?" | Quickly spot recurring frustration for triage |
| "Export to PDF." | "Who gets it and what do they do?" | Share evidence with executives who do not log in |

The underlying need becomes the requirement's basis. The stated solution is recorded as a **proposal** that the design may or may not adopt.

Ask also about:
- **Frequency:** how often does this happen?
- **Impact:** what is the cost if it fails?
- **Exceptions:** what happens when the normal flow does not apply?
- **Constraints:** policies, laws, or tools that must be respected.

## 4. Capture Raw Statements With Sources

Record each statement before interpreting it.

| ID | Stakeholder | Date | Raw statement | Type | Notes |
|---|---|---|---|---|---|
| E-001 | PM-A | 2026-12-10 | "I spend Monday collecting tickets into a spreadsheet." | Observation | Frequency: weekly |
| E-002 | Support lead | 2026-12-11 | "I can't give engineers raw customer emails." | Constraint | Privacy policy |
| E-003 | Founder | 2026-12-12 | "I want to see why we decided something." | Need | Decision history |

Only after capturing do you derive candidate requirements, each referencing the originating E-IDs. This is the start of traceability.

## 5. Use AI Responsibly in Elicitation

**Before sessions:** draft interview guides, suggest probing questions, prepare a glossary, and propose likely exception scenarios to ask about.

**After sessions:** structure notes, cluster statements, extract candidate needs, and list open questions.

**Never:** ask AI to role-play a stakeholder and treat the answers as requirements. A simulated stakeholder can help you rehearse an interview, but it produces plausible fiction, not evidence.

```text
Act as a requirements analyst.

Below are raw notes from an elicitation session. Each line has an ID.

[Paste notes with IDs E-001...]

Tasks:
1. Extract candidate needs. For each, cite the supporting note IDs.
2. Separate stated solutions from underlying needs.
3. List contradictions between notes.
4. List topics that were mentioned but not explored.
5. List follow-up questions for the next session.

Rules:
- Use only the notes provided.
- If a need is not supported by a note, do not include it.
- Mark any inference as an inference.
```

Check each extracted need against the cited notes. If the cited note does not say that, remove it.

## 6. Workshops and Conflict

In workshops, record disagreement rather than smoothing it over. A disagreement is valuable information: it signals a conflict to resolve (Lesson 8) or a segment difference to investigate.

A simple workshop format:

1. Review the goal and scope (10 minutes).
2. Walk through an end-to-end scenario step by step.
3. At each step ask: *What can go wrong? Who else is involved? What data is needed?*
4. Capture decisions, open questions, and owners.

Walking through a concrete scenario, such as "preparing a monthly decision brief", exposes missing steps far faster than listing features.

## 7. Practical Exercise

Run or simulate (with real participants where possible) at least two elicitation sessions for SignalDesk. If you cannot reach real stakeholders, use the discovery interviews and any available documents as sources, and clearly mark synthetic material as such.

Produce:

1. An interview guide with objectives and eight to ten questions.
2. An elicitation log with at least 20 raw statements, each with an ID and source.
3. A list of at least 10 candidate needs, each linked to supporting statements.
4. A list of open questions for follow-up.

## Verification

You are ready to continue when:

- Every candidate need cites at least one source statement.
- Stated solutions are separated from underlying needs.
- At least two different techniques or sources are used.
- No simulated or AI-generated stakeholder statements are presented as real evidence.

## Key Takeaways

- Elicitation uncovers needs, not feature requests.
- Capture raw statements and sources before interpreting.
- Combine multiple techniques; stated and actual behavior differ.
- AI helps prepare and organize, but it cannot replace stakeholders.

## What's Next?

With candidate needs in hand, we write functional requirements: clear, atomic statements of what SignalDesk must do.
