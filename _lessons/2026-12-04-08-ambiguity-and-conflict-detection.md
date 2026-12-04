---
layout: lesson
title: "Ambiguity, Gaps, and Conflict Detection"
description: "Systematically find and resolve ambiguous wording, missing requirements, duplicates, and conflicts, and prioritize with stakeholders."
course: ai-requirements-engineering
lesson: 8
permalink: /courses/ai-requirements-engineering/08-ambiguity-and-conflict-detection/
---

# Ambiguity, Gaps, and Conflict Detection

## Introduction

By now you have a sizable set of requirements. Individually they may look fine; together they often hide problems: words that mean different things, requirements that contradict each other, and areas nobody covered.

Defects found in requirements are cheap to fix. The same defects found in production are not. This is also where AI is genuinely strong: reading many statements and noticing inconsistencies faster than a human reviewer. It is weak where domain knowledge decides what is actually correct, so the human role is to judge and resolve.

## Learning Objectives

- Recognize common forms of ambiguity in requirements.
- Find gaps, duplicates, and conflicts in a requirement set.
- Run a structured review using checklists and AI assistance.
- Resolve conflicts through stakeholder decisions and record them.
- Prioritize requirements using a transparent method.

## 1. Forms of Ambiguity

| Type | Example | Problem |
|---|---|---|
| Vague term | "quickly", "appropriate", "user-friendly" | No shared measure |
| Undefined term | "active workspace" | Different meanings per reader |
| Pronoun / reference | "It shall notify them when it changes." | What is "it"? Who is "them"? |
| Scope ambiguity | "All imported items and themes shall be deleted" | Both, or each? |
| Quantifier | "Most users", "several items" | No threshold |
| Logical | "A or B and C" | Order of precedence |
| Passive voice | "The data shall be encrypted." | By whom, when? |
| Unbounded list | "such as, etc., and so on" | Open-ended |
| Comparative without baseline | "faster", "better" | Than what? |

Fix ambiguity by defining terms in the glossary, replacing vague words with measures, and rewriting sentences so the subject and object are explicit.

## 2. Gaps

A gap is something the system must handle that no requirement addresses.

Typical gap sources:

- **Roles and permissions:** what can each role do in each function?
- **Lifecycle:** create, read, update, delete, archive, restore.
- **Error and exception handling.**
- **Data:** limits, formats, retention, deletion.
- **Interfaces:** failure behavior of external systems.
- **Non-functional areas:** accessibility, audit, backup.
- **Operations:** monitoring, support, administration.

A useful technique is a **CRUD and role matrix**: list each entity (feedback item, theme, summary, workspace) against create/read/update/delete/export, per role. Empty or inconsistent cells are potential gaps.

## 3. Duplicates and Conflicts

**Duplicates:** the same need stated twice, with risk of drifting apart when one is changed.

**Conflicts** come in several kinds:

| Kind | Example |
|---|---|
| Direct contradiction | FR-A: items shall be permanently deleted on request. FR-B: all deleted items shall be retained 90 days. |
| Quality trade-off | Detailed audit logging versus a strict response-time target |
| Stakeholder conflict | Support wants full customer text visible; legal wants personal data masked |
| Priority conflict | Two "Must" requirements cannot both fit the schedule |
| Constraint conflict | Data must stay in the EU, but the chosen email provider processes data elsewhere |

Look especially at requirements involving the same entity or the same quality attribute.

## 4. A Structured Review

Review in passes, each with a different lens:

1. **Individual quality:** atomic, unambiguous, verifiable, feasible.
2. **Terminology:** every term defined and used consistently.
3. **Completeness:** CRUD/role matrix, lifecycle, exceptions, NFR categories.
4. **Consistency:** compare requirements on the same entity, rule, or quality attribute.
5. **Traceability:** each requirement has a source and linked criteria.
6. **Feasibility and cost:** discuss with engineers where something looks unreasonable.

Record each finding in a log:

