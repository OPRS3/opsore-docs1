---
title: SLA & OLA
description: Response and resolution targets, the policy matching order and escalation levels.
sidebar:
  order: 8
---

- **SLA (Service Level Agreement)** — the promise made to users: how quickly you will **respond** and how quickly you will **resolve**.
- **OLA (Operational Level Agreement)** — the agreement between internal teams that makes the SLA achievable.

**Where to find it:** `Admin Center → Automation → SLA & OLA`

## What an SLA policy contains

Every policy has:

- **Priority** — the priority it applies to (critical, high, medium, low).
- **Criteria** — extra conditions (such as *Site is Head Office*).
- **Response target** — how soon the first response is due.
- **Resolution target** — how soon the full fix is due.
- **Business hours** — the [business calendar](/docs/product-documentation/admin/instance-config/#business-calendar) the timer runs on.
- **Escalation levels** — what happens as time runs out.

### Example policies

| Policy | Applies when | Response | Resolution |
| --- | --- | --- | --- |
| Critical SLA | Priority = Critical | 15 min | 2 hours |
| Medium SLA | Priority = Medium | 2 hours | 8 hours |
| Low SLA | Priority = Low | 8 hours | 1 day |

*(These are only examples — set your own targets according to your team's capacity.)*

## How a policy is matched

This is the most important rule:

1. SLAs for the ticket's **site** are tried first, then SLAs for **all sites**.
2. Within each group, **top to bottom**.
3. The ticket gets the **first** policy whose priority and criteria match.

Use a policy's **arrows** to change the order.

:::caution
Order matters. If a general policy (*Priority = Medium*) sits above a specific one (*Priority = Medium and Site = Head Office*), then with the same site scope the specific one will never apply. **Keep specific policies at the top.**
:::

## Creating a new SLA policy

1. Click **Add SLA Policy**.
2. Give it a name, a priority and (optionally) criteria.
3. Fill in the response and resolution targets.
4. Pick the business hours calendar.
5. Save and move it to the right position in the list.

## Escalation levels

Add an escalation to a policy with **Add Level**. Each level triggers at a **percentage** (0% to 100% = due) and takes an action.

Examples:

- **At 75% → Notify Assignee** — "SLA warning: 75% of the resolution time has elapsed."
- **At 50% → Escalate to Group** — the ticket moves to an escalation group.

Escalation levels can also reassign, change priority and raise in-app alerts.

### Turning off SLA escalation mails

At the top there is a **"Disable all SLA based mail escalations"** toggle. When on, escalation levels **still run** (reassign, priority, in-app alerts) — only their **emails** stop. Handy during testing or a migration.

## Clear policy cache

If new tickets still get the old policy after you change one, press **Clear policy cache**.

## When the SLA pauses

- The timer runs only during **business hours**.
- The SLA can pause while a ticket is **Pending / On Hold** (for example, while waiting for a purchase).

## Where to see how SLAs are doing

- The **SLA block** and **SLA tab** on every ticket's detail page.
- The **SLA Compliance** column in the Incidents list.
- The [SLA Dashboard](/docs/product-documentation/service-desk/sla-dashboard/) — compliance for the whole team.

## Common mistakes

| Mistake | Result |
| --- | --- |
| Targets that are too short | Almost every ticket breaches — the dashboard becomes useless. |
| Wrong business calendar or timezone | The target falls due at the wrong time. |
| No escalation level | Nobody knows until the breach has happened. |
| Policies in the wrong order | The specific policy never applies. |
