---
title: Customization
description: How incidents, problems and changes behave, custom fields, KB access, Assets & CMDB settings and the user survey.
sidebar:
  order: 6
---

This is where you decide **how** incidents, problems, changes, fields and knowledge behave.

**Where to find it:** `Admin Center → Customization`

## Incident Management

Incidents track disruptions to normal service. Three lists are configured here:

### Pending reasons

Why a ticket was put on hold. Defaults:

- Awaiting customer response
- Awaiting vendor response
- Awaiting parts/hardware
- Awaiting approval
- Awaiting third-party
- Scheduled maintenance window

### Solution types

How a ticket was fixed. Defaults: *Workaround, Permanent fix, Configuration change, Software update, Hardware replacement, User training, No action required*.

### Followup types

Channels used to follow up: *helpdesk, phone, email, chat*.

### Priority Matrix

The **Priority Matrix** sub-page defines which **priority** results from each combination of **urgency × impact**. Agents do not choose priority themselves — this matrix derives it, and the [SLA](/docs/product-documentation/admin/sla-ola/) is applied from that priority.

## Problem Management

Settings for root cause analysis and known error management:

- **Default RCA method** — preselected on a new analysis: *5 Whys, Fishbone* or *Fault Tree*.
- **Auto-link related incidents** — matching incidents are linked to the problem automatically.
- **Approve known errors before publishing** — a reviewer approves each known error.

Sub-page: **Known Errors (KEDB)**.

## Change Management

The CAB and the risk assessment framework. These settings are **tenant-scoped**; anything not set here falls back to the global default.

### Change Requirements

What is mandatory before a change can proceed:

- Require **risk assessment**
- Require **test plan**
- Require **backout plan**
- Require **PIR on closure** (Post-Implementation Review)
- Require a **comment to approve**

:::note
**Rejecting** always needs a reason (at least 5 characters) — this cannot be switched off.
:::

- **Escalate an undecided CAB vote after (hours)** — after this many hours the change's Change Manager is added as an approver. `0` = never. Nothing is ever approved automatically.

### Emergency changes

- **Auto-approve emergency changes** — emergency changes are approved without the CAB.

:::caution
Turn this on with care. Emergency means fast, not unreviewed — do keep a review afterwards.
:::

### Risk-driven governance

With **Enable risk-driven workflow** on, the risk score drives approvals, readiness and scheduling guidance:

- High-risk and critical-risk **score thresholds**
- **Minimum approvals** for high-risk and critical-risk
- **Suggestion horizon (hours)**

### Sub-pages

**Stage & Status · Change Roles · CAB · Risk Matrix**

## Custom Fields

Add your own fields to any entity type (Tickets, Assets, Problems, Changes, CIs) **without code**.

1. Click **New Field**.
2. Pick the entity type, the field name and its type.
3. Set **Required** and **Active**.
4. Use **Order** to decide its position on the form.

The **Custom Dropdowns** sub-page holds the lists of dropdown options.

## KB Access Control

Which **role** and **audience** can see knowledge. This decides which articles requesters can see and which are for the internal team only.

## Assets & CMDB settings

`Admin Center → Assets & CMDB`:

- **Asset Configuration** — asset types, lifecycle settings and CMDB settings.
- **CI Classes** — Configuration Item classes and their metadata (such as Server, Application, Database).
- **Relationship Types** — the vocabulary of relationships between CIs.

## User Survey

`Admin Center → User Survey` — collecting feedback from the requester after a ticket is resolved.

### Survey Settings

- **Send satisfaction surveys** — on/off. Even when off, a workflow's *Send Survey* step can still send one.
- **Send when the ticket is** — such as *Resolved*.
- **Wait before sending (hours)** — `0` means at the next check (every 5 minutes).
- **How often** — such as *Every ticket*.
- **Survey stays open (days)**
- **Welcome message, Comment box label, Thank-you message**

### Other tabs

- **Define Survey** — the questions and the answer scale.
- **Survey Preview** — the survey exactly as a requester sees it.
- **Survey Results** — answered surveys and scores.

The survey invitation goes out by email and in-app; change the email wording under `Email Templates › Satisfaction survey`.
