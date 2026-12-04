---
layout: lesson
title: "Capstone: Produce the Quality Assurance Strategy"
description: "Assemble the SignalDesk Quality Assurance Strategy, assess the release candidate against it, and produce a release readiness recommendation."
course: ai-quality-engineering
lesson: 11
permalink: /courses/ai-quality-engineering/11-quality-assurance-strategy-capstone/
---

# Capstone: Produce the Quality Assurance Strategy

## Introduction

You have built the parts: a risk assessment, test designs, suites at several levels, an automated pipeline, coverage and mutation checks, and a defect process. The capstone assembles them into a **Quality Assurance Strategy**: a concise document that tells the team and stakeholders what quality means, how it is pursued, what the evidence says today, and what the release decision rests on.

It also applies the strategy to the release candidate from the previous course and produces a **release readiness assessment**.

## Learning Objectives

- Assemble a coherent, concise quality assurance strategy.
- Check the strategy for consistency across its parts.
- Assess the release candidate against explicit exit criteria.
- Present evidence and residual risk honestly to decision-makers.
- Use AI for independent review without delegating the release decision.
- Plan the handoff to documentation, delivery, and security work.

## 1. Strategy Structure

Keep the document short enough to be read (about five to eight pages, plus appendices for detail). Suggested structure:

| Section | Content | Lesson |
|---|---|---|
| 1. Purpose and scope | Product, increment, audience | 1 |
| 2. Quality objectives | What quality means, ranked, for whom | 1 |
| 3. Risk assessment | Risk table with likelihood, impact, priority | 3 |
| 4. Test approach | Levels, types, techniques, ownership; pyramid and rationale | 2, 3 |
| 5. AI-backed feature testing | Evaluation set, deterministic checks, fallback tests | 3 |
| 6. Test design catalog | Requirements to test cases, with techniques | 2, 4 |
| 7. Automation and pipeline | Stages, triggers, time targets, determinism rules | 8 |
| 8. Test data and environments | Synthetic data rules, environments, isolation | 3, 8 |
| 9. Coverage and mutation policy | Floors, scrutiny areas, no ranking of people | 9 |
| 10. Flaky-test policy | Detection, quarantine, deadlines | 8 |
| 11. Defect management | Severity, triage, root cause, escape analysis | 10 |
| 12. Metrics | Chosen measures, uses, and misuses | 10 |
| 13. Entry and exit criteria | Release readiness checklist | 3 |
| 14. Roles and responsibilities | Who owns what | 3 |
| Appendices | Risk register extract, traceability table, evidence reports | |

Reference artifacts by link rather than copying them; the strategy should stay readable.

## 2. Consistency Checks

Inconsistencies hide between sections. Check at least:

1. **Every Critical and High risk has tests at an appropriate level and an owner.**
2. **Every Must requirement in the increment traces to at least one automated test or an explicit manual check.**
3. **Test levels match the pyramid rationale:** high-level tests exist only for journeys lower levels cannot cover.
4. **Pipeline stages match the strategy:** each test type has a trigger and a time budget.
5. **Exit criteria are measurable,** and each can be answered from reports the pipeline produces.
6. **The metrics support decisions** the strategy names; none ranks people.
7. **AI-backed behavior** appears in the risk table, the test approach, and the exit criteria.
8. **Defect severities** in the exit criteria match the severity definitions.

Record each check and its result. Fix what fails.

## 3. Assess the Release Candidate

Apply the strategy to the real artifact. Gather evidence:

| Evidence | Source |
|---|---|
| Unit, integration, contract, and E2E results | Pipeline run for the release-candidate tag |
| Requirement traceability | Table from the previous course, updated |
| Tenant-isolation tests | Contract-derived suite across all endpoints |
| Coverage on changed and high-risk code; mutation score on high-risk modules | Reports |
| Evaluation results for AI-backed summaries | Evaluation set run with scores |
| Performance check | A 50,000-row import against the agreed threshold (illustrative) |
| Exploratory testing | Session charters and notes |
| Known issues and open defects | Defect list with severity and decisions |
| Migration rehearsal | Upgrade on a copy of realistic data |

Then evaluate each exit criterion as **met, not met, or met with accepted risk**, with evidence and, for exceptions, the name of the person who accepted the risk.

## 4. The Release Readiness Assessment

Produce a short assessment (one to two pages) for the decision-makers:

