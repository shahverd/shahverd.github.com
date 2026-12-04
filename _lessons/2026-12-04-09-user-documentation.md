---
layout: lesson
title: "User Documentation"
description: "Write documentation for the people who use the product: task-based guides, plain language, references, error help, honest descriptions of AI-backed features, release notes, and known issues."
course: ai-technical-documentation
lesson: 9
permalink: /courses/ai-technical-documentation/09-user-documentation/
---

# User Documentation

## Introduction

An administrator at a small software company has a spreadsheet of customer feedback and a goal: get it into SignalDesk and find out what customers are asking for. They do not know what a fingerprint is, and they should not need to. They want to finish the task and trust the result.

User documentation is written from the reader's goals, in the reader's words. It is where technical accuracy has to be combined with plain language, and where an honest account of limitations, particularly for AI-backed features, protects both users and the team.

## Learning Objectives

- Identify user documentation needs from personas, tasks, and support questions.
- Choose the right document types: getting started, how-to, concept, reference, troubleshooting, release notes, known issues.
- Write task-based, plain-language instructions.
- Use error messages and in-product help as documentation.
- Document AI-backed features honestly: what they do, their limits, and how to check them.
- Produce release notes and known-issue documentation from verified information.
- Use AI to draft, simplify, and test user documentation.

## 1. Start From Users and Tasks

Take the personas and jobs from the Product Discovery course and the user stories from the requirements course. For SignalDesk, the main tasks might be:

- Prepare and import a CSV file.
- Understand why some rows were rejected, and fix them.
- Browse and search feedback.
- Read and verify an evidence-backed summary.
- Manage workspace members and access.
- Understand and fix an import that went wrong.

Rank tasks by how often users do them and how much trouble they cause. Documentation effort follows the same ranking. Support questions, onboarding calls, and pilot feedback are the best evidence of where users get stuck.

## 2. Types of User Documentation

| Type | Purpose | SignalDesk example |
|---|---|---|
| **Getting started** (tutorial) | First success with guidance | "Import your first feedback file in 10 minutes" |
| **How-to guide** | Complete a specific task | "Fix rows rejected during import" |
| **Concept** (explanation) | Build understanding | "How duplicate detection works" |
| **Reference** | Look up facts | CSV format specification, limits, status meanings |
| **Troubleshooting** | Recover from problems | "My import is stuck in Queued" |
| **FAQ** | Short answers to common questions | "Can I import from a spreadsheet?" |
| **Release notes** | What changed | "Version 0.1.1: improved duplicate messages" |
| **Known issues** | What does not work yet, with workarounds | "Large files may take several minutes to appear" |

As in lesson 1, keep the kinds separate and cross-link them. A user in the middle of a task does not want a lecture; a user trying to understand a surprising result does not want a ten-step procedure.

## 3. Writing for Users

**Titles state the goal.** "Import feedback from a CSV file" beats "The Import page" or "Data ingestion."

**Use the user's language.** Use the terms from the glossary and exactly as they appear in the interface. If the button says "Upload file," do not write "Submit the document." If the product calls them "workspaces," do not alternate with "accounts."

**One action per step, with the expected result.**

```markdown
## Import feedback from a CSV file

Before you begin: you need the **Admin** role and a file in CSV format
(see [CSV format reference](../reference/csv-format.md)).

1. Open **Feedback** and select **Import**.
2. Select **Choose file** and pick your CSV file.
3. Select **Start import**.

   The import appears in the list with the status **Queued**, and then
   **Running**. Small files finish in under a minute.
4. When the status is **Completed**, select the import to see how many
   rows were added, skipped as duplicates, or rejected.

If some rows were rejected, see [Fix rejected rows](fix-rejected-rows.md).
```

Practices:

- **Prerequisites first,** including roles and permissions.
- **Put warnings before the step,** especially for anything irreversible.
- **Short sentences, active voice, plain words.** Define a technical term the first time, or avoid it.
- **Say what the reader will see.** Confirmation reduces anxiety and shows when something went wrong.
- **Say what is not covered** and where to go next.
- **Screenshots help, but age quickly.** Use them sparingly, crop to the relevant area, write alt text, and keep a list of which pages contain them so that interface changes trigger updates. Never show real customer data.
- **Design for accessibility:** headings in order, descriptive link text (not "click here"), alt text, sufficient contrast, and no information conveyed only by color.
- **Write for translation if relevant:** avoid idioms and humor, keep sentences simple, and keep text in files rather than images.

## 4. Errors and In-Product Help as Documentation

Users meet your documentation at the moment of failure. Make it useful there.

| Weak | Better |
|---|---|
| "Error 4012" | "Row 14 was rejected: the date is missing. Use the format YYYY-MM-DD. Learn more" |
| "Invalid input" | "The file is larger than 10 MB. Split it into smaller files and import them one at a time." |
| "Something went wrong" | "The import could not finish. Your data is safe. Try again, and if the problem continues, contact support with reference imp_01HXYZ." |

A good error message says **what happened, why, and what to do**, in plain words, and links to a help page. Maintain a mapping from error code to help page, and generate it from the error definitions (lesson 4) so that no error lacks a page. Keep the technical error catalog for developers and the plain-language help for users; they serve different readers.

Other in-product documentation: labels and field hints, empty-state text ("No feedback yet. Import a CSV file to get started"), tooltips, and short links to help from the screens where users get stuck.

