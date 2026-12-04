---
layout: lesson
title: "Problem Framing and Opportunity Mapping"
description: "Turn a broad product idea into a specific, researchable problem and a set of opportunity statements."
course: ai-product-discovery
lesson: 2
permalink: /courses/ai-product-discovery/02-problem-framing-and-opportunity/
---

# Problem Framing and Opportunity Mapping

## Introduction

"Customer feedback is fragmented" sounds like a problem, but it is still too broad to guide product decisions. Which customers? What does fragmented mean in their daily work? What consequence follows? How do they cope today?

Good problem framing describes a situation without smuggling in the solution. This lesson turns the SignalDesk concept into a set of questions that can be investigated.

## Learning Objectives

- Distinguish symptoms, root causes, needs, and solutions.
- Define a problem in terms of a specific user and context.
- Write opportunity statements without prescribing features.
- Use AI to expose ambiguity and alternative explanations.
- Create a researchable problem brief.

## 1. Separate the Problem From the Proposed Solution

Consider these statements:

- **Solution-led:** Teams need a unified feedback dashboard.
- **Symptom:** Feedback exists in several places.
- **Potential problem:** Product managers may struggle to identify recurring customer needs because evidence is scattered across workflows.
- **Outcome to investigate:** Teams may make prioritization decisions with incomplete or duplicated evidence.

The first statement assumes the answer. The others are hypotheses that can be tested.

A useful problem frame includes:

1. User or role.
2. Context in which the problem occurs.
3. Trigger or task.
4. Current behavior or workaround.
5. Consequence.
6. Frequency or importance, still to be validated.

## 2. Write a Problem Statement

Use this template:

> [Specific user] struggles to [task or desired progress] when [context], because [observed or suspected obstacle]. This can lead to [consequence]. We need to learn [critical unknown].

SignalDesk's initial version:

> Product managers in small B2B software companies may struggle to identify and compare recurring customer needs when feedback is distributed across support, sales, and direct conversations. This may lead to duplicated investigation or poorly supported prioritization. We need to learn how often this occurs, how teams handle it today, and what consequences they experience.

Notice the words *may* and *need to learn*. They signal uncertainty rather than weakness.

## 3. Use Jobs to Be Done as a Lens

Jobs to Be Done (JTBD) focuses on progress a person is trying to make in a particular situation.

A job statement can follow this pattern:

> When [situation], I want to [motivation/action], so I can [desired outcome].

A possible SignalDesk hypothesis:

> When planning a product change, I want to understand which customer problems recur and how important they are, so I can explain and defend a prioritization decision.

This is a hypothesis, not a quote from a real user. Later research may reveal different jobs for product managers, founders, support leads, and engineers.

## 4. Map the Opportunity Space

Break the broad problem into smaller opportunity areas:

```text
Understand customer feedback
|
+-- Capture
|   +-- Receive feedback from different channels
|   +-- Preserve customer and account context
|
+-- Organize
|   +-- Remove duplicates
|   +-- Group related reports
|   +-- Classify by topic
|
+-- Interpret
|   +-- Identify recurring needs
|   +-- Understand affected segments
|   +-- Distinguish urgency from frequency
|
+-- Decide
    +-- Compare opportunities
    +-- Record rationale
    +-- Communicate decisions
```

Do not assume every branch belongs in the product. This is a map of possible user needs, not a feature roadmap.

## 5. Ask AI to Find Ambiguity

```text
You are reviewing a product problem brief as a critical researcher.

Brief:
[Paste the current problem statement.]

Identify:
- Vague words that need operational definitions.
- Assumptions hidden inside the wording.
- User roles that may have different problems.
- Alternative causes or explanations.
- Questions that could disprove the current framing.

Then rewrite the brief in three neutral versions.
Do not recommend features yet. Do not invent evidence.
```

Use AI output to improve the questions, not to select a convenient problem statement automatically.

## 6. Practical Exercise: Produce a Problem Brief

Create a one-page brief containing:

- Target user hypothesis.
- Context and triggering situation.
- Current behavior and workaround hypotheses.
- Suspected consequences.
- A JTBD statement.
- Three to five opportunity areas.
- Five unanswered questions.
- A list of terms that require clarification.

Review every sentence and label it as evidence, assumption, or question.

## Verification

A good brief should allow a researcher to recruit relevant participants and ask meaningful questions without pitching SignalDesk. If a sentence already describes a screen, dashboard, or integration, check whether you have jumped to a solution.

## Key Takeaways

- Describe the user's situation before describing software.
- A problem statement should be specific enough to investigate and neutral enough to challenge.
- JTBD helps focus on progress and context rather than demographic labels.
- Opportunity maps organize possible needs; they do not prove demand.

## What's Next?

Next, we will identify which market segment and customer profile should be investigated first.
