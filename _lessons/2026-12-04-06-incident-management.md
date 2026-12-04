---
layout: lesson
title: "Incident Management"
description: "Handle incidents calmly and effectively: definitions and severity levels, on-call practice, incident roles, the response lifecycle, communication with users and stakeholders, runbooks, and rehearsal."
course: ai-driven-software-operations
lesson: 6
permalink: /courses/ai-driven-software-operations/06-incident-management/
---

# Incident Management

## Introduction

It is 02:10. An alert pages the on-call engineer: the import SLO is burning at fifty times the sustainable rate. Imports from every customer are failing. Within minutes, three more people join the chat. Each starts investigating something different. Nobody is talking to customers. Someone restarts the worker, which clears the evidence. An hour passes before anyone writes down what has been tried.

Most of the damage in incidents comes not from the original fault but from confusion. Incident management is the discipline that turns a crowd of capable people into a coordinated response. It is a skill that must be designed and practiced before it is needed.

## Learning Objectives

- Define incidents and severity levels for your service.
- Set up on-call arrangements that are sustainable.
- Describe incident roles and the response lifecycle.
- Prioritize mitigation over diagnosis, and know common mitigations.
- Communicate clearly with users, stakeholders, and responders during an incident.
- Write and maintain runbooks.
- Rehearse incident response, and use AI to support it safely.

## 1. What Is an Incident?

An **incident** is an event that disrupts or threatens to disrupt a service in a way that needs a coordinated response. Not every alert is an incident, and not every incident starts with an alert: a customer email can start one.

Declare incidents early and with a low bar. The cost of declaring one that turns out to be minor is small; the cost of an undeclared one that grows is large. The declaration activates the process: roles, a channel, a timeline.

Use **severity levels** to set the response in proportion. Define them in terms of user impact, in writing, and in advance (illustrative):

| Severity | Description | Examples | Response |
|---|---|---|---|
| **SEV1** | Critical: major loss of service or data, security breach, or all customers affected | Imports fail for all customers; suspected cross-tenant data exposure | Page immediately at any hour; incident commander; executive notification; frequent updates |
| **SEV2** | Significant: a core feature degraded for many customers | Summaries unavailable; imports delayed by hours | Page; incident commander; regular updates |
| **SEV3** | Moderate: limited impact or a workaround exists | One customer's import failing; slow exports | Handle in working hours; ticket |
| **SEV4** | Minor: little or no user impact | A cosmetic defect; an internal tool failing | Backlog |

Severity can be raised or lowered as facts emerge. When in doubt, choose the higher level and downgrade later.

## 2. On-Call

Someone must be reachable to respond. A sustainable on-call practice is part of the design, not an afterthought.

- **A schedule with a primary and a backup,** and clear handover at each change.
- **Reasonable load:** a rotation among enough people (many teams find a rotation of fewer than five or six too heavy), with compensation or time off in lieu for out-of-hours work.
- **Training before the first shift:** access to systems, a walkthrough of dashboards and runbooks, and a shadow shift.
- **Tools that work:** the paging system tested, with escalation if the primary does not respond within a few minutes.
- **Access that is safe:** the on-call person can do what incidents require (view data, roll back, toggle flags) through audited, least-privilege access, without sharing credentials.
- **Metrics:** pages per shift, out-of-hours interruptions, and time to acknowledge. If the load is high, fix the system, not the people.
- **Permission to escalate:** no one should feel foolish for calling for help early.

A team too small for a safe rotation should be honest about the level of service it can offer and should reduce risk: simpler architecture, stricter release rules, and a looser, clearly communicated response commitment, rather than overloading one person.

## 3. Roles

Even in a small team, separate the roles, though one person may hold more than one in minor incidents. For serious incidents, assign them explicitly at the start.

| Role | Responsibility |
|---|---|
| **Incident commander (IC)** | Owns the response. Coordinates, sets priorities, makes or delegates decisions, keeps people focused. Does **not** debug. |
| **Operations lead / responders** | Investigate and apply mitigations, as directed by the IC. |
| **Communications lead** | Writes updates for users and stakeholders; keeps the status page and support informed. |
| **Scribe** | Maintains the timeline: what was observed, decided, and done, with times. |
| **Subject-matter experts** | Called in for specific knowledge (database, provider, security). |
| **Executive or business contact** | Informed on serious incidents; decides on business trade-offs. |

