---
layout: lesson
title: "Operations Fundamentals and Readiness"
description: "Understand what operating a service involves, who owns it, how to assess operational readiness before launch, and how to establish a baseline from the delivery and security work."
course: ai-driven-software-operations
lesson: 1
permalink: /courses/ai-driven-software-operations/01-operations-fundamentals-and-readiness/
---

# Operations Fundamentals and Readiness

## Introduction

The release candidate has a tested pipeline and a security assessment. The pilot customers start on Monday. At 2 a.m. on Tuesday, imports stop completing. Who finds out first: the team or a customer? Who is awake? Where do they look? What do they do first? On how many of these questions is the honest answer "we would work it out"?

Deployed does not mean operable. This lesson lays the foundation: what operations involves, who owns the service, how to assess readiness honestly, and how to gather the inputs from earlier courses into a starting point.

## Learning Objectives

- Describe the activities that make up operating a service.
- Define ownership and responsibilities for a live service.
- Assess operational readiness with a structured review.
- Establish an operational baseline from existing artifacts.
- Distinguish operations work that is planned from work that is reactive.
- Describe where AI helps and where it does not in operations.

## 1. What Operating a Service Involves

Operations is not a team; it is a set of activities that must happen for a live system:

| Activity | Question it answers |
|---|---|
| **Monitoring and observability** | Is it working? When it is not, why? |
| **Incident response** | What do we do when it breaks? |
| **Change and release** | How do we change it safely? (the delivery course) |
| **Capacity and performance** | Will it cope with today's and tomorrow's load? |
| **Reliability engineering** | How reliable must it be, and how do we get there? |
| **Security operations** | How do we notice and handle attacks and exposures? (the security course) |
| **Data management** | Are backups, retention, and restores working? |
| **Cost management** | Are we spending what we expect? |
| **Support** | How do users tell us about problems, and how do we respond? |
| **Learning and improvement** | What did we learn, and what will we change? |

In small teams, the same people do all of these. The risk is not that they are done by developers; it is that nobody has made them explicit, so they are done only when something hurts.

## 2. Ownership: You Build It, You Run It

The most effective model, and the one assumed in this course, is **shared ownership:** the team that builds a service is accountable for running it. Specialists in platform, reliability, and security help, but they do not take over accountability.

Make ownership concrete:

| Question | Record |
|---|---|
| Who owns each service and component? | A named team and a named technical lead |
| Who is on call, and when? | A schedule, with a backup |
| Who can make a production change, and who approves it? | Roles from the delivery course |
| Who decides to roll back or switch off a feature? | A named role, available at all hours |
| Who talks to customers during an incident? | A communications role |
| Who owns the dependency on the model provider and the vendor relationship? | A named person |
| Who owns each dashboard, alert, and runbook? | A named owner; unowned alerts rot |

Document these in a **service catalog entry** for each component: purpose, owner, contacts, dependencies, links to dashboards, runbooks, and deployment information. A one-page entry that is current beats an elaborate wiki that is not.

## 3. Reliability Is a Product Feature

Users do not distinguish between "the feature does not exist" and "the feature is down." Reliability is part of what you deliver, and it competes with other work for the team's time. Two ideas guide the course:

- **Perfect reliability is neither possible nor affordable.** Each additional nine of availability costs far more than the last, and users may not notice the difference. The right target is the one that matches user needs and business value.
- **Failure is normal.** Hardware, networks, dependencies, deployments, and people all fail. Design for failure, detect it quickly, recover quickly, and learn from it.

The next lesson makes this precise with service level objectives.

## 4. The Operational Readiness Review

Before real users depend on the service, run a structured review. It is not a gate to prevent launch; it is a way to find the gaps while they are cheap to close.

| Area | Questions |
|---|---|
| **Monitoring** | Can we tell within minutes that a critical journey is failing? Do we see errors, latency, and queue depth? |
| **Alerting** | Who is notified, how, and when? Has an alert been tested end to end? |
| **On call** | Is there a schedule? Does the person know how to start? Can they reach others? |
| **Runbooks** | Are there procedures for the likely failures, and have they been tried? |
| **Rollback and switches** | Can we undo a release and disable the AI feature quickly? Has it been practiced? |
| **Backups and recovery** | Are backups taken, protected, and restored on a schedule? How long does a restore take? |
| **Capacity** | Do we know our limits? What happens at ten times the pilot load? |
| **Dependencies** | What happens when the database, queue, or model provider is slow or down? |
| **Security operations** | Are security logs, alerts, and playbooks in place? |
| **Support** | How do customers report problems? Who answers, and in what time? |
| **Communication** | Do we have a status page and message templates? |
| **Documentation** | Do architecture, deployment, and runbook documents match reality? |
| **Cost** | Are budgets and alerts set? |
| **People** | Is knowledge spread across more than one person? Is the on-call load sustainable? |

Score each area as **ready, partly ready, or not ready,** with evidence and an owner for each gap. A "partly ready" area with a plan and a date is acceptable for a pilot; an unknown is not.

## 5. Gather the Baseline

