---
layout: lesson
title: "Release Planning"
description: "Plan releases deliberately: scope and cadence, readiness criteria, risk assessment, the go or no-go decision, communication, release roles, and post-release review."
course: ai-devops-release-management
lesson: 7
permalink: /courses/ai-devops-release-management/07-release-planning/
---

# Release Planning

## Introduction

If deployment is the mechanism, **release** is the decision to make something available to users, and everything around that decision: what is included, who needs to know, what must be true first, and who is watching afterward.

Good release planning is mostly about removing surprises. It makes the release decision boring, because the evidence is already on the table.

## Learning Objectives

- Distinguish deployment from release and choose a release cadence.
- Define release scope and readiness criteria tied to earlier evidence.
- Assess release risk and plan mitigations.
- Run a go or no-go decision with explicit roles.
- Plan communication to users and internal teams.
- Handle hotfixes and emergency releases.
- Run a post-release review.
- Use AI to prepare release plans and checklists, with people making the decision.

## 1. Deployment, Release, and Launch

| Term | Meaning | Example |
|---|---|---|
| **Deployment** | New code is running in an environment | Version 0.1.0 is deployed to production behind flags |
| **Release** | A capability is made available to users | The pilot customers get CSV import |
| **Launch** | A release is announced and supported as a product moment | Customer announcement, training, support readiness |

Decoupling them (with feature flags and staged rollouts) lowers risk: the code is already in production and proven stable before anyone depends on it. A release then becomes enabling a flag for a defined group.

## 2. Cadence and Scope

**Cadence** is how often you release. Options:

- **Continuous:** every merge, as soon as it passes. Needs mature automation and monitoring.
- **Time-boxed (train):** a regular schedule (for example weekly or fortnightly); what is ready goes out, and what is not waits for the next train. Predictable for users and teams.
- **Milestone-based:** when a defined set of capabilities is complete. Useful for externally visible versions, but tends toward large, risky releases.

Prefer the shortest cadence your pipeline supports safely. For the SignalDesk pilot, a fortnightly release with continuous deployment to staging fits the team's size and the stakeholders' need for predictability.

**Scope** is what goes in:

- Derive it from the sprint and backlog (project management course), the traceability table, and the QA release assessment.
- Classify each item: new capability, improvement, fix, internal change, and risk to existing behavior.
- **Cut scope, not quality.** If an item is not ready, remove it (or hide it behind a flag) rather than delaying the release or weakening the gates.
- Note **dependencies and sequencing:** migrations, configuration changes, partner or customer actions.

## 3. Readiness Criteria

Release readiness criteria are the **exit criteria** from the quality strategy, plus delivery and operations criteria. Make them measurable and answerable from reports.

| Area | Criterion (illustrative) | Evidence |
|---|---|---|
| Quality | No open Critical or High defects without an accepted decision; exit criteria from the QA strategy met | QA report, defect list |
| Pipeline | The release candidate passed all stages on the exact artifact to be deployed | Pipeline run for the tag |
| Migration | Migration rehearsed on realistic data; duration and rollback known | Staging rehearsal record |
| Deployment | Strategy and rollback procedure practiced; previous artifact available | Rollback drill record |
| Configuration | Configuration and secrets validated for production | Validation output; secrets checklist |
| Observability | Dashboards and alerts for the new behavior exist and fire in a test | Alert test log |
| Documentation | Release notes, known issues, and updated guides published | Documentation readiness assessment |
| Security | Scans passed or exceptions accepted with expiry | Scan reports |
| Capacity | Expected load fits the provisioned resources | Load test or estimate |
| People | Release owner, on-call, and support are named and available | Release plan |

Each criterion is **met, not met, or met with accepted risk,** with a named person for any exception. The documentation, quality, and security evidence produced in earlier courses is now put to use.

## 4. Release Risk Assessment

Not all releases carry equal risk. Assess each one and adjust the plan accordingly.

| Factor | Low risk | High risk |
|---|---|---|
| Size of change | A few small commits | Many changes across components |
| Data impact | No schema change | Large or irreversible migration |
| Reversibility | Flag off or artifact swap | Requires restoring data |
| Blast radius | Pilot group via flag | All users at once |
| Dependencies | None | Coordinated with customers or third parties |
| Novelty | Familiar change type | First use of a new technology or pattern |
| Timing | Weekday, full team | Before a holiday, key people away |

For a high-risk release: reduce the size, stage the rollout, rehearse, add monitoring, schedule more carefully, and put an experienced person on watch. Write the top five risks with likelihood, impact, mitigation, and owner, in the form used in the project management course.

## 5. The Release Plan

A one- or two-page plan, produced before every non-trivial release:

```text
Release plan: SignalDesk v0.1.0 (pilot)

Release owner:       [name]    Approver: [name]
Date and window:     [date, time, time zone]
Scope:               [items, with links]
Not included:        [items deferred, and why]
Artifact:            [image digest, commit, pipeline run]
Readiness:           [criteria table with status and evidence]
Risks and mitigations: [top five]
Deployment steps:    [ordered, with owners]
Verification:        [smoke tests, metrics, thresholds, duration]
Rollback:            [trigger, procedure, owner, time estimate]
Communication:       [who is told what, when, by whom]
Support readiness:   [known issues, FAQ, escalation path]
Post-release:        [watch period, review date]
```

