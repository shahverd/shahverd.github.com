---
layout: lesson
title: "Progress Tracking and Metrics"
description: "Measure progress with outcome-oriented, flow-based, and quality metrics, avoid vanity metrics, and use data to trigger decisions."
course: ai-project-management
lesson: 9
permalink: /courses/ai-project-management/09-progress-tracking-and-metrics/
---

# Progress Tracking and Metrics

## Introduction

The only reliable measure of progress in software is **working software that meets its acceptance criteria**. Percent complete, hours spent, and tickets closed are weak proxies. Yet projects need visibility: sponsors want to know whether the plan is on track, and teams need to notice drift early.

Good tracking answers three questions: *Where are we against the goal? How fast are we really moving? What is likely to happen next?* Its purpose is to prompt decisions, not to produce reports.

## Learning Objectives

- Choose metrics that reflect real progress and support decisions.
- Use burn-up charts, cumulative flow, cycle time, and throughput.
- Track quality, risk, and outcome measures alongside delivery.
- Recognize vanity metrics and the dangers of metric gaming.
- Define thresholds and triggers that connect data to action.
- Use AI to analyze and summarize data without misusing it on individuals.

## 1. Measure What Matters

Organize metrics along four dimensions:

| Dimension | Question | Examples |
|---|---|---|
| Delivery / progress | Are we delivering the planned scope? | Scope completed vs. total (burn-up), milestone status, sprint goal achievement |
| Flow / predictability | How smoothly does work move? | Cycle time, throughput, work in progress, blocked time |
| Quality | Is what we deliver good? | Escaped defects, test pass rate, failed deployments, rework |
| Outcome / value | Are we achieving the product goals? | Pilot activation, usage, customer feedback, time saved |

Do not rely on one dimension. A team can have excellent throughput and poor quality, or good delivery and no customer value.

## 2. Progress Against Scope: Burn-Up

A **burn-up chart** plots completed work over time against the total scope. It shows both progress and scope change.

```text
Work
 ^                         ____ total scope (grows when added)
 |                  ______/
 |            _____/
 |        .  /          . completed
 |     . /  .      .
 |  .  /  .
 +-----------------------------> sprints
```

Compared with a burn-down, a burn-up makes scope growth visible rather than hiding it in a falling line. The gap between the lines shows what remains. Extrapolating the completed line with a range (from the slowest and fastest recent sprints) gives a forecast range for completion.

Count **done** work only: items that meet the Definition of Done. Partial credit ("80% done") inflates progress and hides risk.

## 3. Flow Metrics

| Metric | Meaning | Use |
|---|---|---|
| Cycle time | Time from starting an item to finishing it | Predictability; find delays |
| Lead time | Time from request to delivery | Customer-perceived responsiveness |
| Throughput | Items completed per period | Forecasting |
| Work in progress (WIP) | Items started but not finished | Excess WIP means slow flow and context switching |
| Work item age | How long items in progress have been open | Early warning for stuck work |
| Blocked time | Time waiting on dependencies or decisions | Reveals systemic impediments |

Use distributions, not only averages: "85% of items finish within 6 days" is more useful than "average 4 days". Look at the aging of in-progress items in daily conversation: the oldest one is usually the one to talk about.

## 4. Velocity, Used Properly

Velocity (story points completed per sprint) is a planning aid for one team. Use it to forecast, using a range from recent sprints.

Do not:

- Compare velocity across teams.
- Set velocity targets.
- Link it to performance reviews.

Each of these encourages inflation of estimates, shortcuts on quality, and loss of trust. If velocity is useless for decisions, use throughput of items instead.

## 5. Quality and Technical Health

Track signals that reveal accumulating problems:

- **Escaped defects:** bugs found after release, by severity.
- **Defect age and trend.**
- **Build and test health:** failing builds, flaky tests, test coverage trends (as a signal, not a target).
- **Deployment metrics:** frequency, failure rate, time to restore (these relate to delivery performance).
- **Technical debt indicators:** items logged, areas with repeated defects, review time.
- **Operational readiness:** monitoring in place, restore tested, runbook complete.

Coverage or defect counts alone can be gamed; interpret in context.

## 6. Outcome and Learning Metrics

For SignalDesk, the charter defined success criteria for the pilot. Track them from the moment data exists:

