---
layout: lesson
title: "Experimentation and Validation"
description: "Prioritize risky assumptions and design ethical, measurable experiments that produce decision-quality evidence."
course: ai-product-discovery
lesson: 8
permalink: /courses/ai-product-discovery/08-experimentation-and-validation/
---

# Experimentation and Validation

## Introduction

A product team does not need to build a complete product to learn whether an assumption is risky. Interviews, workflow observation, prototypes, landing-page tests, concierge services, and technical spikes can all answer different questions.

The best experiment is not the most impressive one. It is the smallest credible test that can change a decision.

## Learning Objectives

- Prioritize assumptions by risk and uncertainty.
- Match experiments to the question being tested.
- Define hypotheses, measures, and decision rules.
- Avoid misleading vanity metrics.
- Document results and limitations honestly.

## 1. Prioritize the Riskiest Assumptions

A useful starting question is:

> If this assumption is false, would we change or stop the product direction?

Examples for SignalDesk:

- Product teams experience this problem frequently.
- The problem has meaningful consequences.
- The current alternatives leave an important gap.
- Users will change their workflow to use a new tool.
- A buyer will fund the solution.
- The product can handle customer data responsibly.

Prioritize assumptions that are both consequential and poorly understood. Do not spend weeks validating a low-impact detail while a fundamental value assumption remains unknown.

## 2. Match the Experiment to the Question

| Question | Possible experiment | What it can tell you |
|---|---|---|
| Does the workflow exist? | Interviews and observation | How people work today |
| Is the pain meaningful? | Recent-example interviews, workaround analysis | Consequences and effort |
| Is the concept understandable? | Prototype usability test | Comprehension and usability |
| Will users take a next step? | Qualified pilot invitation | Behavioral interest |
| Can the workflow be delivered? | Concierge/manual pilot | Operational feasibility |
| Can a technical dependency work? | Technical spike | Narrow feasibility evidence |
| Is there a buying process? | Buyer interviews and real procurement conversations | Budget and decision constraints |

No single experiment proves product-market fit.

## 3. Write an Experiment Card

Use this template:

```text
Experiment name:
Assumption:
Why it matters:
Hypothesis:
Target participants:
Method:
What will be shown or requested:
Primary measure:
Guardrail / unintended effects:
Decision rule:
Duration:
Known limitations:
Result:
Decision:
Next question:
```

Example hypothesis:

> If product managers regularly struggle to connect recurring feedback to customer context, then in a moderated prototype test they will be able to complete a representative synthesis task and explain why the resulting evidence is useful.

This tests comprehension and workflow fit, not willingness to pay.

## 4. Choose Meaningful Measures

Prefer behavior over compliments.

Possible measures:

- Whether a participant can complete a task without help.
- Where they hesitate or make errors.
- Whether they return to an existing workaround.
- Whether a qualified user agrees to a specific next step.
- Whether a buyer introduces the relevant budget owner.
- Time and effort required to complete the current workflow.

Avoid interpreting page views, email signups, or positive comments as proof of demand. They may be useful signals, but only in context.

## 5. Define Decision Rules Before Running the Test

Example:

- **Proceed:** Most participants in the target profile can complete the core task and independently explain the value, with no critical privacy or trust issue.
- **Iterate:** Participants understand the concept but struggle with a specific workflow step.
- **Reframe:** The problem is real, but the proposed approach does not fit how teams work.
- **Stop:** The problem is infrequent or low-impact in the chosen segment, and no credible adjacent opportunity emerges.

The exact thresholds should fit the experiment and sample. For a small qualitative study, use the rule to structure judgment—not to pretend that a tiny sample is statistically representative.

## 6. AI-Assisted Experiment Design

```text
Act as an experiment-design reviewer.

Assumption:
[Paste one high-risk assumption.]

Proposed experiment:
[Describe the method.]

Review:
1. Does this experiment actually test the assumption?
2. What alternative explanations could produce the same result?
3. What behavior should be measured?
4. What would count as a misleading positive result?
5. What ethical, privacy, or accessibility risks exist?
6. Suggest a smaller or more credible experiment.

Do not change the hypothesis to make the experiment look successful.
```

AI can help critique an experiment, but it cannot validate the result. The result comes from participants and observed behavior.

## 7. Practical Exercise: Run One Experiment

Select one high-risk assumption and run a small test. Record:

- The original hypothesis.
- The protocol and decision rule.
- Participant profile and sample limitations.
- Observations and measures.
- Unexpected behavior.
- What the result does and does not establish.
- The resulting decision.

Do not hide failed experiments. A well-documented negative result can save substantial delivery effort.

## Verification

A good experiment has a clear link between assumption, method, measure, and decision. If the result cannot change what you do next, the experiment may be unnecessary.

## Key Takeaways

- Test the riskiest assumptions first.
- Match the method to the question.
- Define measures and decision rules before the test.
- Report limitations and negative results honestly.

## What's Next?

Next, we will use the evidence to define an MVP scope without turning the MVP into a random collection of features.