Keep it short enough that people read it. Link to the evidence rather than copying it. Store plans in the repository or the release tracker, so that history is searchable.

## 6. The Go or No-Go Decision

Hold a short decision meeting, or an asynchronous review, shortly before release:

1. The release owner presents the readiness table, the risks, and the rollback plan.
2. Each function states **go, no-go, or go with conditions,** and its reason: engineering, quality, operations, product, support, and security where relevant.
3. The accountable approver decides. The decision, the reasons, and any accepted risks and their owners are recorded.
4. **Anyone may call a stop** if they see a serious unaddressed problem, during preparation or during the release itself.

The decision belongs to people. The evidence belongs to everyone. A release approved because "the pipeline is green" without understanding what green covers is a ritual, not a decision.

## 7. Communication

- **Internal:** engineering, support, product, and leadership know what ships, when, what to watch, and what to say to customers. Tell support about known issues before customers do.
- **Customers:** release notes (documentation course), notice of any change that needs action, deprecations, or scheduled impact. Be honest about known issues and limits.
- **During the release:** a single channel with a clear owner, short status updates, and a decision log.
- **After:** confirm completion, results, and anything unexpected.
- Avoid over-promising. State what is available now, not what is planned.

## 8. Hotfixes and Emergency Releases

Sometimes a defect or vulnerability needs a fast fix. Plan for it so that speed does not mean chaos.

- **Define what qualifies:** a Critical defect in production, a security vulnerability, or data-integrity risk, using the severity definitions from the quality course.
- **Use the same pipeline.** A faster path (smaller scope, expedited review, a reduced but defined set of checks) is fine; bypassing the pipeline is not.
- **Branch from the released version,** make the minimal fix, and merge it back to main so that it is not lost.
- **Increment the version** as a patch (lesson 8) and publish release notes.
- **Record it:** what happened, why the normal path was shortened, and what to improve afterwards.
- **Review afterward:** a hotfix is a signal. Ask which test, review, or monitor should have caught it (escape analysis).

## 9. Post-Release Review

After each release (or each significant one):

- Compare **actual and expected** results: did verification pass, were there incidents, was rollback needed?
- Review the **delivery metrics** from lesson 1 for the release.
- Check the **known issues** and user feedback for surprises.
- Capture **what went well and what to change** in a short, blameless note, and turn items into backlog work with owners.
- Close the **flag cleanup, documentation fixes, and follow-up tasks** from the release.

The aim is a release process that improves every time, not one that relies on heroics.

## 10. Using AI for Release Planning

```text
Act as an experienced release manager.

Inputs:
- Sprint scope, merged pull requests, and the traceability table:
  [paste]
- QA release readiness assessment and open defects: [paste]
- Migration, configuration, and flag changes: [paste]
- Documentation readiness assessment and known issues: [paste]
- The release plan template and readiness criteria: [paste]

Tasks:
1. Draft the release plan using only facts in the inputs; mark gaps
   as [UNKNOWN].
2. Fill the readiness table, citing the evidence for each status,
   and mark criteria with no evidence as not met.
3. Identify the top five release risks with mitigations.
4. List inconsistencies: for example, a merged change not in the
   release notes, or a migration without a rollback plan.
5. Draft internal and customer communications for review.
6. List the questions each function should be asked in the go or
   no-go meeting.

Do not state that a criterion is met without evidence. Do not make
the go or no-go recommendation.
```

Treat the draft as preparation. The release owner verifies every status against the real reports, and the approver decides. AI is also useful for summarizing release history for the post-release review.

## 11. Practical Exercise

For SignalDesk (or your project):

1. Choose the release cadence and write the reasons.
2. Write the readiness criteria with evidence sources, linked to the QA strategy exit criteria and the documentation readiness criteria.
3. Create the release plan template, then complete one for the release candidate.
4. Assess its risk using the factors above, and adjust the plan for any high-risk factor.
5. Define the go or no-go roles, record the decision format, and run a mock decision meeting.
6. Write the hotfix procedure and the criteria for using it.
7. Prepare the internal and customer communications, including known issues.
8. Run the AI release planning prompt, verify every status against actual evidence, and fix the discrepancies.
9. Schedule the post-release review and prepare its template.

## Verification

You are ready to continue when:

- Cadence, scope rules, and readiness criteria are written, measurable, and tied to existing evidence.
- A complete release plan exists, with risks, rollback, communication, and named owners.
- Every readiness status can be traced to a report or record.
- The decision process, including who may stop the release, is defined and was rehearsed.
- A hotfix path exists that uses the same pipeline.
- A post-release review is scheduled with a template.

## Key Takeaways

- Release is a decision with communication; deployment is a mechanism. Decouple them.
- Short cadence and small scope make releases safer; cut scope, not quality.
- Readiness criteria reuse earlier evidence and are met, not met, or accepted with a named owner.
- Plan risk, rollback, and communication; define who decides and who can stop.
- Hotfixes use the same pipeline; reviews turn each release into learning. AI prepares, people decide.

## What's Next?

A release needs a name. Next, we cover version management: how to number software, artifacts, and APIs consistently, tag and record releases, and generate release notes you can trust.