The IC's authority is **temporary and functional;** during the incident, the IC's direction is followed even by more senior people, who may take over only by explicitly handing the role. If the person who found the problem is also the best debugger, someone else takes command so that the debugger can concentrate.

## 4. The Response Lifecycle

```text
Detect -> Triage and declare -> Mitigate -> Resolve -> Review
              |                    |
          Communicate throughout (updates, timeline)
```

**Detect.** Through alerts, synthetic checks, or reports. Measure time to detect: it tells you about your monitoring.

**Triage and declare.** Assess impact: who is affected, how badly, since when? Choose severity, open an incident channel, name the IC, and announce it.

**Mitigate first, diagnose second.** The priority is to stop the harm to users, not to understand the cause. Often the fastest way to restore service is not to fix the underlying fault. Common mitigations:

| Mitigation | When it helps |
|---|---|
| **Roll back** the latest release | A change correlates with the start (the delivery course's rollback) |
| **Disable a feature** with a flag | One feature is failing; for SignalDesk, switch off AI summaries so imports continue |
| **Scale or restart** a component | Saturation or a stuck process, if you have captured evidence first |
| **Fail over or route around** | A failed instance or zone |
| **Rate limit or block** traffic | Abuse or one tenant overloading the system |
| **Drain and pause** queues | Stop a poison message from repeating |
| **Revert a configuration** change | A configuration change correlates with the start |
| **Switch to a degraded mode** | A dependency is down (lesson 2) |
| **Contain** | In a security incident, revoke credentials or isolate a service |

Before any mitigation: **say what you are about to do and why, check that it is reversible or the risk is understood, and record it.** Capture evidence (logs, a snapshot, the current state) before actions that destroy it, such as restarting a process.

**Resolve.** Confirm the mitigation worked using the same signals that detected the problem: SLIs back within objective, synthetic checks passing. Watch for recurrence. Declare the incident resolved and move to the review.

**Review.** Hold a blameless post-incident review (lesson 7). The incident is not finished until its lessons are recorded and its actions are tracked.

## 5. Running the Incident

Practices that keep the response orderly:

- **One channel, one thread of truth.** All discussion happens in the incident channel, not in side conversations. Pin the current status, the hypotheses, and who is doing what.
- **Regular check-ins** (for example, every 15 or 30 minutes for a SEV1): the IC asks what is known, what is being tried, and what is needed.
- **Name tasks and owners.** "Dana is checking provider status; Lee is preparing a rollback."
- **Time-box investigations.** If a hypothesis has not paid off in a set time, move on or escalate.
- **Avoid parallel changes** that confuse the picture. Change one thing at a time where possible.
- **Hand off deliberately** during long incidents: the outgoing IC briefs the new one; people rest. Tired responders make mistakes.
- **Keep calm and kind.** Blame and panic slow people down. The IC models the tone.
- **Do not run unreviewed commands.** In a high-pressure moment, the risk of a harmful fix is real; read, understand, and have a second person check commands that change production.
- **Write things down as you go,** so the timeline exists when memories fade.

## 6. Communication

Silence during an incident erodes trust faster than the incident itself. Plan communication in advance.

**Audiences**

- **Responders:** the incident channel.
- **Internal stakeholders:** management, support, sales; a brief, regular summary.
- **Customers:** the status page and direct messages for affected accounts.
- **Authorities and customers with contractual obligations** in cases of data breach: through the process agreed with legal and security (the security course).

**Customer updates should be:**

- **Prompt:** acknowledge soon after detection, even before you know the cause ("We are investigating failures in imports").
- **Regular:** at the cadence you promised, even when there is no news ("No change; next update at 03:00").
- **Plain:** describe impact in terms of what users experience, not internal components.
- **Honest:** do not speculate on causes, over-promise on timing, or minimize.
- **Complete at the end:** a resolution message, and later a summary of what happened and what is changing.

A template helps:

```text
Status: Investigating / Identified / Monitoring / Resolved
Impact: [what users experience, who is affected]
What we know: [facts only]
What we are doing: [current action]
Next update: [time]
```

Do not disclose sensitive details (such as security vulnerabilities still open or other customers' information) in public updates.

## 7. Runbooks

A **runbook** is a procedure for diagnosing and handling a known situation. At 03:00, a tired person should be able to follow it without prior knowledge.

A useful runbook contains:

- **Title and the alert or symptom it covers,** and the owner and last-reviewed date.
- **Impact and urgency:** who is affected and how severe.
- **Quick checks:** dashboards and queries to confirm the problem (with links).
- **Diagnosis steps:** a short decision tree, from most to least likely cause.
- **Mitigations:** exact steps and commands, with expected results, risks, and how to undo each.
- **Escalation:** who to call, when, and how.
- **Verification:** how to confirm recovery.
- **Related runbooks and history:** previous incidents.

Keep runbooks **short, current, and tested.** Link them from alerts. Review them after every incident that used one, and after changes to the system. Aim to **automate** steps that are mechanical (a runbook full of copy-paste commands is a script waiting to be written), while keeping human approval for risky actions.

Start with the runbooks for the most likely and most damaging failures: stuck or failing imports, provider outage or rate limiting, database saturation, queue backlog, failed deployment, expired certificate, suspected data exposure.

## 8. Rehearse

Teams perform in incidents as they have practiced. Build practice into the routine:

- **Tabletop exercises:** talk through a scenario around a table ("imports have been failing for an hour and a customer is posting on social media"); find gaps in roles, tools, and communication.
- **Game days:** deliberately cause a controlled failure in a safe environment or, when mature, in production with safeguards, and respond as if real (lesson 9).
- **Shadowing and reverse shadowing:** new responders watch, then lead with a mentor watching.
- **Test the tools:** paging, access, dashboards, status page, and rollback.

Record what each rehearsal showed, and fix the gaps.

## 9. Using AI During and After Incidents

AI can help the response, within firm limits: it supports people; it does not command.

**Good uses**

- Summarizing the incident channel for newcomers ("what has happened so far?").
- Drafting customer updates from the facts the IC supplies, for human review before sending.
- Keeping a running timeline from the chat.
- Searching runbooks and past incidents for similar situations.
- Proposing hypotheses and read-only checks from redacted evidence (lesson 8).

**Risky uses**

- Running commands or changes directly on production without review.
- Acting on a confident diagnosis without verification.
- Sending external communication unreviewed.
- Pasting sensitive logs into unapproved tools.

```text
Act as an incident scribe and communications assistant. You support
the incident commander; you do not make decisions.

Inputs:
- The incident channel messages so far (redacted): [paste]
- Severity, affected components, and known customer impact: [paste]
- Our status update template: [paste]

Tasks:
1. Produce a timeline: time, event, source.
2. Summarize in five lines: what is known, what is unknown, what is
   being done, who is doing it, and what decisions are pending.
3. Draft a customer-facing update using only confirmed facts and the
   template; plain language, no speculation, no internal names.
4. List actions that were mentioned but have no owner.

Mark anything uncertain. Do not invent facts, times, or causes.
```

The IC reads every draft before it goes out. A model that fills a gap with a plausible detail ("a database issue") can create a public statement that later proves false.

## 10. Practical Exercise

For SignalDesk (or your project):

1. Define severity levels in terms of user impact, and the response required at each.
2. Write the on-call arrangement: rotation, escalation, tools, access, and handover; check that the load is sustainable.
3. Define incident roles and write a one-page incident guide: declare, assign, channel, cadence, mitigation checklist, communication, handoff.
4. Create customer update templates and a status page process.
5. Write three runbooks for the most likely failures (stuck imports, provider outage, failed deployment), each with quick checks, mitigations, and verification.
6. Run a one-hour tabletop on a SEV2 scenario with a timer and a scribe; record the gaps.
7. Run the AI scribe prompt on your tabletop transcript, and compare its timeline with the scribe's.
8. Update the guide, runbooks, and tooling based on the findings.

## Verification

You are ready to continue when:

- Severity levels are defined by user impact, and the team agrees on them.
- On call has a schedule, escalation, tested paging, and safe access.
- Roles are named, and the incident commander does not debug.
- Mitigations (rollback, feature switch, drain) are documented and practiced.
- Update templates exist, and a person approves every external message.
- Runbooks exist for the likeliest failures, linked from alerts, and were tried in an exercise.
- A rehearsal found and fixed at least one gap.

## Key Takeaways

- Declare incidents early, and size the response by severity defined in terms of user impact.
- Separate the roles: the incident commander coordinates, others investigate, communicate, and record.
- Mitigate first and diagnose second; preserve evidence and make one reversible change at a time.
- Communicate promptly, regularly, honestly, and in plain language.
- AI can scribe, summarize, and draft; people decide, act, and approve what is said.

## What's Next?

After the incident comes the harder work: understanding why it happened and changing the system so that it does not happen again. The next lesson covers root cause analysis and blameless postmortems.
