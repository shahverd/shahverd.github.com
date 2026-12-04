---
layout: lesson
title: "Capstone: Produce the Operations and Improvement Plan"
description: "Assemble the SignalDesk Operations and Improvement Plan, rehearse operations end to end, assess operational readiness for the pilot, and commit to a 90-day improvement roadmap."
course: ai-driven-software-operations
lesson: 10
permalink: /courses/ai-driven-software-operations/10-operations-and-improvement-plan-capstone/
---

# Capstone: Produce the Operations and Improvement Plan

## Introduction

You have built the parts: an ownership model and readiness review, service level objectives and an error budget policy, an observability design, logging, metrics, and tracing standards, performance baselines and alerts, an incident management process with runbooks, a blameless postmortem practice, guardrails for AI-assisted troubleshooting, and a continuous improvement process. The capstone assembles them into an **Operations and Improvement Plan:** a documented, rehearsed way of running SignalDesk that shows how the team knows the service is healthy, what it does when it is not, and how it will get better.

It also applies the plan to the pilot launch and produces a final **operational readiness assessment** and a **90-day roadmap.**

## Learning Objectives

- Assemble a coherent, documented operations and improvement plan.
- Check the plan for consistency across objectives, telemetry, alerts, runbooks, and ownership.
- Rehearse operations end to end, including detection, incident response, and recovery.
- Assess operational readiness against explicit criteria and report honestly.
- Define a prioritized 90-day improvement roadmap.
- Use AI for independent review without delegating decisions.
- Close the loop back to product, architecture, and the other courses.

## 1. Plan Package Structure

Keep the plan short enough to be read, with detail linked from the repository and the operations workspace. Suggested structure:

| Section | Content | Lesson |
|---|---|---|
| 1. Purpose and scope | Service, components, audiences, environments | 1 |
| 2. Ownership and service catalog | Owners, on-call, decision rights, contacts, catalog entries | 1 |
| 3. Operational baseline and readiness review | Inputs from earlier courses, status by area, gaps | 1 |
| 4. Reliability objectives | SLIs, SLOs, error budgets, error budget policy, degraded modes | 2 |
| 5. Observability design | Plan, correlation, instrumentation backlog, data protection, telemetry budget | 3 |
| 6. Telemetry standards | Log schema, metric conventions, trace and sampling rules | 4 |
| 7. Performance and capacity | Baselines, limits, projections, load test results | 5 |
| 8. Dashboards and alerts | Dashboard inventory, burn-rate alerts, synthetic checks, alert health measures | 5 |
| 9. Incident management | Severity levels, on-call, roles, lifecycle, communication templates | 6 |
| 10. Runbooks | Index with owners, review dates, and exercise results | 6 |
| 11. Learning from incidents | Postmortem criteria and template, incident register, action tracking | 7 |
| 12. AI-assisted operations | Guardrails, approved tools, redaction, prompt library, automation limits, evaluation | 8 |
| 13. Continuous improvement | Review cadence, backlog, prioritization, toil, game days, capacity and cost planning | 9 |
| 14. Security operations interface | Security logging and alerts, playbooks, open findings and exceptions | Security course |
| 15. Risks and limitations | Known weaknesses and unknowns | All |
| 16. 90-day roadmap | Prioritized improvements with owners and dates | 9 |
| Appendices | Dashboards, alert definitions, runbooks, drill records, ADRs | |

Store the plan in the documentation set under an operations section, using the metadata, ownership, and review checks from the documentation course. Reference artifacts by link rather than copying them.

## 2. Consistency Checks

Inconsistencies hide between sections. Check at least:

1. **Objectives to data.** Every SLI is computed from telemetry that exists and has been verified; none depends on an unmeasured signal.
2. **Objectives to alerts.** Every SLO has burn-rate alerts, and every page maps to an SLO or a named symptom.
3. **Alerts to runbooks and owners.** Every page has an owner, a severity, and a runbook link, and the runbook was exercised.
4. **Runbooks to reality.** Commands, dashboards, and links in runbooks work; access exists for the people on call.
5. **Ownership.** Every component, alert, dashboard, and runbook has a current owner; on-call has a backup.
6. **Degraded modes.** Each documented degraded behavior and feature switch works, and the SLOs reflect it.
7. **Telemetry and privacy.** Logs and traces contain no secrets or customer content; retention matches commitments.
8. **Incident process.** Severity levels, roles, and communication templates match the tools and the people who are actually available.
9. **Delivery and security links.** Rollback procedures, deployment records, release markers, security alerts, and playbooks from earlier courses are integrated and reachable from the dashboards and runbooks.
10. **Cost and capacity.** Budgets, limits, and projections match the expected pilot load and the telemetry volume.
11. **Documentation.** The architecture documents, developer guide, and customer-facing statements match what runs.

Record each check and its result with evidence (a query, a test, a screenshot, a link). Fix what fails.

## 3. Rehearse Operations End to End

A plan that has never been exercised is a hope. Run a **production-like rehearsal** in staging, ideally with realistic traffic and the on-call roster that will serve in the pilot.

