---
layout: course
title: "AI-Assisted Software Development"
course_id: ai-software-development
description: "A practical, AI-native course for turning a plan into working software: AI coding assistants, prompting, implementation, refactoring, code review, Git, legacy code understanding, and human-in-the-loop development."
permalink: /courses/ai-software-development/
level: "Intermediate"
status: "Complete"
image: images/courses/ai-powered-software-engineering/ai-assisted-software-development.png
---

## About this course

Planning produces intentions. Development produces evidence. Until software runs, passes its checks, and survives contact with a user, everything before it is a hypothesis.

This course continues from *AI-Powered Project Management*. There, you produced a Project Management Plan: a charter, a backlog, a first sprint plan, estimates, and a risk register. Here, the team starts building. You will set up a repository, work with AI coding assistants, implement the first vertical slices, refactor, review, and manage change with Git, and you will finish with a working, runnable product increment.

AI coding assistants can write a great deal of code very quickly. They cannot know your architecture decisions, your users, or your definition of "correct" unless you tell them, and they cannot be held accountable for what ships. The central idea of this course is simple: **AI accelerates the typing; people remain responsible for the thinking, the verification, and the result.**

## The shared case study: SignalDesk

We continue with **SignalDesk**, the fictional SaaS concept for small B2B software companies. The team builds the MVP defined in the SRS, on the architecture documented earlier: a modular monolith with a background worker, a relational database, and an evidence-backed summary workflow, following the backlog and first sprint plan from the Project Management Plan.

Code examples use Python and a relational database purely for illustration. The concepts, prompts, and practices are language-neutral; use your own stack. If you did not complete the earlier courses, each lesson states the inputs it uses, clearly marked as illustrative.

## What you'll learn

- Choose and configure AI coding assistants, and understand their strengths and failure modes.
- Write prompts and project instructions that provide the right context, constraints, and acceptance criteria.
- Use Git so that AI-assisted work stays small, reviewable, and reversible.
- Create a project skeleton that enforces your architecture and quality checks from day one.
- Implement features as vertical slices, from specification to verified code.
- Implement data, API, and background-job code safely, including multi-tenant concerns.
- Refactor in small, behavior-preserving steps.
- Review AI-generated and human-written code effectively.
- Understand unfamiliar and legacy code with AI while verifying every claim.
- Apply human-in-the-loop practices: autonomy levels, checkpoints, and team policy.

## Who this course is for

Software engineers, tech leads, engineering managers, and technical founders who want to use AI coding tools productively and responsibly.

You should be able to read and write code in at least one language and have used Git at a basic level.

## How to use AI in this course

The prompts are model-agnostic and do not require paid or proprietary tools. Whether you use an editor plugin, a chat interface, or a terminal agent, the same principles apply: give precise context, ask for small steps, and verify the results.

Four rules apply throughout:

1. **You own what you commit.** Code written by AI is your code once you commit it. If you cannot explain it, do not merge it.
2. **Verify, do not trust.** Run it, test it, read it. Fluent output is not correct output.
3. **Keep steps small.** Small changes are easier to specify, review, and revert.
4. **Protect what is not yours.** Do not paste secrets, personal data, customer data, or proprietary code into tools you have not approved. Respect licenses.

## Course deliverables

By the end, you will have a **Working Software Product** increment for SignalDesk (or your own project), including:

1. A repository with a documented structure, conventions, and a CI-ready quality gate.
2. An assistant instruction file and a small prompt library for the project.
3. A walking skeleton that runs end to end from a clean checkout.
4. At least two implemented, verified vertical slices (for SignalDesk: feedback import and evidence-linked listing).
5. Database migrations, an API with a documented contract, and a background job.
6. A refactoring log and a review log showing what was changed and why.
7. A legacy-code or unfamiliar-code map for one dependency or inherited component.
8. A team policy for AI-assisted development.
9. A release-candidate tag, a demo script, and a short handoff note for quality engineering.

## Curriculum

Work through the lessons in order. Each lesson adds a concrete artifact to the project.

## Definition of done

A working software product is not a pile of generated code. It is software that runs from a clean checkout, does what the accepted requirements say, is understood by the people who maintain it, is protected by checks that fail when it breaks, and can be changed safely tomorrow.
