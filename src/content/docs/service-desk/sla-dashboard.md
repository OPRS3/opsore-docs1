---
title: SLA Dashboard
description: Monitoring SLA compliance and breaches in real time.
sidebar:
  order: 6
---

The **SLA Dashboard** shows how well your team is meeting its response and resolution targets.

**Where to find it:** `More → Analytics & Workbench → SLA Dashboard`

## Numbers at the top

| Card | Meaning |
| --- | --- |
| **Compliance Rate** | The percentage of tickets with an SLA that are within target. |
| **Breached (30d)** | How many tickets breached their SLA in the last 30 days. |
| **Currently late** | How many tickets are running past their target right now. |
| **At Risk** | Tickets close to breaching. |
| **Compliant** | Tickets within target. |

## Charts

- **30-Day Compliance Trend** — Met vs Breached per day.
- **Breaches by Priority** — breaches for critical, high and medium.

## Active Tickets – SLA Status

The table below lists every active ticket: **Ticket, Subject, Priority, SLA Policy, Status, Time Remaining**.
Filters: **All SLA states** and **All priorities**.

The **SLA Policy** column tells you which policy was applied to a ticket — useful for debugging when the wrong SLA seems to have been picked.

Narrow the scope with **"All sites · All groups"** at the top, and open more reports with **More reports**.

## Why SLAs breach — a checklist

1. **Is the ticket sitting unassigned?** Check the *Unassigned* tab in the Incidents list.
2. **Wrong priority?** Were urgency and impact chosen correctly?
3. **Is the business calendar right?** The SLA timer runs on business hours — a wrong calendar or timezone produces a wrong target.
4. **Are the policy targets realistic?** Very short targets (such as a 10-minute resolution) will breach almost every time.

SLA policies are set here: [SLA & OLA](/docs/product-documentation/admin/sla-ola/)
