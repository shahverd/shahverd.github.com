---
layout: lesson
title: "Capstone: Deliver the Working Software Product"
description: "Assemble, verify, and hand off a working SignalDesk product increment that runs from a clean checkout, meets its acceptance criteria, and is ready for quality engineering."
course: ai-software-development
lesson: 11
permalink: /courses/ai-software-development/11-working-software-product-capstone/
---

# Capstone: Deliver the Working Software Product

## Introduction

"Working software" is easy to claim and easy to fake. It runs on one laptop. It passes the tests its author wrote. It does the demo path. The real test is whether someone else can build it, run it, use it, and change it, without your help.

In this capstone, you bring together the practices from the course and produce a **working software product increment** with evidence that it works.

## Learning Objectives

- Define "working" for your product in verifiable terms.
- Assemble the increment: code, migrations, configuration, and documentation.
- Prove it runs and meets its acceptance criteria from a clean checkout.
- Prepare a release candidate and a demo.
- Reflect on how AI was used, and capture lessons for the next iteration.
- Hand off cleanly to quality engineering.

## 1. Scope of the Increment

Be honest about what "product" means at this point. A complete MVP takes the whole project, probably spread over many sprints. This capstone delivers a **working increment**: the walking skeleton plus at least two vertical slices, built to the standard you intend to keep.

For SignalDesk (illustrative):

- **Slice 1:** upload and import feedback from CSV, with validation, duplicate handling, and a result report.
- **Slice 2:** list and view feedback items, scoped per workspace, with pagination.
- Optional: a legacy-derived helpdesk adapter wrapped behind the `FeedbackSource` interface.

Your own increment may differ. What matters is that it is real, end to end, and meets the same bar as the final product would.

## 2. Define "Working"

Write acceptance criteria for the increment itself:

| Criterion | Evidence |
|---|---|
| Builds and starts from a clean checkout using only the README | Fresh clone, documented steps, recorded outcome |
| All planned slices meet their acceptance criteria | Traceability table: requirement, test, manual check |
| The quality gate passes | `make check` output; CI run |
| Tenant isolation holds | Two-workspace tests across every endpoint |
| Data is safe | Migrations apply cleanly; constraints and indexes in place |
| Background work is reliable | Idempotency and failure-recovery tests |
| No secrets in the repository or history | Secret scan result |
| Dependencies are verified | Dependency list with reasons, versions, and license check |
| Behavior is demonstrable | Demo script run end to end |
| Known issues are visible | Issue list with severity |

## 3. Assemble and Clean Up

Before you test the whole, tidy the parts:

1. Merge or close open branches; `main` contains the increment.
2. Remove dead code, debug output, and abandoned experiments.
3. Check that the repository structure still matches the architecture, and that the dependency-rule checker passes.
4. Make sure migrations apply in order on an empty database and on a populated one.
5. Update the README, `CONTRIBUTING.md`, the instruction file, and the API contract to match reality.
6. Record decisions that changed along the way as ADRs, or update existing ones.
7. Update the risk register and backlog from what you learned (this feeds back into the Project Management Plan).

## 4. The Clean-Checkout Test

The most revealing test costs one hour:

1. Use a different machine, a fresh container, or another person.
2. Clone the repository into an empty directory.
3. Follow the README exactly, with no tribal knowledge.
4. Start the database, run migrations, start the app and worker, run the tests, and use the product.
5. Write down every place the instructions failed, were unclear, or relied on something not documented.
6. Fix the README, scripts, or configuration, and repeat until it works without help.

Treat every stumble as a defect in the deliverable. Hidden setup knowledge is one of the most common reasons "working" software stops working when the author is unavailable.

## 5. Traceability and the Demo

Create a small traceability table from requirement to evidence:

```text
FR-IMP-01  Upload CSV and import valid rows
           Tests: test_import_valid_file, test_import_via_api (integration)
           Manual: demo step 2
FR-IMP-02  Reject invalid rows with reasons
           Tests: test_rows_with_empty_body..., test_invalid_date...
FR-IMP-04  No duplicates on re-upload
           Tests: test_reupload_is_idempotent, test_concurrent_uploads
           DB:    uq_feedback_fingerprint
```