| ID | Requirement(s) | Issue type | Description | Proposed fix | Owner | Status |
|---|---|---|---|---|---|---|
| AMB-001 | FR-THM-004 | Undefined term | "Active theme" not defined | Add glossary entry | PO | Open |
| CON-001 | FR-ADM-002, NFR-PRV-003 | Contradiction | Retention vs. deletion | Stakeholder decision | Legal, PO | Open |

## 5. Use AI as a Review Assistant

AI can scan the whole set for patterns that are tedious for people. Give it the requirements and the glossary and ask for **findings with citations**.

```text
Act as an independent requirements reviewer.

Inputs:
- Glossary: [paste]
- Requirements (with IDs): [paste]

Tasks:
1. List ambiguous wording. Quote the exact phrase and the ID.
2. List terms used but not defined in the glossary.
3. List pairs or groups of requirements that may conflict. Explain
   the conflict and cite both IDs.
4. List possible duplicates.
5. List gaps, using these lenses: roles and permissions, data
   lifecycle, error handling, external interfaces, non-functional
   categories.

Rules:
- Cite requirement IDs for every finding.
- Distinguish "definite defect" from "possible issue needing
  confirmation".
- Do not rewrite the requirements yet.
```

Expect false positives. Verify every finding by reading the cited requirements. A finding that cannot be traced to specific text is noise. Equally, AI may miss domain-level conflicts that only a subject-matter expert can see, so use it as an additional reviewer, not the only one.

## 6. Resolving Conflicts

A conflict is resolved by a decision, not by wording. Steps:

1. **Clarify:** confirm both requirements' sources and rationale.
2. **Check whether it is a real conflict:** sometimes scope or conditions differ.
3. **Explore options:** satisfy both, scope each separately, or choose one.
4. **Escalate if needed:** to a stakeholder with authority.
5. **Decide and record:** what was decided, by whom, when, and why.
6. **Update affected requirements** and mark the log entry closed.

Example resolution: "Deleted items shall be removed from user view immediately and permanently erased from storage within 30 days; backups are purged within 90 days." Decision recorded: approved by the product owner and the data protection officer.

Never silently "pick" one requirement. Silent resolution hides a stakeholder disagreement that will return.

## 7. Prioritization

When all requirements are "high priority", none are. Use a simple method with explicit criteria.

**MoSCoW**

| Level | Meaning |
|---|---|
| Must | Without it the release has no value or is unacceptable |
| Should | Important, but a workaround exists |
| Could | Desirable if capacity allows |
| Won't (this time) | Agreed to be out of this release |

Add a rationale for each Must, and limit the proportion of Musts. Prioritize with stakeholders, and base the ranking on value, risk, dependency, and cost rather than the loudest voice. AI can organize and summarize the trade-offs, but the decision belongs to the accountable owner.

## 8. Practical Exercise

Review the SignalDesk requirement set you have written.

1. Build a CRUD and role matrix for at least four entities and four roles. Note every gap.
2. Run the AI review prompt. Verify each finding and classify it as confirmed, rejected, or needs a decision.
3. Find at least three ambiguities, two gaps, and two potential conflicts (real or realistic).
4. Resolve each in the log, with the decision, rationale, and owner. Mark clearly any resolution that only a real stakeholder can make.
5. Prioritize all requirements using MoSCoW with rationale for every Must.

## Verification

You are ready to continue when:

- Findings are logged with IDs, issue types, owners, and statuses.
- Each AI finding has been verified against the cited text.
- Conflicts are resolved by recorded decisions, not silent edits.
- Glossary updated for newly defined terms.
- Every requirement has a priority and every Must has a rationale.

## Key Takeaways

- Ambiguity, gaps, and conflicts are normal; finding them early is the goal.
- Review in passes with different lenses, and log every finding.
- AI scans large sets quickly but produces false positives and misses domain conflicts.
- Conflicts are resolved by recorded decisions from accountable people.

## What's Next?

A clean set of requirements still needs to stay connected to its sources, designs, and tests as the project evolves. Next, we build traceability and a change-control process.