| Rehearsal | What it proves |
|---|---|
| **Detection test:** inject a fault that breaks imports | The right alert fires within the target time, reaches the right person, and links to a useful runbook |
| **Incident drill (SEV2):** full response with roles, channel, scribe, updates | Roles, communication, and mitigation work under time pressure |
| **Provider outage game day** | Degraded mode keeps imports going; summaries resume afterwards without loss |
| **Bad release and rollback** | Deployment verification, rollback, and release markers support recovery within the measured time |
| **Queue poison message or backlog** | The team can find, isolate, and drain it; alerts reflect queue age |
| **Database saturation or slow migration** | Dashboards show it; the runbook leads to mitigation |
| **Backup restore** | Recovery time and data loss window are known and acceptable |
| **Credential rotation and expiry** | No outage; alerts exist for expiry |
| **Telemetry failure** | Missing-data alerts fire; the team can still operate |
| **AI-assisted troubleshooting exercise** with a misleading symptom | Guardrails are followed; the team detects wrong suggestions |
| **Security tabletop** (suspected cross-tenant exposure) | Operational and security responders work together |
| **Postmortem practice** | The team produces a blameless postmortem with actions |

Record, for each: time to detect, time to mitigate, what went wrong, and what changed as a result. Surprises are the point; each is a defect found cheaply.

## 4. Assess Operational Readiness for the Pilot

Apply the plan to the real launch. Gather evidence for explicit criteria:

| Criterion | Evidence |
|---|---|
| SLOs defined, measured, and visible on a dashboard | SLO dashboard with live data |
| Burn-rate and symptom alerts tested end to end | Alert test records |
| On-call roster staffed, trained, with working paging and access | Schedule, shadow-shift records, access test |
| Runbooks exist for the top failure scenarios and were exercised | Runbook index with drill dates |
| Rollback and feature switch practiced | Drill records with durations |
| Backups restored within the recovery objective | Restore test record |
| Capacity adequate for the expected pilot load, with limits known | Load test results, projections |
| Telemetry complete, redacted, and within budget | Telemetry review, redaction tests |
| Incident process and communication templates ready; status page working | Drill record, template, status page test |
| Security operations interface in place | Security alerts, playbooks, exercise record |
| Support path for customers defined | Support process and contacts |
| Cost within budget, with alerts | Cost estimate, budget settings |
| Known gaps and risks recorded with owners | Gap list |

Mark each criterion **met, not met, or met with accepted risk,** with evidence and, for exceptions, the person who accepted the risk.

## 5. The Operational Readiness Assessment

Produce a short assessment (one to two pages) for the decision-makers:

```text
Operational readiness: SignalDesk pilot launch

Recommendation: [Ready / Ready with conditions / Not ready]

Reliability objectives: [SLOs, current performance, budget status]
Criteria status: [table: criterion, status, evidence]
Rehearsal findings: [what went wrong and what was fixed]
Detection and response: [time to detect and mitigate in drills; on-call
                        arrangements; escalation]
Recovery: [rollback, restore, and feature switch durations]
Capacity and cost: [limits, projections, budgets]
Open gaps: [by severity, with owners and dates]
Residual risks: [what could still go wrong; likelihood, impact,
                mitigation, owner]
Not covered / limitations: [explicit]
Conditions for launch: [if any]
Support and escalation during the pilot: [who watches, hours, how
                                         customers reach us]
First review: [date]
```

State what is **not** covered: for example, behavior under loads beyond the tested level, a regional outage, a restore of the largest dataset, or a prolonged provider failure. A report that lists only successes invites false confidence. The recommendation is yours; the **launch decision** belongs to the accountable stakeholder, who deserves an honest picture.

## 6. The 90-Day Improvement Roadmap

Turn the gap list and the improvement backlog into a roadmap the team can commit to:

| Horizon | Focus | Examples |
|---|---|---|
| **Before launch** | Close "not met" criteria and critical gaps | Missing alerts, an untested rollback, an unredacted log field |
| **First 30 days** | Learn from real traffic | Tune alerts after real pages; review the first SLO data; adjust targets; first monthly review; first postmortem |
| **Days 31 to 60** | Reduce the biggest risks and toil | Top toil item eliminated; fallback for provider failure; per-tenant limits; additional runbooks |
| **Days 61 to 90** | Strengthen and scale | Larger game day, capacity review, cost optimization, SLO and policy review, quarterly summary to product |

For each item: the outcome, the owner, the date, the expected benefit (risk, error budget, toil hours), and how success will be verified. Limit the roadmap to what the team can do alongside its other work, using the reserved improvement capacity. A short roadmap that gets done beats a long one that does not.

## 7. Independent Review With AI

Obtain a skeptical outside view of the plan and assessment, and verify its findings against the real artifacts.

