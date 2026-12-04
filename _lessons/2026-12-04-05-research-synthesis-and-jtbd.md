---
layout: lesson
title: "Research Synthesis, User Needs, and Jobs to Be Done"
description: "Turn interview notes into traceable insights, behavioral patterns, jobs, and opportunity statements."
course: ai-product-discovery
lesson: 5
permalink: /courses/ai-product-discovery/05-research-synthesis-and-jtbd/
---

# Research Synthesis, User Needs, and Jobs to Be Done

## Introduction

Interviews produce stories, not conclusions. One participant's frustration may be an isolated event; a repeated pattern may indicate a broader opportunity. Synthesis is the process of moving carefully from raw evidence to an interpretation that can guide decisions.

The danger is jumping from a handful of notes to a confident persona or feature list. This lesson introduces a traceable method.

## Learning Objectives

- Separate observations from interpretations.
- Code qualitative research notes.
- Identify patterns and meaningful differences.
- Write evidence-backed insights and JTBD statements.
- Use AI for organization without outsourcing interpretation.

## 1. Preserve the Evidence Chain

Use this chain:

```text
Source note / timestamp
        |
        v
Observation
        |
        v
Interpretation
        |
        v
Pattern across participants
        |
        v
Insight / opportunity
        |
        v
Product decision or next experiment
```

Every insight should be traceable backward. If you cannot point to source material, label it as a hypothesis.

## 2. Create a Lightweight Coding Scheme

Start with descriptive tags, not an elaborate research taxonomy.

Possible SignalDesk tags:

- `capture`: how feedback enters the workflow.
- `context`: customer, account, plan, or situation.
- `duplicate`: repeated or similar reports.
- `triage`: deciding what deserves attention.
- `synthesis`: grouping and interpreting evidence.
- `prioritization`: comparing opportunities.
- `communication`: explaining decisions.
- `workaround`: manual process or separate tool.
- `impact`: time, risk, revenue, retention, or other consequence.

One note may receive several tags. Keep the original note unchanged.

## 3. Build an Evidence Matrix

| Observation | Participant/source | Tag | Interpretation | Confidence |
|---|---|---|---|---|
| Example: participant manually copies support themes into a planning document | P01, interview note 14 | synthesis, workaround | Possible repeated manual effort | Low until corroborated |
| Example: product decisions are explained in a monthly review | P02, note 8 | communication | Decision traceability may matter | Low |

The examples above are illustrative placeholders, not actual research findings. Replace them with your own data.

## 4. Find Patterns and Counterexamples

Look for:

- Repeated behavior across independent participants.
- Similar problems with different causes.
- Differences between roles or company stages.
- Workarounds that reveal importance.
- Cases where the problem does not occur.
- Evidence that contradicts your preferred explanation.

Do not count every mention as equal. A passing comment and a costly recurring workaround are different kinds of evidence.

## 5. Write an Insight

A useful insight connects evidence to a meaningful implication:

> Several participants described [observed pattern]. In [specific context], this appears to make [task] harder because [supported explanation]. We should investigate whether [opportunity] matters across the target segment.

Avoid statements like "Users want AI" or "Everyone needs one dashboard." They are broad conclusions without a traceable behavioral basis.

## 6. Use JTBD and Needs

Translate the pattern into a job:

> When [situation], I want to [make progress], so I can [desired outcome].

Then identify needs without prescribing a feature:

- Understand whether multiple reports describe the same underlying issue.
- Know which customer groups are affected.
- Explain why an opportunity was prioritized.
- Preserve the context behind a feedback item.

These are candidate needs. Validate them against the evidence and distinguish them by role.

## 7. AI-Assisted Synthesis

Use only de-identified notes and an approved AI service.

```text
You are assisting with qualitative research synthesis.

Input:
[Paste de-identified notes with participant IDs and note references.]

Rules:
- Never invent quotes, events, or participant characteristics.
- Preserve source references for every observation.
- Separate observation, interpretation, and hypothesis.
- Include contradictory and negative evidence.
- Do not treat repeated wording as proof of importance.

Tasks:
1. Propose descriptive codes.
2. Group related observations.
3. Identify possible patterns and counterexamples.
4. Draft candidate insights with source references.
5. List what additional research would distinguish competing explanations.
```

The researcher must review every grouping. AI may cluster by similar words while missing important differences in context.

## 8. Practical Exercise: Create a Synthesis Board

Create a board or document with columns:

1. Raw observations.
2. Codes.
3. Patterns.
4. Counterexamples.
5. Candidate insights.
6. Open questions.

For each candidate insight, include source references, confidence, and what evidence would change your mind.

Then create three JTBD statements and compare them. Do not force all participants into one persona or one job.

## Verification

A reader should be able to trace each major insight to source material and see where interpretation begins. If your synthesis contains only feature requests, return to the stories and investigate the underlying job.

## Key Takeaways

- Preserve raw evidence and source references.
- Patterns need context and counterexamples.
- JTBD describes progress in a situation, not a feature.
- AI can help organize data but can also flatten nuance.

## What's Next?

Next, we will investigate competitors and alternatives—including the option of doing nothing.