Then write a **demo script** of five to ten steps that shows the increment working with realistic data, including a failure case (an invalid file) and the tenant boundary (a second workspace sees nothing). Run it exactly as written. A demo that works only with improvisation is not ready.

## 6. Independent Review With AI

Before the release candidate, ask for a skeptical outside view, and verify its findings.

```text
Act as an independent senior engineer assessing whether this
software increment is ready to hand to a QA team.

Inputs:
- Requirements and acceptance criteria: [paste]
- Traceability table: [paste]
- Repository structure and README: [paste]
- Quality gate output and test summary: [paste]
- Known issues: [paste]

Tasks:
1. Identify requirements without adequate evidence of verification.
2. Identify gaps in the README that would block a clean setup.
3. List the highest-risk areas of the code and why.
4. List missing failure-path or edge-case tests.
5. Identify inconsistencies between the documentation and the code.
6. List what you could not assess and what you would need to see.

Do not invent evidence. Mark inferences clearly.
```

Check each finding yourself, fix what is real, and log what you deliberately accept.

## 7. Release Candidate

When the checks pass, create a **release candidate**:

```bash
git tag -a v0.1.0-rc1 -m "SignalDesk increment 1: import and listing"
```

Include in the handoff package:

- The tag and build instructions.
- The traceability table and demo script.
- The known issues list, with severity.
- The risks you consider highest for quality engineering to probe.
- The assistant instruction file and prompt library, so that the next team and tools start from the same conventions.

A release candidate is not a promise of perfection; it is a statement that you believe it meets the criteria and are ready for independent testing.

## 8. Retrospective on AI-Assisted Development

Hold a short retrospective, with evidence:

- Where did AI save the most time, and where did it cost time?
- Which defects came from AI-generated code, and what would have caught them earlier?
- What did you add to the instruction file as a result of repeated mistakes?
- Where did review or tests save you from a plausible but wrong change?
- Did the team's understanding of the code keep pace with the amount of code produced?
- Which parts of the policy from lesson 10 worked, and which need changing?
- What would you change about autonomy levels next sprint?

Record the outcomes and feed them into the next sprint planning.

## 9. Capstone Acceptance Criteria

Your capstone is complete when:

- The repository builds and runs from a clean checkout using only the README, verified by someone or something other than the author, or by a genuinely fresh environment.
- Every planned slice has acceptance criteria met, with a traceability table linking requirements, tests, and manual checks.
- The quality gate passes locally and in CI.
- Tenant isolation, idempotency, and failure recovery are demonstrated by tests.
- No secrets are in the repository, and every dependency is verified and recorded.
- A refactoring log, a review log, and a code map (if legacy code was involved) exist.
- The team policy and instruction file are committed.
- A demo script has been run end to end, including a failure case.
- A tagged release candidate and a handoff note exist, with known issues listed.
- A retrospective on AI-assisted development has been recorded.

## 10. Final Reflection

1. Which line of code in the increment are you least able to explain, and what will you do about it?
2. Where did the assistant most change your design or your plan, for better or worse?
3. Which check caught the most important defect, and could it have run earlier?
4. How did the actual effort compare with the sprint forecast, and what should the project plan change?
5. Which part of the system would you be nervous to hand to someone else today?
6. What would cause you to reduce the autonomy you give the tools?

## Key Takeaways

- "Working" must be defined in verifiable terms and proven from a clean checkout.
- The increment includes the evidence: tests, traceability, demo, and known issues.
- Independent review, human or AI, finds gaps the author cannot see; verify its findings.
- A release candidate is a claim backed by evidence, offered for independent testing.
- Reflecting on AI use turns this iteration's lessons into next iteration's practices.

## What's Next?

The AI-Assisted Software Development course is complete. The next course in the series is **AI-Powered Quality Engineering**, where you design a test strategy, generate and automate tests, measure coverage, and analyze defects to produce a Quality Assurance Strategy for the increment you just built.