```text
Act as an independent reliability and operations auditor.

Inputs:
- The Operations and Improvement Plan: [paste]
- SLO definitions, telemetry plan, and alert definitions: [paste]
- Runbook index and incident process: [paste]
- Rehearsal records and the readiness assessment: [paste]
- Capacity, cost, and performance data: [paste]
- Delivery pipeline and security assessment summaries: [paste]

Tasks:
1. Identify user-impacting failures that would not be detected by the
   current SLIs, alerts, or synthetic checks.
2. Identify alerts with no owner or runbook, and runbooks with
   untested steps.
3. Identify single points of failure in systems, tools, and people
   (for example, the on-call person, one dashboard, one credential).
4. Identify claims in the assessment that the evidence does not
   support, and evidence that was overlooked.
5. Identify places where telemetry could contain sensitive data.
6. Identify inconsistencies between objectives, alerts, runbooks,
   ownership, and the rehearsal results.
7. List important failure scenarios that were not rehearsed and are
   not listed as limitations.
8. List the five questions the decision-maker should ask.

Do not invent evidence. Separate findings from suspicions.
```

For every finding, check the actual artifacts. Fix the real ones, log what you accept, and note where the model was wrong. If possible, ask a human from another team to run a short, unannounced drill; surprises show gaps that a prepared team does not.

## 8. Pre-Mortem

Before recommending launch, imagine it is six weeks after launch and a serious operational failure has occurred. Write the three most plausible stories, for example:

- A slow memory leak in the worker causes a silent drop in import throughput over several days; no SLO alert fires because the success ratio stays high while completion times creep up.
- The only person who understands the provider integration is unreachable during a rate-limit incident; the runbook assumes access they alone have.
- Telemetry costs grow tenfold after a verbose logging change; the budget alert goes to an unmonitored mailbox, and the provider suspends the account.

For each: which gap does it come from, which alert, runbook, review, or rehearsal would have caught it, and does it exist? Add the missing control or record it as an accepted risk. These stories often reveal dependencies on specific people, which are among the most common operational risks.

## 9. Close the Loop Across the Series

The Operations and Improvement Plan is the last artifact of the series for SignalDesk, and it feeds back to the first:

- **Product Discovery and Requirements:** real usage, failure patterns, and support questions refine the problem understanding, the vision, and the non-functional requirements.
- **Architecture:** recurring incident themes and capacity limits drive architecture decisions and ADRs.
- **Project Management:** the improvement roadmap, the reserved capacity, and the error budget policy become part of planning and risk management.
- **Development and Quality:** escaped defects, incidents, and toil guide refactoring and testing priorities.
- **Documentation:** runbooks, postmortems, and the service catalog are part of the maintained documentation set.
- **Delivery:** deployment-related incidents improve the pipeline, verification, and rollback.
- **Security:** operational signals and incidents update the threat model and assessment.

Record the open items you are carrying forward, each with an owner, and set the date of the first quarterly review. The cycle continues: the team observes, learns, and decides what to build next.

## 10. Capstone Acceptance Criteria

Your capstone is complete when:

- The plan covers every section above, concisely, and is stored with the documentation.
- Ownership, on-call, and decision rights are named, with backups.
- SLIs, SLOs, error budgets, and the error budget policy are defined, measured, and agreed by product and engineering.
- Telemetry follows the standards, carries correlation context, contains no sensitive data, and stays within budget.
- Dashboards and alerts are tied to SLOs and symptoms, tested end to end, and each page has an owner and a runbook.
- The incident process, roles, severity levels, and communication templates exist and were exercised.
- Runbooks exist for the top failure scenarios and were tried in drills.
- A blameless postmortem process and an incident register exist, with tracked actions.
- Guardrails for AI-assisted operations exist and were exercised, including a misleading-symptom test.
- The improvement process has a cadence, a ranked backlog, reserved capacity, and a 90-day roadmap.
- Consistency checks, rehearsals, an independent AI review, and a pre-mortem were completed, and findings resolved or logged.
- An operational readiness assessment states limitations and residual risks, with a recommendation and a recorded launch decision.

## 11. Final Reflection

1. Which part of operating the service surprised you most when you rehearsed it?
2. Where did AI help you notice a problem or form a good hypothesis, and where did it offer a confident but wrong explanation?
3. Which alert or runbook proved least useful when you tested it, and what did you change?
4. Which SLO changed your team's decisions most, and why?
5. Which part of the system would you least want to be on call for today, and what would improve that?
6. Where does the system depend on one person, and how will you reduce that?
7. What did operating the service teach you that should change the product, the architecture, or the way you build?
8. Looking back over the whole series, which practice would you adopt first on your next project?

## Key Takeaways

- A good operations plan is a documented, rehearsed way of knowing, responding, and improving, not a promise of zero incidents.
- Check the parts against each other; gaps hide between objectives, telemetry, alerts, runbooks, and people.
- Rehearse detection, response, and recovery; untested procedures are hopes.
- Assess readiness against explicit criteria, and report limitations and residual risk.
- A short, owned 90-day roadmap turns lessons into improvements.
- AI drafts, summarizes, reviews, and suggests; accountable people decide and act.

## What's Next?

The AI-Driven Software Operations course is complete, and with it the AI-Native Software Engineering series: from discovering the right product, through requirements, architecture, project management, development, quality, documentation, delivery, and security, to running and improving the system in production. The work is a loop and not a line. Take what operation has taught you, return to the questions of product discovery with real evidence, and begin the next cycle with a clearer view of what users need and what your system can reliably deliver.
