---
layout: lesson
title: "Solution Ideation and Value Proposition"
description: "Generate multiple solution approaches, connect them to evidence, and express the value proposition as a testable hypothesis."
course: ai-product-discovery
lesson: 7
permalink: /courses/ai-product-discovery/07-solution-ideation-and-value-proposition/
---

# Solution Ideation and Value Proposition

## Introduction

Once a team understands a problem, it is tempting to jump to the first plausible feature. That creates solution fixation: the team optimizes an answer before exploring the problem space.

This lesson uses evidence-backed opportunities to generate alternatives, compare them, and state a value proposition that can be tested.

## Learning Objectives

- Move from opportunities to multiple solution approaches.
- Use divergent and convergent ideation.
- Evaluate solutions against user needs and constraints.
- Write a value proposition for a specific segment.
- Use AI to expand options without accepting its first answer.

## 1. Start With an Opportunity, Not a Feature

Suppose research supports an opportunity such as:

> Product managers need a reliable way to understand which customer problems recur across accounts and channels.

Possible approaches might include:

- A manual research and synthesis service.
- A lightweight shared inbox with structured tagging.
- A workflow integrated into an existing support tool.
- A periodic evidence report rather than a new daily workspace.
- A feature inside an existing product-management platform.

These options differ in cost, adoption burden, and feasibility. A standalone SaaS is not automatically the best answer.

## 2. Generate Options Deliberately

Use three passes:

**Diverge:** Generate many approaches without judging them immediately.

**Cluster:** Group options by the mechanism through which they create value.

**Converge:** Select a small number for evaluation against evidence and constraints.

Try changing the mechanism: automate capture, improve synthesis, improve decision traceability, or reduce coordination effort. This produces more meaningful alternatives than asking AI for "ten app features."

## 3. Evaluate the Options

Use a qualitative decision table:

| Criterion | Questions |
|---|---|
| User value | Does it address a demonstrated need? |
| Adoption | Does it fit the current workflow? |
| Differentiation | Is there a reason to choose it over alternatives? |
| Feasibility | Can the team build and operate it? |
| Viability | Is there a plausible buyer and business model? |
| Risk | What could make the approach harmful or unreliable? |
| Evidence | Which assumptions are supported, and which remain open? |

Do not let a numeric score create false objectivity. If you use scores, write down the evidence and rationale behind each one.

## 4. Write a Value Proposition

A useful working template:

> For [target segment] who [need or situation], [product] helps them [desired outcome] by [distinctive approach], unlike [current alternative] which [relevant limitation].

SignalDesk hypothesis:

> For small B2B software product teams that need to make prioritization decisions from customer feedback, SignalDesk aims to help connect recurring customer problems with the context and evidence behind them, rather than leaving teams to reconstruct that evidence across disconnected workflows.

This is a draft to test. Avoid claiming "the only", "the fastest", or "the best" without strong comparative evidence.

## 5. Use AI to Expand the Solution Space

```text
Act as a product design facilitator.

Validated opportunity evidence:
[Paste only evidence-backed opportunity statements.]

Constraints:
[Team, budget, technology, privacy, and adoption constraints.]

Generate 5 distinct solution approaches.
At least:
- One process or service-based approach.
- One approach using existing tools.
- One lightweight software approach.
- One integration-first approach.
- One approach that challenges the current product concept.

For each, explain:
- User need addressed
- Expected behavior change
- Adoption burden
- Main risks
- Cheapest experiment

Do not assume a standalone SaaS is the answer.
Do not invent evidence.
```

Ask the model to critique its own options, then have a human select which ones deserve testing.

## 6. Practical Exercise: Create a Solution Portfolio

Choose three solution approaches. For each, create a one-page concept containing:

- Target user and situation.
- Job or opportunity addressed.
- Core mechanism.
- Expected benefit.
- Main adoption friction.
- Key assumptions.
- Cheapest test.
- Reasons to reject it.

Write one value proposition for each concept. Compare them with your evidence and alternatives matrix.

## Verification

You should be able to explain why the selected concept is better suited to the evidence than at least two plausible alternatives. If the only argument is "AI can build it quickly", return to user value and adoption.

## Key Takeaways

- Generate multiple mechanisms before selecting features.
- A value proposition is a testable promise to a specific segment.
- Adoption friction is part of product value.
- AI is useful for divergent thinking; humans must judge evidence and trade-offs.

## What's Next?

Next, we will design experiments to test the riskiest assumptions before committing to an MVP.
