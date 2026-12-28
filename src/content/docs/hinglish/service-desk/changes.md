---
title: Changes
description: Change Management — change types, stages, risk scoring, CAB approval aur naya change raise karna.
sidebar:
  order: 4
---

**Change** ka matlab hai IT infrastructure mein koi **planned badlav** — jaise firewall rule update, server upgrade ya naya software rollout. Change Management ka goal hai ki badlav controlled tareeke se ho: risk dekha jaye, approval mile, aur kuch galat ho to wapas (rollback) kiya ja sake.

**Kahan milega:** `More → Operations → Changes`

## Change ke types

| Type | Kab |
| --- | --- |
| **Standard** | Pre-approved, low-risk, repeatable kaam. |
| **Normal** | Poora CAB review aur approval workflow. |
| **Emergency** | Urgent — expedited review path. |

## Stages

Har change stages se guzarta hai. List ke upar yahi stage tabs hote hain:

**Submission → Planning → CAB Evaluation → Implementation → UAT → Release → Review → Close**
(aur zaroorat padne par **Rollback**)

Har stage ke andar ek **status** hota hai — list mein yeh `Stage › Status` ki tarah dikhta hai, jaise `CAB Evaluation › Pending CAB Approval` ya `Submission › Requested`.

## Change list ke views

Upar yeh views milte hain:

- **List** — normal table.
- **FSC** — Forward Schedule of Change (calendar jaisa schedule).
- **Dashboard** — change metrics.
- **CAB** — Change Advisory Board ka view.
- **Trash** — deleted changes.

**Saved views** ready-made milte hain: *Risky & open*, *This week*, *My changes*, *Awaiting my approval*. Filters: **All Types, All Priority, All Risk**. Apna filter **Save view** se save kar sakte hain.

Columns: **ID** (`CHG000…`), **Title**, **Stage › Status**, **Priority**, **Risk** (score ke saath), **Assignee**, **Planned** dates, **Approval**, **Created**.

## Naya change raise karna

**New Change** par click karein.

### 1. Type & template

- **Type** chunein: Standard, Normal ya Emergency.
- **Template** — type ke hisaab se template aata hai (jaise *General Template*).
- **Workflow** — change ko stages mein move karta hai.

:::caution
Workflow change **create hone ke baad fix** ho jata hai — baad mein badla nahi ja sakta. Isliye type aur template dhyan se chunein.
:::

### 2. Essentials

- **Title** `*`, **Description** `*`
- **Planned start** `*`, **Planned end** `*` — time organisation ke timezone mein hota hai.
- **Site** `*`, **Department** `*`

### 3. Risk

**Impact**, **Urgency** aur **Inherent risk** `*` chunein. Inse ek **risk score** banta hai, aur wahi tay karta hai ki kitne approvals chahiye.

Example: *High Risk · 9 → Needs 2 approvals · CAB review*. "How it's scored" par click karke scoring samajh sakte hain.

### 4. Plans

- **Rollout / implementation plan**
- **Test plan** `*`
- **Backout / rollback plan** `*`
- **Impact analysis**

### 5. People & roles

- **Requester** — aap khud, ya "Raise it for someone else".
- **Change Owner** — technician jo change own karega.
- **Roles** — change ke baaki roles (jaise implementer, reviewer).

### 6. More details & Scope

- Assignment group, category, maintenance window.
- **Affected CIs / assets** — yeh bharne se **collision detection** aur impact reporting kaam karti hai.

### Ready to submit

Right side ka panel batata hai kitni cheezein baaki hain (Title, Description, Planned dates, Site, Department, Risk, Test plan, Backout plan). Sab complete hone par **Submit change**.

## CAB approval

Normal changes **CAB Evaluation** stage mein jaate hain, jahan CAB members vote karte hain.

- **Reject** karne par hamesha reason dena padta hai (kam se kam 5 characters).
- Admin chahe to **approve** karne par bhi comment mandatory kar sakta hai.
- Agar CAB vote tay samay tak undecided rahe, to change ka **Change Manager** approver ke roop mein add ho sakta hai. Kuch bhi apne aap approve **nahi** hota.

Aapke pending approvals top bar ke **Quick actions** aur *Awaiting my approval* view mein dikhte hain.

## Conflicts aur freeze periods

Opsore change schedule karte waqt check karta hai:

- **Collision** — kya same CI par usi waqt koi aur change hai?
- **Blackout windows** — hafte ke fix time jab change allowed nahi (jaise payroll freeze).
- **Freeze periods** — date ranges jab koi change schedule nahi ho sakta. **Emergency changes** in par nahi rukte.

Settings: [Conflict Detection](/docs/product-documentation/hinglish/admin/automation/#conflict-detection) · [Change Management settings](/docs/product-documentation/hinglish/admin/customization/#change-management)
