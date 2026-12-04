---
layout: lesson
title: "MVP Scope and Evidence-Based Prioritization"
description: "Translate validated opportunities into a deliberately small first release and make scope trade-offs explicit."
course: ai-product-discovery
lesson: 9
permalink: /courses/ai-product-discovery/09-mvp-scope-and-prioritization/
---

# MVP Scope and Evidence-Based Prioritization

## Introduction

An MVP is not a low-quality version of the imagined final product. It is the smallest coherent product experience that can deliver a meaningful outcome and test the assumptions that matter.

A long feature list is not an MVP strategy. This lesson defines a scope that can be explained in terms of user value, evidence, and learning.

## Learning Objectives

- Distinguish MVP, prototype, and proof of concept.
- Define a minimum coherent user journey.
- Prioritize opportunities and capabilities.
- Identify exclusions and dependencies.
- Use AI to challenge scope rather than inflate it.

## 1. Clarify What Kind of MVP You Need

| Artifact | Purpose | Example |
|---|---|---|
| Prototype | Learn about a concept or interaction | Clickable feedback-triage flow |
| Proof of concept | Test a technical uncertainty | Verify one data import path |
| Concierge MVP | Deliver the outcome manually | Team submits feedback; researcher prepares a synthesis |
| Software MVP | Deliver a repeatable core workflow | Capture, organize, and review a limited set of feedback items |

You may need more than one of these. Do not build software to answer a question that a conversation or prototype can answer more cheaply.

## 2. Define the Minimum Coherent Journey

For SignalDesk, a possible journey to investigate is:

1. A team member submits a feedback item.
2. The item retains basic source and customer context.
3. A product manager reviews and groups related items.
4. The manager sees the evidence behind a recurring theme.
5. The team records a decision or follow-up.

This is a candidate journey, not a commitment. Research may show that capture, synthesis, or decision communication is the actual bottleneck.

## 3. Prioritize by Evidence and Learning

Use a simple prioritization canvas:

| Candidate capability | User outcome | Evidence | Risk reduced | Complexity | Decision |
|---|---|---|---|---|---|
| Manual feedback entry | Capture a real item | To be validated | Workflow fit | Low | Candidate |
| Customer/account context | Understand who is affected | To be validated | Value | Medium | Candidate |
| AI categorization | Group similar items | Unvalidated | Automation quality | High | Defer until tested |
| Roadmap visualization | Communicate plans | Unvalidated | Unknown | Medium | Defer |
| Many third-party integrations | Reduce manual entry | Unknown | Feasibility and adoption | High | Defer |

Do not use a framework such as RICE as a substitute for evidence. If you use Reach, Impact, Confidence, and Effort, explain the source of each estimate and mark unknowns clearly.

## 4. Write Explicit Non-Goals

A good MVP definition states what it will not do.

Possible SignalDesk non-goals:

- No promise of automatic access to every customer channel.
- No autonomous prioritization or roadmap decisions.
- No broad enterprise permission model until the target segment requires it.
- No complex analytics suite before the core workflow is validated.
- No unreviewed ingestion of sensitive customer data.

Non-goals protect the team from scope creep and reveal where the product's boundaries are.

## 5. Include Trust and Operational Requirements

Even an MVP needs appropriate security and privacy decisions. Consider:

- What data is collected and why.
- Who can access it.
- How it is retained and deleted.
- Whether customer data is sent to external AI providers.
- How users correct AI-generated classifications.
- What happens when integrations fail.
- How data can be exported.

"Minimum" does not mean ignoring foreseeable harm or basic reliability.

## 6. AI-Assisted Scope Review

```text
Act as a skeptical product lead.

Here are our evidence-backed opportunities:
[Paste opportunities and source references.]

Here is the proposed MVP scope:
[Paste capabilities, user journey, and non-goals.]

Review:
- Which items directly support the core user outcome?
- Which items are based on unvalidated assumptions?
- What is the smallest coherent end-to-end journey?
- What can be tested manually or with a prototype first?
- What trust, privacy, security, or operational requirements are missing?
- What should explicitly be out of scope?

Return a revised scope with rationale.
Do not add features merely because they are technically interesting.
```

## 7. Practical Exercise: Create the MVP Definition

Write an MVP brief with:

- Target segment and primary user.
- Problem and evidence references.
- Core user outcome.
- Minimum coherent journey.
- In-scope capabilities.
- Explicit non-goals.
- Critical dependencies.
- Trust and operational requirements.
- Success signals and known limitations.

Ask an engineer who did not participate in discovery to review whether the brief is implementable without guessing the product intent.

## Verification

A useful MVP brief describes a complete outcome for a narrow user and explains why each included capability is necessary. If it reads like a wishlist, reduce it.

## Key Takeaways

- An MVP is a learning and value strategy, not a feature-count target.
- Keep the first journey coherent.
- Make exclusions explicit.
- Basic trust and safety requirements belong in the first release.

## What's Next?

Next, we will turn the discovery work into a product vision, positioning, strategic assumptions, and a decision-ready dossier.
