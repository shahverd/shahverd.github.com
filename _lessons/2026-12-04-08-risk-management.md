---
layout: lesson
title: "Risk Management"
description: "Identify, assess, respond to, and monitor project risks, and distinguish risks from issues and assumptions."
course: ai-project-management
lesson: 8
permalink: /courses/ai-project-management/08-risk-management/
---

# Risk Management

## Introduction

Every project plan rests on assumptions, and some of them will turn out to be false. **Risk management** is the practice of finding what might go wrong (or unexpectedly right), deciding what to do about it, and watching for early signs.

Done well, it is a continuous habit that shapes the plan, not a spreadsheet filled in at the start and forgotten. In the architecture course you already produced a risk register for technical risks; this lesson broadens it to the whole project and makes it operational.

## Learning Objectives

- Distinguish risks, issues, assumptions, and dependencies.
- Identify risks using several techniques and categories.
- Assess likelihood and impact, and prioritize.
- Choose risk responses and define triggers and owners.
- Maintain a risk register and review it regularly.
- Use AI to widen the risk search and to challenge assessments.

## 1. Vocabulary

| Term | Meaning | Example |
|---|---|---|
| Risk | An uncertain event that could affect objectives, positively or negatively | Search latency may exceed the target |
| Issue | A risk that has happened, or a current problem | The email provider's EU region is unavailable |
| Assumption | A condition believed true, not confirmed | Pilot customers will provide real data |
| Dependency | Reliance on something outside the work item | Legal review of the privacy policy |

A risk has a **cause**, an **event**, and an **effect**: "Because only one engineer understands the infrastructure code, if they become unavailable, deployments may stall for weeks." Writing risks this way avoids vague entries such as "infrastructure risk."

When a risk occurs, it becomes an issue, handled through issue management and escalation.

## 2. Identifying Risks

Use several lenses, because any single technique misses things.

- **Categories checklist:**
  - Requirements: unclear, volatile, conflicting.
  - Technical: unproven technology, performance, integration, security.
  - Data and privacy: personal data, residency, deletion.
  - People: availability, skills, turnover, bus factor.
  - External: vendors, customers, regulations, partners.
  - Schedule and cost: optimistic estimates, dependencies.
  - Organizational: sponsor changes, competing priorities.
  - Operational: support readiness, incident response.
- **Pre-mortem:** imagine the project has failed; each team member writes the reasons. This surfaces fears that people hesitate to voice.
- **Assumption review:** each assumption in the charter, SRS, and architecture is a candidate risk. "What if it is false?"
- **Architecture risk register and spikes:** carry over unresolved items.
- **Lessons from similar projects.**
- **Interviews** with the team, stakeholders, and operations.

Keep the culture safe: people must be able to name risks without being blamed or told it is negative thinking.

## 3. Assessing Risks

Rate each risk by:

- **Likelihood:** how probable (for example Low < 20%, Medium 20-60%, High > 60%).
- **Impact:** how severe if it occurs (on schedule, cost, quality, reputation, and compliance).
- **Proximity:** when it could occur.
- **Detectability:** how early you would notice.

A simple matrix combines likelihood and impact:

```text
Impact      Low     Medium    High
High        Medium  High      Critical
Medium      Low     Medium    High
Low         Low     Low       Medium
          Low     Medium     High   <- Likelihood
```

Scoring is judgment, not science. Its job is to rank attention. Give extra weight to risks with severe, irreversible consequences (such as data loss or a privacy breach), even if unlikely. For key risks, also estimate the effect in concrete terms (for example "two-week delay to the pilot").

## 4. Responding to Risks

| Response | Meaning | Example |
|---|---|---|
| Avoid | Change the plan to remove the risk | Drop live helpdesk sync from the MVP |
| Mitigate | Reduce likelihood or impact | Run the search spike in sprint 1; add an index design review |
| Transfer | Shift the impact to a third party | Use a managed database with backups and a service agreement |
| Accept | Acknowledge and do nothing now | Accept a minor visual inconsistency in the pilot |
| Contingency | Prepare a plan to execute if it happens | If search is too slow, use a dedicated search engine; budget two weeks |
| Exploit | For positive risks, increase their chance | Early feedback from a pilot customer may enable an additional feature |

For each risk you act on, define:

- **Owner:** the person responsible for monitoring and acting.
- **Mitigation actions** with dates, which should appear in the backlog as real work.
- **Trigger:** the observable sign that the risk is materializing (for example, "p95 search latency exceeds 800 ms in the 50k test").
- **Contingency plan** and its cost.
- **Residual risk:** what remains after mitigation.

