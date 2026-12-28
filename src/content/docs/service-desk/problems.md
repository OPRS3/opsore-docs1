---
title: Problems
description: Problem Management — root cause analysis, work queues and Known Errors.
sidebar:
  order: 3
---

A **Problem** is the **root cause** behind recurring incidents. Fixing an incident puts out the fire; solving a problem removes what started it — so that future incidents never happen.

**Where to find it:** left navigation → **Prob** (Problems)

## Problem list

Status tabs: **All · Open · Assigned · Under Analysis · Resolved · Closed**

Columns: **ID** (such as `PRB000…`), **Title**, **Status**, **Priority**, **Assignee**, **Signals**, **Linked** (how many incidents are linked), **Due Date**, **Updated**, and the **Major** flag.

Select rows to **Change Status**, **Assign** or **Delete** from the top.

## Work queues

Above the list, **Work Queues** show where attention is needed:

| Queue | Meaning |
| --- | --- |
| **Overdue prevention** | Problems whose due date is running out. |
| **RCA attention** | Problems with root cause analysis pending. |
| **Approval queue** | Waiting for approval. |
| **Unpublished known errors** | A known error exists but is not published. |
| **Prevention follow-up** | Follow-up on a preventive action is outstanding. |
| **Recurrence hotspots** | Where incidents keep coming back. |
| **Closure ready** | Ready to be closed. |

The **Insights & Recommended Actions** panel alongside gives suggestions.

## Creating a new problem

Click **New Problem**. The form sections are:

### Details

- **Reported By**, **Site** `*`, **Department** `*`
- **Group** and **Technician** — who will own it.
- **Impact** and **Urgency** → **Priority** is derived from them.
- **Status** — a new problem always starts as **Open** and advances through the workflow.
- **Due By Date**

### Classification

**Category → Sub Category → Item**

### Impact & Relationships

- **Assets and CIs involved**
- **Linked Incidents** — the incidents that led to this problem.
- **Linked Changes** — the change raised for the fix.

### Description

- **Title** `*` and **Description** `*`
- **Symptoms**, **Business Impact**
- **Workaround** — optional at intake.

:::caution
A **validated workaround** is required before a Known Error (KEDB) can be published. You can leave it empty at first, but it must be filled in at publication time.
:::

Attachments are uploaded **after the problem is saved**. **Select Template** at the top lets you start from a pre-filled [problem template](/docs/product-documentation/admin/templates-forms/).

## Root Cause Analysis (RCA)

Opsore supports three RCA methods:

- **5 Whys** — ask "why?" five times to reach the root.
- **Fishbone** — sort causes into categories.
- **Fault Tree** — work backwards from the failure to build a tree of causes.

The default method is set by the admin in [Problem Management settings](/docs/product-documentation/admin/customization/#problem-management).

## Known Errors (KEDB)

Once the root cause is known and the workaround is validated, the problem can be published as a **Known Error**. The next time the same issue appears, agents get the workaround immediately.

- An admin can switch on **"Approve known errors before publishing"** — then a reviewer approves each known error.
- In the Knowledge Base list, the **KEDB** column shows which article is linked to a known error.

## From problem to change

If the permanent fix needs a change to infrastructure, a **change request** is linked to the problem (the title carries a reference like `[Fix for PRB…]`). See [Changes](/docs/product-documentation/service-desk/changes/).
