---
title: Changes
description: Change Management — change types, stages, risk scoring, CAB approval and raising a new change.
sidebar:
  order: 4
---

A **Change** is a **planned modification** to IT infrastructure — such as a firewall rule update, a server upgrade or a new software rollout. The goal of Change Management is to make changes in a controlled way: risk is assessed, approval is given, and if something goes wrong it can be rolled back.

**Where to find it:** `More → Operations → Changes`

## Change types

| Type | When |
| --- | --- |
| **Standard** | Pre-approved, low-risk, repeatable work. |
| **Normal** | Full CAB review and approval workflow. |
| **Emergency** | Urgent — expedited review path. |

## Stages

Every change passes through stages. The same stages are the tabs above the list:

**Submission → Planning → CAB Evaluation → Implementation → UAT → Release → Review → Close**
(and **Rollback** when needed)

Each stage has a **status** inside it — shown in the list as `Stage › Status`, such as `CAB Evaluation › Pending CAB Approval` or `Submission › Requested`.

## Change list views

These views are at the top:

- **List** — the normal table.
- **FSC** — Forward Schedule of Change (a calendar-style schedule).
- **Dashboard** — change metrics.
- **CAB** — the Change Advisory Board view.
- **Trash** — deleted changes.

Ready-made **saved views**: *Risky & open*, *This week*, *My changes*, *Awaiting my approval*. Filters: **All Types, All Priority, All Risk**. Save your own filter with **Save view**.

Columns: **ID** (`CHG000…`), **Title**, **Stage › Status**, **Priority**, **Risk** (with score), **Assignee**, **Planned** dates, **Approval**, **Created**.

## Raising a new change

Click **New Change**.

### 1. Type & template

- Pick the **Type**: Standard, Normal or Emergency.
- **Template** — follows from the type (such as *General Template*).
- **Workflow** — moves the change through its stages.

:::caution
The workflow is **fixed once the change is created** — it cannot be changed later. Choose the type and template carefully.
:::

### 2. Essentials

- **Title** `*`, **Description** `*`
- **Planned start** `*`, **Planned end** `*` — times are in the organisation's timezone.
- **Site** `*`, **Department** `*`

### 3. Risk

Pick **Impact**, **Urgency** and **Inherent risk** `*`. These produce a **risk score**, which decides how many approvals the change needs.

Example: *High Risk · 9 → Needs 2 approvals · CAB review*. Click "How it's scored" to understand the scoring.

### 4. Plans

- **Rollout / implementation plan**
- **Test plan** `*`
- **Backout / rollback plan** `*`
- **Impact analysis**

### 5. People & roles

- **Requester** — yourself, or "Raise it for someone else".
- **Change Owner** — the technician who owns the change.
- **Roles** — the change's other roles (such as implementer, reviewer).

### 6. More details & Scope

- Assignment group, category, maintenance window.
- **Affected CIs / assets** — filling this in enables **collision detection** and impact reporting.

### Ready to submit

The panel on the right shows what is still missing (Title, Description, Planned dates, Site, Department, Risk, Test plan, Backout plan). Once everything is complete, click **Submit change**.

## CAB approval

Normal changes go to the **CAB Evaluation** stage, where CAB members vote.

- **Rejecting** always needs a reason (at least 5 characters).
- An admin can also make a comment mandatory when **approving**.
- If a CAB vote stays undecided past the set time, the change's **Change Manager** can be added as an approver. Nothing is ever approved automatically.

Your pending approvals appear in **Quick actions** in the top bar and in the *Awaiting my approval* view.

## Conflicts and freeze periods

When a change is scheduled, Opsore checks:

- **Collision** — is there another change on the same CI at the same time?
- **Blackout windows** — fixed weekly times when changes are not allowed (such as a payroll freeze).
- **Freeze periods** — date ranges in which no change may be scheduled. **Emergency changes** are not stopped by these.

Settings: [Conflict Detection](/docs/product-documentation/admin/automation/#conflict-detection) · [Change Management settings](/docs/product-documentation/admin/customization/#change-management)
