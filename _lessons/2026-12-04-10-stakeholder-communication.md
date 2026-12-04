---
layout: lesson
title: "Stakeholder Management and Communication"
description: "Analyze stakeholders, plan communication, run effective reviews and reports, and handle bad news, conflict, and change."
course: ai-project-management
lesson: 10
permalink: /courses/ai-project-management/10-stakeholder-communication/
---

# Stakeholder Management and Communication

## Introduction

Projects rarely fail because of one technical problem alone; they fail because expectations diverge from reality and nobody noticed in time. Stakeholder management is the practice of understanding who cares about the project, what they expect, and how to keep expectations and reality aligned.

Communication is the mechanism. Good project communication is regular, honest, tailored, and especially clear when news is bad.

## Learning Objectives

- Analyze stakeholders by influence, interest, and expectations.
- Build a communication plan with audience, purpose, content, channel, and cadence.
- Run effective sprint reviews, status reports, and steering meetings.
- Communicate bad news, delays, and trade-offs constructively.
- Manage conflict and change requests with structured decision-making.
- Use AI to draft and adapt communications while retaining accountability.

## 1. Revisit the Stakeholder Map

You created stakeholder registers in the requirements course. For project management, update them with what stakeholders need **from the project's progress**.

| Stakeholder | Interest | Influence | Expectation | Preferred communication |
|---|---|---|---|---|
| Sponsor | Return, schedule, risk | High | Honest forecasts, early warning of problems | Biweekly summary; escalations at once |
| Product owner | Scope and value | High | Regular decisions, visible trade-offs | Daily availability; sprint events |
| Pilot customers | Usable product, support | Medium | Clear timelines, responsive contact | Onboarding emails; short calls |
| Operations / support | Supportability | Medium | Early involvement, runbooks | Demos; handover sessions |
| Legal / privacy adviser | Compliance | Medium | Timely review requests | Scheduled review slots |
| Engineering team | Clear goals, sustainable pace | High | Protection from thrash | Daily and sprint events |
| End users' customers (data subjects) | Privacy | Low voice, high stake | Respect for their data | Through policies and the product |

Update the map as the project evolves. Also identify **expectations that may be unrealistic** and the conversation needed to align them.

## 2. Communication Plan

For each audience define:

| Element | Question |
|---|---|
| Purpose | What do they need to know or decide? |
| Content | What information, at what level? |
| Format / channel | Meeting, written report, dashboard, chat |
| Frequency | Regular cadence and triggers for ad hoc updates |
| Owner | Who prepares and delivers? |
| Feedback | How do they respond? |

Example:

| Audience | Communication | Cadence | Owner |
|---|---|---|---|
| Sponsor | One-page progress report: status, forecast with confidence, top risks, decisions needed | Every two weeks, after the sprint review | Tech lead / project lead |
| Stakeholders | Sprint review demo of working software, with feedback collection | Every two weeks | Product owner |
| Team | Sprint events; shared board | Daily / per sprint | Team |
| Pilot customers | Onboarding sessions; release notes; support channel | Per milestone | Product owner |
| Escalation | Direct conversation, then written summary | When a trigger is hit | Project lead |

Avoid information overload: the best plans are short and are followed.

## 3. The Sprint Review as a Communication Tool

The sprint review is not a status meeting; it is an inspection of the increment with stakeholders. Make it effective:

- Demonstrate **working software** against the sprint goal, not slides.
- Show what changed in the plan, backlog, and forecast.
- Ask for specific feedback and decisions.
- Capture feedback and convert it into backlog items.
- Share the outcome with people who could not attend.

Stakeholders who see working software every two weeks seldom face surprises at the end.

## 4. Status Reports That Get Read

A useful report fits on one page and has a consistent structure:

1. **Summary:** overall status in two sentences; whether the plan changed.
2. **Milestones:** status and forecast with confidence.
3. **Progress:** what was completed, with demonstrable results.
4. **Risks and issues:** top items, trend, and actions.
5. **Decisions needed:** from whom, by when, and the consequence of delay.
6. **Next period:** goals.
7. **Metrics:** a few key charts.

Use plain language. Avoid green-amber-red status without defined meaning; if you use them, define them (for example: amber means the forecast at 85% confidence is more than one week beyond target). Report **facts and evidence**, not reassurance.

## 5. Delivering Bad News

Delays and problems are normal. How you handle them determines trust.

Principles:

- **Early.** Bad news does not improve with age. Tell stakeholders when the trigger is hit, not when the date is missed.
- **Honest.** Share what you know, what you do not know, and when you will know more.
- **Specific.** State the impact in their terms (date, scope, cost, risk).
- **With options.** Do not present a problem without choices and a recommendation.
- **Accountable.** Explain what you are changing to prevent recurrence, without blaming individuals.

A simple structure:

```text
1. What happened (facts).
2. Impact on objectives, with ranges and confidence.
3. Cause (if known) and what is still unknown.
4. Options with trade-offs: reduce scope, adjust date, add capacity, accept risk.
5. Recommendation and the decision needed, by when.
6. Next update.
```

Example: "The search spike shows p95 of 1.6 s at 50,000 items, above the 1 s target. This puts the pilot-ready milestone at risk by two to three weeks. We see three options: (A) adopt a dedicated search engine, adding about two weeks and operational complexity; (B) limit the pilot to workspaces under 10,000 items, with no delay; (C) tune indexing further, uncertain. We recommend A, because... We need a decision by Friday to protect the date."

## 6. Managing Expectations, Conflict, and Change

- **Surface differences early.** When two stakeholders want incompatible things, bring them into the same conversation with the trade-offs, and let the accountable owner decide.
- **Use the change process.** New requests are assessed for impact on scope, time, cost, risk, and quality, then accepted, rejected, or deferred by the decision owner. Show the trade-off: "To add X, we propose deferring Y, or moving the date by Z."
- **Say "not now" with reasons.** A visible backlog and an explicit "later" are better than silent acceptance and later failure.
- **Keep decision records.** A short log of decisions, who made them, and why, protects against revisionism.
- **Escalate by thresholds.** Use the escalation rules from the charter; escalation is a normal part of governance, not a failure.

## 7. Communicating Within the Team

Team communication matters as much as stakeholder communication.

- Keep the sprint goal visible.
- Make impediments visible and treat them as the team's and manager's business to remove.
- Share context: why the work matters, what stakeholders said.
- Protect focus: filter and batch stakeholder requests.
- Encourage candor: people must be able to report problems without fear.

## 8. Using AI Responsibly in Communication

AI is helpful for drafting reports, adapting a message to an audience, summarizing meeting notes, and preparing difficult messages. It must not be the source of facts, and sensitive information must be handled according to your data policies.

```text
Act as a project communications assistant.

Facts (verified by me):
- [what happened, with numbers and dates]
- [impact on milestones and forecast, with ranges]
- [options with costs and risks]
- [decision needed, from whom, by when]

Audience: [sponsor / technical team / pilot customer].

Draft a clear, concise message that follows this structure: what
happened, impact, cause and unknowns, options, recommendation, and
decision needed.

Rules:
- Use only the facts provided; do not add reassurances, causes, or
  dates.
- Plain language, no blame, no jargon for non-technical audiences.
- Keep it under 250 words.
```

You then edit for tone and accuracy and send it under your name. Before sending, check numbers, dates, commitments, and anything that could be read as a promise. Avoid pasting confidential or personal data into unapproved tools.

AI can also adapt one fact base into several audience-specific versions (sponsor, team, customers), ensuring consistency of facts and differences of emphasis.

## 9. Practical Exercise

For SignalDesk (or your own project):

1. Update the stakeholder register with project-relevant expectations, influence, and communication preferences.
2. Write the communication plan: audience, purpose, content, channel, cadence, and owner.
3. Create the one-page report template and fill it with sample (labeled) data.
4. Define status color meanings with explicit thresholds.
5. Write a bad-news message for a plausible scenario (for example the search spike result above), with options and a recommendation. Generate a draft with AI using verified facts, then edit it.
6. Define your change-request and escalation procedure with decision owners and turnaround times.

## Verification

You are ready to continue when:

- Stakeholders and their expectations are documented and current.
- The communication plan covers each audience with purpose and cadence.
- Reports contain forecast with confidence, risks, and decisions needed.
- Status indicators have defined meanings.
- A bad-news message follows the structure with options and a recommendation.
- Change and escalation procedures name decision owners.

## Key Takeaways

- Stakeholder management aligns expectations with reality, continuously.
- Communicate regularly, in the audience's terms, using working software and evidence.
- Deliver bad news early, honestly, and with options.
- AI drafts and adapts messages; you verify the facts and own the message.

## What's Next?

In the capstone, you assemble all the artifacts into a complete Project Management Plan and review it as a whole.
