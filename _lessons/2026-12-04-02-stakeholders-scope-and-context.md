---
layout: lesson
title: "Stakeholders, Scope, and System Context"
description: "Identify who has a stake in SignalDesk, define the system boundary, and record scope, assumptions, and constraints."
course: ai-requirements-engineering
lesson: 2
permalink: /courses/ai-requirements-engineering/02-stakeholders-scope-and-context/
---

# Stakeholders, Scope, and System Context

## Introduction

A requirement without a source is an opinion. Before eliciting requirements, you need to know **who** has needs and **what** the system is responsible for. Missing a stakeholder group is one of the most expensive mistakes in requirements work, because their needs surface late, usually as rework.

## Learning Objectives

- Identify and classify stakeholders, including indirect ones.
- Analyze stakeholder influence, interest, and expectations.
- Define system scope, boundary, and explicit non-goals.
- Draw a context diagram showing external actors and systems.
- Record assumptions and constraints separately from requirements.

## 1. Who Is a Stakeholder?

A stakeholder is anyone who affects, or is affected by, the system. Users are only one group.

| Category | SignalDesk examples |
|---|---|
| Direct users | Product managers, customer support leads, founders |
| Indirect users | Engineers reading a summary, executives receiving a report |
| Buyers / sponsors | Head of product, CEO of a small company |
| Operators | Whoever runs and supports SignalDesk |
| Integrators | Admins of helpdesk or email tools that SignalDesk imports from |
| Regulators / legal | Data protection officers, customers' privacy teams |
| Data subjects | Customers whose feedback is stored (they never log in) |

Data subjects are easy to forget. They have no login, yet privacy requirements exist because of them.

## 2. Stakeholder Register

For each stakeholder, record:

| Field | Purpose |
|---|---|
| Name or role | Who they are |
| Category | Direct user, sponsor, operator, etc. |
| Interest | What they care about |
| Influence | High, medium, low |
| Expectation | What they expect from the system |
| Contact / access | How you will reach them |
| Risk | What goes wrong if they are ignored |

Use an influence/interest grid to decide how to engage:

```text
High influence | Keep satisfied     | Manage closely
Low influence  | Monitor            | Keep informed
               +--------------------+---------------
                  Low interest        High interest
```

Do not rank a group as unimportant simply because it has low influence. Low-influence groups such as data subjects can carry high legal or ethical risk.

## 3. Define Scope

Scope answers two questions: what is **in** the system and what is **out**.

For the SignalDesk MVP (illustrative):

**In scope**
- Import feedback from CSV files and a forwarding email address.
- Group items into themes manually, with suggested grouping.
- Link evidence to a theme.
- Generate an evidence-backed summary for a decision.

**Out of scope (non-goals)**
- Live bi-directional sync with every helpdesk tool.
- Customer-facing feedback portals.
- Automated roadmap prioritization.
- Sentiment scoring presented as objective truth.

Explicit non-goals protect the team from scope creep and make conversations with stakeholders concrete. If your discovery dossier lists MVP non-goals, reuse them.

## 4. The System Context

A context diagram shows the system as a single box and everything it interacts with.

```text
 Product Manager ----->+-----------------+<----- Admin
 Support Lead   ------>|                 |
                       |    SignalDesk   |-----> Email delivery service
 CSV / email  -------->|                 |-----> Identity provider
 (feedback sources)    +-----------------+
```

For every arrow, record what data or events cross the boundary. These crossings become interface requirements later. Anything inside the box is your responsibility; anything outside is a dependency, an assumption, or a risk.

## 5. Assumptions, Constraints, and Dependencies

Keep three lists, because each is handled differently.

| Item | Meaning | Example |
|---|---|---|
| Assumption | Believed true but unconfirmed | Customers can export tickets as CSV |
| Constraint | A fixed limit imposed on the solution | Data must remain in the EU |
| Dependency | Something outside your control that you rely on | An email provider supports inbound routing |

If an assumption is false, which requirements change? Record that link now; it helps with change impact later.

## 6. Use AI to Challenge the Stakeholder Map

AI is good at checking for omissions. It can suggest categories you did not consider, but you must decide whether they apply.

```text
Act as a requirements analyst reviewing a stakeholder register.

System: [short description]
Our stakeholder register:
[Paste the register.]

Tasks:
1. Identify stakeholder categories that appear to be missing.
2. Identify stakeholders whose influence or interest looks misjudged.
3. List legal, privacy, security, accessibility, or operational
   stakeholders we may have overlooked.
4. For each suggested addition, state why it might matter and mark it
   as a hypothesis.

Do not invent named people, organizations, or regulations.
```

Verify any legal or regulatory claim with a qualified source. Treat AI output as a prompt for conversation, not as legal fact.

## 7. Practical Exercise

Create three artifacts:

1. **Stakeholder register** with at least eight stakeholders, including at least two indirect ones and one data-subject group.
2. **Scope statement** with in-scope items, at least four explicit non-goals, and open scope questions.
3. **Context diagram** with every external actor and system, and a table describing the data crossing each boundary.

Then add at least five entries each to your assumptions and constraints lists.

## Verification

You are ready to continue when:

- Every stakeholder has an interest, influence, and engagement plan.
- At least one indirect stakeholder and one data subject group are identified.
- The scope statement includes explicit non-goals.
- The context diagram shows every external actor and system.
- Assumptions, constraints, and dependencies are recorded separately.

## Key Takeaways

- A missed stakeholder group becomes late-stage rework.
- Scope is as much about what is out as what is in.
- The context diagram reveals interfaces and dependencies early.
- AI can suggest overlooked stakeholders; humans decide who matters.

## What's Next?

With stakeholders and scope defined, we can start gathering requirements. The next lesson covers elicitation techniques and how to use AI to prepare, run, and synthesize them.