## 5. Documenting AI-Backed Features Honestly

SignalDesk's summaries are generated by a model. Users need accurate expectations. A page that oversells them causes harm when a summary is wrong and the user trusted it.

Explain, in plain language:

- **What the feature does** and what it is meant to help with.
- **Where the information comes from:** each statement links to the feedback items that support it (evidence).
- **That it can be wrong or incomplete,** and in what ways (missing minority views, over-generalization, misreading sarcasm).
- **How to check it:** open the evidence links, compare with the original items, report problems.
- **What it does not do:** it does not make decisions; it does not see data outside the workspace.
- **How data is used:** what is sent to the model provider, what is stored, and what is not used for training. State this only as confirmed by the accountable person, such as the security or privacy owner, and keep it consistent with the privacy policy.
- **How to give feedback** on a bad summary.

Do not use language that implies certainty or understanding ("SignalDesk knows what your customers want"). Say what it does ("SignalDesk drafts a summary of themes from your feedback and links each theme to its evidence").

## 6. Release Notes and Known Issues

Both come from the quality work, and both need accuracy more than polish.

**Release notes** answer "what changed for me?" Group by type (new, improved, fixed, changed, removed), write from the user's point of view, link to the relevant help page, and flag anything requiring action or changing behavior.

```markdown
## 0.1.1 (2026-12-18)

### Improved
- Rejected rows now explain the reason in plain language.

### Fixed
- Imports with a byte-order mark at the start of the file no longer
  reject the first row.

### Changed
- The maximum file size is now 10 MB (previously 5 MB).
```

**Known issues** list the defects the team knowingly shipped with, from the quality course's release readiness assessment and defect list. For each, state the symptom, who is affected, a workaround, and the status. Keep the language factual and the list current: remove items when fixed, and date entries.

Never describe an issue as fixed in notes unless the fix was verified.

## 7. Findability and Feedback

- **Structure by task** in navigation, and provide search.
- **Use the words users use** in titles; check the support inbox and search logs.
- **Cross-link** concepts, how-tos, and reference.
- **Collect feedback on every page:** "Was this helpful?" with an optional comment, routed to the owner.
- **Watch for signals:** repeated support questions, searches with no results, and pages with high exits mean the documentation failed.
- **Test with real users:** watch two or three people try a task using only the documentation, and note where they hesitate. This finds more than any review.

## 8. Using AI for User Documentation

**Draft from verified sources.**

```text
Act as a technical writer creating user documentation for
non-technical business users.

Inputs:
- The persona and their goals: [paste]
- The feature's acceptance criteria and the SRS section: [paste]
- Exact interface labels, screens, and an actual walkthrough
  (screen recording notes or screenshots described): [paste]
- Validation rules, limits, and error messages: [paste]
- Style guide and glossary: [paste]

Tasks:
1. Draft a how-to guide for [task], following the template.
2. Use interface labels exactly as given. Do not invent buttons,
   menus, or screens.
3. State only the limits and behaviors in the inputs.
4. List questions where the inputs are insufficient.
5. Suggest where a screenshot or an example file would help.
```

**Simplify and check.**

```text
Rewrite this documentation for a reader with no technical
background, at about an eighth-grade reading level. Preserve every
fact and warning. List any technical terms you could not remove,
and any statements that you could not simplify without losing
accuracy. Do not add information.
```

**Test with a persona.** Ask the model to role-play the administrator following the page, stating where they would get lost. Remember that this reveals gaps in explanation, not whether the instructions match the actual interface; only following them in the real product does.

Always follow each drafted procedure in the real application, and keep a person from product or support in the review.

## 9. Practical Exercise

For SignalDesk (or your project):

1. List the top tasks for each persona, ranked by frequency and difficulty.
2. Write the getting-started tutorial and test it in the real product.
3. Write the how-to guides for importing, fixing rejected rows, searching, and reading summaries.
4. Write the CSV format reference and the limits and statuses reference.
5. Map every user-facing error to a plain-language help page, and rewrite the three weakest error messages.
6. Write the page on AI-backed summaries, with the privacy statements confirmed by the accountable person.
7. Write release notes for the release candidate and the known issues list from the release readiness assessment.
8. Run the simplification and persona prompts and apply the fixes.
9. Watch two real users attempt the import using only your documentation, and fix every point of hesitation.

## Verification

You are ready to continue when:

- Every top task has a guide, written from the user's goal, that you executed in the real product.
- Interface labels and terms match the product and the glossary.
- Every user-facing error links to a help page that says what to do.
- The AI feature page states limits and verification steps, and its data statements are confirmed by an accountable person.
- Release notes and known issues match the verified state of the release candidate.
- At least two real users completed a task without help, or their difficulties led to fixes.

## Key Takeaways

- User documentation starts from user goals and speaks the user's language.
- Keep tutorials, how-to guides, concepts, and reference separate, and test each in the real product.
- Error messages and in-product help are documentation at the moment it matters most.
- Describe AI-backed features honestly, including limits and how to verify results.
- Release notes and known issues need accuracy, and users need to see the real state.

## What's Next?

Writing the documentation is only the first half of the problem. Next, we look at how documentation decays and how to keep it true: ownership, automated drift detection, review cadence, and feedback loops.
