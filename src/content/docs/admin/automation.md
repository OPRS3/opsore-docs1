---
title: Automation
description: Business rules, workflows, status workflows, closure rules, recurring tickets, delegation and conflict detection.
sidebar:
  order: 9
---

Automation means less manual work — rules, life cycles, schedules, closure, delegation, workflows and conflicts.

**Where to find it:** `Admin Center → Automation`

SLAs have their own page: [SLA & OLA](/docs/product-documentation/admin/sla-ola/)

## Business Rules

The **Business Rules Engine** automatically **assigns, categorizes, prioritizes** and **routes** tickets based on conditions.

Every rule has the shape: **When** (trigger) + **If** (condition) → **Then** (action).

### Triggers

- **On create** — as soon as a ticket is created.
- **On SLA breach** — when the SLA is breached.

### Examples

- When a ticket is created and the Subject contains "VPN" → set Priority to **Critical**.
- When a ticket is created and the Category is **Network** → assign the **Network** group.
- When a ticket breaches its SLA and Priority is Critical → **escalate** to the manager and send a notification.

### Rule types (tabs)

**Business Rules · Auto-Assignment · Auto-Categorization**

The **Technician Auto Assign** sub-page holds the settings for automatic assignment to technicians.

### Priority and order

Every rule has a priority number (such as `P10`, `P50`, `P100`) — rules run in that order. When a **Stop processing** rule matches, the rules after it do not run.

### Tools

| Button | What it does |
| --- | --- |
| **Add rule** | A new rule. |
| **Templates** | Ready-made rule templates. |
| **Simulate** | Test a rule before making it live. |
| **Graph** | A visual flow of the rules. |
| **Export / Import** | Move rules from one tenant to another. |

:::caution
Watch for warnings in the rule list — such as **"Deleted reference"** (the group or category the rule pointed to has been deleted) or **"Covers only some sites"**. Rules like these quietly stop working.
:::

## Workflows

In **Workflows** you **draw** how a record moves from start to finish: statuses, conditions, approvals, tasks and notifications. They exist for service requests, incidents, problems and changes.

### Draft vs Published

- Records always run the **published version**.
- Edits stay in a **draft** until you **publish**.

So you can edit a live workflow at your own pace without breaking it.

### Example: New Laptop Request

1. Department head approval (CIO first for a non-standard model).
2. Allocate from store.
3. No stock → a purchase request is raised, and the request goes **On Hold** (SLA paused) until the goods arrive.
4. Purchase rejected or cancelled → the requester is told and the request is rejected.

### What is on the page

- **New Workflow** / **New from template**
- **Workflow runs** — which workflow ran on which record, and how.
- **Approval library** — reusable approval steps.
- **Webhook credentials** — for calling external systems from a workflow.

The list shows each workflow's **Status** (Published v2 / Draft), the count of **Nodes**, **Last updated** and the **Active** toggle.

## Status Workflows

This decides **which status can move to which** — separately for Incidents, Service Requests and Problems.

Each status has its *Allowed next statuses*. For example, from **Open**: In Progress, Pending, Resolved, Closed, Cancelled.

- **Save Workflow** — save the changes.
- **Reset to Default** — go back to the defaults.

:::caution
A transition switched off here is **rejected by the server** when an agent tries it. Keep at least one path open to a terminal status (Closed/Cancelled), or tickets will get stuck.
:::

Changes move by stage and status — that is configured under `Customization → Change Management → Stage & Status`.

## Closure Rules

What an Incident, Problem or Change needs before it can be **resolved and closed**.

### Closing tickets

- **Require a solution** — the agent describes the fix when resolving.
- **Require all tasks completed** — every task must be done.
- **Require satisfaction survey** — the requester is asked for a rating.
- **Auto-close resolved tickets** — a resolved ticket nobody reopened is closed automatically after this many days. `0` = off.

### Required to resolve

A ticket **cannot be resolved** while a field ticked here is empty. Agents see these fields marked `*`.

- **Assignment** — Group, Technician
- **Classification** — Category, Subcategory, Item, Priority, Urgency, Impact
- **Where** — Site, Department, Location
- **Resolution** — Solution type

## Scheduled Tasks

Recurring automated tasks and jobs.

## Recurring Tickets

Incidents raised **automatically on a schedule** — such as "Server backup check" every Monday or "Patch review" every month. Create one with **New Recurring Ticket**.

## Delegation

When you are on leave, hand your **approvals to someone else** so that requests are not stuck until you return.

## Conflict Detection

Stops changes from clashing with each other or with freeze windows.

### Overlapping changes

- **Enable collision detection**
- **Max concurrent changes**

### Weekly blackout windows

Turn on **Enforce blackout windows** and write the windows — one per line, in this format:

```text
Name|day numbers|HH:MM|HH:MM
```

Example:

```text
Payroll freeze|5|21:00|23:59
```

- Day numbers: `0` = Sunday … `6` = Saturday.
- The start time is **inclusive** and the end time **exclusive** (`00:00|06:00` blocks 05:59, not 06:00).
- An end time earlier than the start wraps past midnight.
- **Blackout window timezone** — the organisation's timezone by default.

### Freeze periods

Date ranges in which no change may be scheduled (**From, To, Reason**).

:::note
**Emergency changes** are not stopped by freeze periods.
:::
