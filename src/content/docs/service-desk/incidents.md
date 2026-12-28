---
title: Incidents & Service Requests
description: The ticket list, creating a new incident, the ticket detail page and working on a ticket.
sidebar:
  order: 1
---

In Opsore, **Incidents** and **Service Requests** live in the same list.

- **Incident** — something is broken or not working (for example, "VPN will not connect").
- **Service Request** — something is needed (for example, "I need a new laptop", "please install this software").

**Where to find it:** left navigation → **Inc** (Incidents)

## Ticket list

### Tabs and filters

- **Type tabs:** All Types · Incident · Service Request
- **Status tabs:** All · Open · In Progress · Pending · Resolved · Closed · Cancelled · Unassigned · Reopened · Escalated
- **Search box** — search by subject or ID.
- **Dropdowns:** All Incidents (whose tickets), All Types, All Priority
- **Filters** — for more detailed filtering.

### List columns

Default columns: **ID, Subject, Status, Priority, Requester, Assigned To, Category, SLA Compliance, Updated**.
The **Configure columns** button (shown as, say, `9/17`) lets you hide or show columns.

The **SLA Compliance** column shows how close a ticket is to its target — the time remaining, or how late it is (in red) once breached.

### Buttons at the top

| Button | What it does |
| --- | --- |
| **Views** | Saved views — save your filters and reuse them. |
| **Export** | Export the list. |
| **Trash** | Deleted tickets. |
| **New Incident** | Create a new ticket. |

Tick the row checkboxes to act on several tickets at once; the **⋯** at the end of each row gives that ticket's actions.

## Creating a new incident

Click **New Incident** (or **+ New** in the top bar). The form has four sections:

### 1. Request Information

- **Requester** — who the ticket is for.
- **Site** `*` and **Department** `*` — mandatory.
- **Location**, **Tags** — optional.

### 2. Assignment & Priority

- **Assignment group** and **Assigned to** — who will handle it. If left empty, the ticket can be routed by business rules or auto-assignment.
- **Source** — Self-Service Portal, Email, Phone Call, Live Chat, Monitoring Alert.
- **Urgency** and **Impact** — from Very High to Very Low.
- **Priority** — derived automatically from **urgency × impact**.

:::tip
Don't try to set priority directly. Pick the right **urgency** and **impact** — the priority matrix gives the right band, and the SLA is applied from it.
:::

### 3. Classification

- **Type** — Incident or Service Request.
- **Category** — from the [category tree](/docs/product-documentation/admin/instance-config/#categories) built by your admin.

### 4. Related Information

- **Related assets and CIs** — which device or service is affected.
- **Observers / Watchers** — people who should receive updates.
- **Short description** `*` and **Description** `*` — mandatory.
- **Attach files** — drag & drop or browse.

**Use template…** at the top lets you pick a pre-filled [incident template](/docs/product-documentation/admin/templates-forms/). When everything is filled in, click **Create Ticket**.

### AI help

If AI is on, the form offers:

- **Enhance with AI** — rewrites your description more clearly.
- The **AI Assistant** panel — suggests **type, priority and category** as you type the subject and description.

## Ticket detail page

Clicking a ticket opens its detail page. The top shows the ticket ID, subject, type, status, priority and SLA state (such as *SLA breached*).

### Quick actions

- **Assign to Me** — take the ticket yourself.
- **Start Work** — begin work (the status moves forward).
- **More** — other actions.

### Details panel

Requester, Site, Department, Status, Priority, Urgency, Impact, Assignment group, Assigned to, Category, Source, Created, Due date.

The **SLA block** shows the **Response** and **Resolution** targets, the progress percentage, and which business calendar and timezone the timer runs on.

### Tabs

| Tab | What you get |
| --- | --- |
| **Activity** | Comments and updates. |
| **Tasks** | Tasks or checklists attached to the ticket. |
| **Links** | Related tickets, problems and changes. |
| **Approvals** | Pending and completed approvals. |
| **Workflow** | Which workflow step the ticket is on. |
| **People** | Requester, assignee, watchers. |
| **History** | The full audit trail. |
| **Time Log** | Time spent. |
| **SLA** | SLA detail. |
| **Statistics**, **Costs**, **Items** | Extra data. |

Service requests also show **Request details** and **Fulfillment Progress** (how many fulfillment tasks are complete).

### Replies and notes

In the activity box you can write two kinds of message:

- **Public reply** — visible to the requester.
- **Internal note** — for the support team only; never shown to the requester.

Helpers alongside: **Templates** (canned replies), **AI Response**, **Summarize**, **Suggest Fix**. When you are done, click **Send update**.

In the **Documents** section below you can **Upload** or **Link** files.

## Ticket status flow

Statuses: **Open → In Progress → Pending → Resolved → Closed** (and **Cancelled**).

- Which status can move to which is decided by the admin in [Status Workflows](/docs/product-documentation/admin/automation/#status-workflows).
- Moving to **Pending** needs a reason (such as *Awaiting customer response*).
- What is needed to **resolve** (a solution, completed tasks and so on) comes from the [Closure Rules](/docs/product-documentation/admin/automation/#closure-rules).

:::caution
If a status change is rejected, the admin has switched that transition off, or a field required by a closure rule is empty.
:::