Mitigation that is not in the backlog does not happen.

## 5. The Risk Register

| ID | Risk (cause, event, effect) | L | I | Rating | Response | Owner | Trigger | Next review | Status |
|---|---|---|---|---|---|---|---|---|---|
| R-01 | Because search is unproven at 50k items, latency may exceed 1 s, delaying pilot readiness by 2+ weeks | M | H | High | Mitigate: spike in sprint 1; contingency: dedicated search engine | Tech lead | Spike p95 > 800 ms | End of sprint 1 | Open |
| R-02 | Because pilot recruitment is not started, fewer than 5 customers may be available, delaying learning | M | H | High | Mitigate: product owner begins outreach in week 1 | Product owner | < 3 committed by week 8 | Sprint review | Open |
| R-03 | Because infrastructure knowledge sits with one engineer, absence may stall deployments | M | M | Medium | Mitigate: pair on IaC; document runbook | Tech lead | Single reviewer on infra changes | Monthly | Open |
| R-04 | Because deletion must cover backups, compliance may be incomplete at pilot | L | H | Medium | Mitigate: design deletion across stores early | Engineer D | Deletion test fails | Sprint 6 | Open |

Review the register in a short regular slot (for example in sprint planning or a weekly check), retire closed risks, and add new ones. A register not reviewed regularly is decorative.

## 6. Risk-Based Planning

Use the register to shape the plan:

- Move risk-reducing work earlier in the sequence.
- Create spikes and prototypes.
- Add explicit contingency to the schedule or budget for high risks, rather than hiding buffers in estimates.
- Define decision points: "At the end of sprint 2, if the spike fails, we switch to the alternative."
- Align risks with the stakeholder communication: sponsors should hear about top risks and the decisions they may have to take.

## 7. Common Pitfalls

| Pitfall | Remedy |
|---|---|
| A long list of generic risks ("scope creep", "resource shortage") | Write specific cause-event-effect risks |
| No owners | Assign a named owner for every active risk |
| Risks never revisited | Review on a cadence tied to the sprint |
| Mitigation not scheduled | Turn mitigation actions into backlog items |
| Only technical risks | Include people, external, data, and organizational risks |
| Optimism: "it will be fine" | Run a pre-mortem; ask the pessimist |
| Hiding risks from the sponsor | Report top risks and decisions needed |

## 8. Using AI in Risk Management

AI is useful for widening your search with checklists, pre-mortem prompts, and challenge. It lacks knowledge of your specific context, so its list is generic until you provide details, and its likelihood ratings are not data.

```text
Act as a project risk analyst running a pre-mortem.

Context:
- Charter, scope, timeline, and team: [paste]
- Architecture summary, risks, and open questions: [paste]
- Assumptions log: [paste]
- Existing risk register: [paste]

Imagine it is the pilot date and the project has failed or is
badly late.

Tasks:
1. List the most plausible reasons, grouped by category, not already
   in the register. Write each as cause, event, effect.
2. For each assumption in the log, state what happens if it is
   false and which existing risk covers it.
3. Identify existing risks whose ratings look too optimistic or too
   pessimistic and explain why.
4. For the five highest risks, suggest early-warning triggers and
   mitigation actions that could be backlog items.

Do not invent facts about the team or customers. Mark likelihood
ratings as judgments for the team to discuss.
```

Treat the response as input to a team discussion. Add only the risks that are plausible in your context, with owners and triggers.

## 9. Practical Exercise

For SignalDesk (or your own project):

1. Hold (or simulate) a pre-mortem and list at least 15 candidate risks across at least five categories.
2. Write each retained risk as cause, event, effect.
3. Rate likelihood and impact, and rank.
4. Define responses, owners, triggers, and contingency for the top eight risks.
5. Add the mitigation actions to the backlog with WBS IDs.
6. Merge the architecture risk register into the project register.
7. Run the AI pre-mortem prompt and add the risks that you judge relevant.
8. Define the review cadence and the escalation thresholds to the sponsor.

## Verification

You are ready to continue when:

- Risks are specific (cause, event, effect) and owned.
- The top risks have triggers, responses, and contingency plans.
- Mitigation work is in the backlog.
- The register includes non-technical risks and links to assumptions.
- A regular review cadence exists.

## Key Takeaways

- Risk management is continuous, and starts from assumptions.
- Write specific risks, rank them, and give each active one an owner and a trigger.
- Mitigation must become scheduled work.
- AI widens the search and challenges ratings, but your context decides what is real.

## What's Next?

Once the project is underway, the question becomes: how is it actually going? Next, we look at progress tracking with metrics that inform decisions.