Operations starts from what earlier work produced. Collect and review:

- **Architecture documentation and deployment view:** components, dependencies, and data flows.
- **Production Deployment Pipeline:** deployment strategies, verification rules, rollback procedures, dashboard and alert stubs, runbook skeletons, and delivery metrics.
- **Quality Assurance Strategy:** the critical user journeys, load and performance results, and known defects.
- **Security Assessment:** security logging and alerting needs, incident playbooks, open findings, and exceptions.
- **Documentation set:** developer guide, user documentation, and ownership information.
- **Residual risks and open items** handed over by the previous courses.

For SignalDesk, these are the inputs. Mark any you do not have as illustrative. From them, produce a short **operational baseline:** the components, the critical user journeys, the known weak points, what is monitored today, and what is not.

## 6. Planned Work and Reactive Work

Operations has two kinds of work, and the balance matters:

- **Reactive:** incidents, alerts, user reports, manual interventions. Necessary, but a team consumed by it cannot improve.
- **Planned:** reliability improvements, capacity work, automation, documentation, and exercises.

Repetitive, manual, automatable work that grows with the service is called **toil.** It is a tax that rises with success. Part of the discipline is to measure it and cap it, so that the team keeps time for engineering (lesson 9). A useful early habit: **keep a simple log of every interruption** (alert, request, manual task), with its duration, so that later you can see where time actually goes.

## 7. Where AI Helps and Where It Does Not

**Helps with**

- Summarizing logs, alerts, tickets, and incident threads.
- Clustering similar alerts and errors to reduce noise.
- Drafting runbooks, status updates, and postmortems from raw material.
- Enumerating failure modes and checklist items for a readiness review.
- Explaining unfamiliar logs, error messages, and configuration.
- Finding patterns and trends across operational data.

**Does not replace**

- Knowing what the system is doing right now and what a change will cause.
- Judging risk during an outage, when information is incomplete and time is short.
- Owning decisions and communication with customers.
- Measuring: an AI cannot report on telemetry that does not exist.
- Verifying that a proposed command or remedy is safe.

Three dangers recur:

- **Plausible diagnoses.** The model produces a coherent story that fits the symptoms and is wrong. Under pressure, a coherent story is seductive.
- **Confident commands.** A suggested fix that restarts, deletes, or scales the wrong thing.
- **Data exposure.** Logs pasted into an external tool may contain personal data, tokens, or customer content.

## 8. Using AI for the Readiness Review

```text
Act as an experienced site reliability engineer conducting an
operational readiness review.

Inputs:
- Architecture summary and deployment view: [paste]
- Delivery pipeline summary, rollback and verification procedures:
  [paste]
- QA strategy: critical journeys and load test results: [paste]
- Security assessment: logging, alerting, and playbook summary: [paste]
- Current monitoring, alerts, runbooks, and on-call arrangements:
  [paste]
- Team size and availability: [paste]

Tasks:
1. For each area of the readiness table, state a status (ready,
   partly ready, not ready, unknown), citing the input.
2. List the five most likely failures in the first month and how we
   would currently detect and respond to each.
3. Identify single points of failure in systems and in people.
4. Identify assumptions that were never verified.
5. Propose a prioritized list of gaps to close before launch, and
   those that can follow, with effort and benefit.
6. List the questions you need answered to be sure.

Do not assume tools or practices that are not in the inputs. Mark
every assumption.
```

Compare with your own judgment and with the people who deploy and support the system. The difference between the documented process and the one that actually runs is where the surprises live.

## 9. Practical Exercise

For SignalDesk (or your project):

1. Write an ownership table: components, owners, on-call, decision rights, communications, vendor contacts.
2. Create a service catalog entry for each component.
3. Gather the inputs from earlier courses and write a one-page operational baseline, marking illustrative inputs.
4. Run the readiness review table and score each area with evidence.
5. Run the AI readiness prompt, compare it with your review, and resolve differences by checking facts.
6. Write the ten most likely failures for the first month of the pilot, with how each would be detected today.
7. Start an interruption log to measure reactive work and toil.
8. Create an operations workspace folder: ownership, catalog, baseline, readiness review, and gap list.

## Verification

You are ready to continue when:

- Every component has a named owner, and someone is reachable at all hours the pilot needs.
- The readiness review has a status and evidence for every area, and each gap has an owner and a date.
- The baseline links to the architecture, pipeline, QA, and security artifacts it used.
- You can say, in one sentence, how the team would learn that imports are failing and who would act.
- A measure of reactive work and toil has been started.

## Key Takeaways

- Operations is a set of activities, not a team; make ownership explicit.
- Shared ownership, where builders also run the service, makes both better.
- A readiness review finds gaps while they are cheap, and it is not a gate against launch.
- Start from the artifacts of earlier courses, and be honest about what is unknown.
- AI summarizes, drafts, and enumerates; people verify, decide, and own the service.

## What's Next?

Before measuring anything, we must decide what good looks like. The next lesson introduces site reliability engineering fundamentals: service level indicators, objectives, error budgets, and how they turn reliability into a decision you can make with data.