- Number of pilot workspaces onboarded and active.
- Proportion that import real feedback within the first week.
- Number of decision summaries produced and shared.
- Qualitative feedback and observed time saved.
- Answers to the learning questions the pilot must address.

These show whether the project is delivering the intended value, which on-time delivery does not guarantee.

## 7. Risks and Decisions in Tracking

Include in every report:

- Top risks, with changes since the last report and triggers hit.
- Open issues and impediments.
- Decisions needed, who owns them, and by when.
- Scope changes since the baseline.

Tracking without risk and decision information creates a false sense of calm.

## 8. Thresholds and Triggers

Define in advance what data should cause what action. This turns metrics from decoration into control.

| Signal | Threshold (illustrative) | Action |
|---|---|---|
| Forecast pilot date at 85% confidence slips beyond target | By more than 2 weeks | Escalate to sponsor with options |
| Sprint goal missed | Two sprints in a row | Review planning, scope, and impediments in the retrospective |
| Work item age | > 2x median cycle time | Discuss at the daily meeting; swarm or split |
| Escaped Severity-1 defect | Any | Incident review; add regression test |
| Risk trigger reached | Per register | Execute contingency or escalate |
| WIP | Above the agreed limit | Finish before starting |

Agree on thresholds with the sponsor so that escalation is routine, not a confession.

## 9. Pitfalls

| Pitfall | Effect | Remedy |
|---|---|---|
| Vanity metrics (lines of code, tickets closed, hours logged) | Reward activity, not value | Choose outcome-oriented measures |
| Measuring individuals | Gaming, fear, loss of collaboration | Measure team-level flow |
| Watermelon status (green outside, red inside) | Sponsors surprised late | Report honestly, with evidence and triggers |
| Too many metrics | Noise | Keep a few that drive decisions |
| Targets on measures (Goodhart's law) | The measure stops being useful | Use as signals; look at several together |
| Counting partial work | False progress | Count only done work |
| Status meetings as the main tracking | Time lost | Make data visible on the board and dashboard |

## 10. Using AI With Project Data

AI can summarize sprint data, notice trends, draft report text, and explain charts to non-technical readers. It must be given real data and must not be used to score individuals.

```text
Act as a delivery analyst preparing a progress report.

Data (team-level only):
- Sprint results: planned vs. completed items, sprint goal met or not
- Burn-up data: scope and completed by sprint
- Cycle times for completed items; current work items with age
- Escaped defects and build/deployment health
- Risk register changes and issues

Tasks:
1. Summarize progress against milestones and the forecast range,
   explaining how it was derived.
2. Identify trends and anomalies (for example growing cycle time,
   rising WIP, scope growth).
3. Highlight items that need a decision, and by whom.
4. Suggest three questions the team should discuss in the next
   retrospective.

Rules: use only the data provided; show calculations; do not
evaluate individuals; do not hide bad news; mark any inference.
```

Check the numbers against the source. AI summaries are fluent, so an error can pass unnoticed. Review the draft before it goes to stakeholders, and make sure the team sees the same data.

## 11. Practical Exercise

For SignalDesk (or your own project):

1. Select a set of 8-10 metrics across the four dimensions, each with the decision it supports.
2. Define Definition of Done-based counting rules.
3. Create a tracking sheet or dashboard with a burn-up chart, a cycle time distribution, WIP, and risk and decision summary (sample or simulated data is acceptable, labeled as such).
4. Define thresholds and triggers with actions, and agree them with the sponsor or mark as pending.
5. Draft a one-page progress report using the template: summary, milestone status, forecast with confidence, risks, decisions needed, quality, outcomes.
6. Use the AI prompt on sample data and verify its calculations.

## Verification

You are ready to continue when:

- Every metric has a purpose and an associated decision.
- Progress counts only done work, and scope change is visible.
- Thresholds link data to actions.
- Reports include risks, decisions, and honest forecasts.
- No individual-level performance data is used.

## Key Takeaways

- Working software is the primary measure of progress; count only what is done.
- Combine delivery, flow, quality, and outcome metrics.
- Use velocity only for forecasting, and avoid targets that invite gaming.
- AI can summarize data, but humans must verify and own the message.

## What's Next?

Tracking is only valuable if the right people understand it. Next, we look at stakeholder communication: analysis, planning, reporting, and handling bad news and conflict.