```text
Release readiness: SignalDesk increment 1 (v0.1.0-rc1)

Recommendation: [Ready / Ready with conditions / Not ready]

What we tested and how: [summary of levels, types, and evidence]
Exit criteria: [table: criterion, status, evidence]
Open defects: [by severity, with decisions]
Residual risks: [what could still go wrong, likelihood, impact,
                 mitigation, owner]
Not tested / limitations: [explicit]
Conditions for release: [if any]
Monitoring and rollback: [how problems would be detected and undone]
```

State what was **not** tested. A readiness assessment that lists only successes invites false confidence. The recommendation is yours; the **release decision** belongs to the accountable stakeholder, who deserves an honest picture.

## 5. Independent Review With AI

Get a skeptical outside view of both the strategy and the assessment, and verify its findings.

```text
Act as an independent quality auditor.

Inputs:
- Quality assurance strategy: [paste]
- Risk assessment and requirements traceability: [paste]
- Pipeline results, coverage and mutation reports: [paste]
- Defect list and release readiness assessment: [paste]

Tasks:
1. Identify risks or requirements with weak or no evidence.
2. Identify claims in the assessment that the evidence does not
   support, and any evidence that was overlooked.
3. Identify inconsistencies between the strategy and the actual
   pipeline and tests.
4. Identify exit criteria that cannot be measured as written.
5. List important areas that were not tested and are not mentioned
   as limitations.
6. List the five questions the decision-maker should ask.

Do not invent evidence. Separate findings from suspicions.
```

For every finding, check the actual artifacts. Fix the real ones, and log what you accept.

## 6. Pre-Mortem

Before recommending release, run a short pre-mortem: imagine it is four weeks after release and a serious quality incident has occurred. Write down the three most plausible stories.

- Which risk in the table does each story come from?
- Which test, check, or monitor would have caught it, and does it exist?
- What would we see first in production, and who would be alerted?

Add the missing checks or monitoring to the plan, or record them as accepted risks. This exercise often finds the gap between "tested" and "observable in production", which the operations course later in the series addresses.

## 7. Handoff to the Next Courses

The strategy and evidence feed the rest of the series:

- **Technical Documentation:** the test approach, test data, and how to run the suites belong in developer guides; the release assessment feeds release notes and known-issue documentation.
- **DevOps and Release Management:** the pipeline stages, quality gates, and rollback expectations become part of the production deployment pipeline.
- **Software Security:** the tenant-isolation and input-handling tests are the starting point for security testing; the risk table seeds the threat model.
- **Software Operations:** monitoring, synthetic checks, and the escape-analysis process continue after release.

## 8. Capstone Acceptance Criteria

Your capstone is complete when:

- The strategy covers all sections in the structure above, concisely.
- Quality objectives are specific, ranked, and tied to stakeholders.
- Every Critical and High risk has named tests, level, and owner.
- A traceability table links requirements to tests, with gaps listed.
- The pipeline implements the stated stages and gates, and results exist for the release-candidate tag.
- Coverage and mutation results are available for high-risk modules, with triaged survivors.
- A plan and evaluation set exist for AI-backed behavior, with at least one run recorded.
- The defect process and severity definitions are written, and the defect list reflects them.
- Exit criteria are measurable, and each is assessed with evidence.
- A release readiness assessment states limitations and residual risks, with a recommendation.
- Consistency checks, an independent review, and a pre-mortem were completed, and findings resolved or logged.

## 9. Final Reflection

1. Which risk surprised you most when you wrote the risk table, and what did it change?
2. Where did generated tests look convincing and prove weak when you tried to make them fail?
3. Which test level gave you the best evidence per minute of effort in this project?
4. Which part of the system would you least trust to a release today, and why?
5. What would make you change your release recommendation?
6. Where did AI help you notice a gap, and where did it give generic or wrong advice?

## Key Takeaways

- A good strategy is concise, risk-based, consistent, and honest about what it does not cover.
- Check the strategy across its parts; gaps hide between sections.
- Assess the real release candidate against explicit exit criteria, with evidence.
- Report limitations and residual risk; the decision belongs to accountable people.
- AI helps with independent review and gap-finding, never with the release decision.

## What's Next?

The AI-Powered Quality Engineering course is complete. The next course in the series is **AI-Driven Technical Documentation**, where you turn the project's knowledge into maintainable documentation: documentation as code, API and code documentation, architecture and decision records, README and developer guides, user documentation, and a plan for keeping it all up to date.
