---
title: Automation
description: Business rules, workflows, status workflows, closure rules, recurring tickets, delegation aur conflict detection.
sidebar:
  order: 9
---

Automation ka matlab hai manual kaam kam karna — rules, life cycles, schedules, closure, delegation, workflows aur conflicts.

**Kahan milega:** `Admin Center → Automation`

SLA ke liye alag page hai: [SLA & OLA](/docs/product-documentation/hinglish/admin/sla-ola/)

## Business Rules

**Business Rules Engine** condition ke aadhar par tickets ko apne aap **assign, categorize, prioritize** aur **route** karta hai.

Har rule ka structure: **Jab** (trigger) + **Agar** (condition) → **To** (action).

### Triggers

- **On create** — ticket bante hi.
- **On SLA breach** — SLA tootne par.

### Examples

- Jab ticket create ho aur Subject mein "VPN" ho → Priority **Critical** set karo.
- Jab ticket create ho aur Category **Network** ho → **Network** group ko assign karo.
- Jab ticket ka SLA breach ho aur Priority Critical ho → manager ko **escalate** karo aur notification bhejo.

### Rule types (tabs)

**Business Rules · Auto-Assignment · Auto-Categorization**

Sub-page **Technician Auto Assign** mein technicians ko automatic assignment ki settings hain.

### Priority aur order

Har rule ka ek priority number hota hai (jaise `P10`, `P50`, `P100`) — rules usi order mein chalte hain. **Stop processing** wala rule match hone par aage ke rules nahi chalte.

### Tools

| Button | Kaam |
| --- | --- |
| **Add rule** | Naya rule. |
| **Templates** | Ready-made rule templates. |
| **Simulate** | Rule ko live karne se pehle test karein. |
| **Graph** | Rules ka visual flow. |
| **Export / Import** | Rules ek tenant se doosre mein le jaana. |

:::caution
Rule list mein warnings par dhyan dein — jaise **"Deleted reference"** (rule jis group/category ko point karta tha woh delete ho gaya) ya **"Covers only some sites"**. Aise rules chupchap kaam karna band kar dete hain.
:::

## Workflows

**Workflows** mein aap **draw** karte hain ki record shuru se end tak kaise chalega: statuses, conditions, approvals, tasks aur notifications. Yeh service requests, incidents, problems aur changes — sabke liye hain.

### Draft vs Published

- Records hamesha **published version** par chalte hain.
- Edits **draft** mein rehte hain jab tak aap **publish** na karein.

Isliye aap live workflow ko bina tode aaram se edit kar sakte hain.

### Example: New Laptop Request

1. Department head ka approval (non-standard model ho to pehle CIO).
2. Store se allocate karo.
3. Stock nahi hai → purchase request raise ho, aur request **On Hold** (SLA paused) jab tak maal na aa jaye.
4. Purchase reject/cancel → requester ko bataya jaye aur request reject ho.

### Page par kya hai

- **New Workflow** / **New from template**
- **Workflow runs** — kaun sa workflow kis record par kaise chala.
- **Approval library** — reusable approval steps.
- **Webhook credentials** — workflow se external systems call karne ke liye.

List mein har workflow ka **Status** (Published v2 / Draft), **Nodes** ka count, **Last updated** aur **Active** toggle dikhta hai.

## Status Workflows

Yahan tay hota hai ki **kaun sa status kis status mein ja sakta hai** — Incidents, Service Requests aur Problems ke liye alag-alag.

Har status ke saamne *Allowed next statuses* hote hain. Jaise **Open** se: In Progress, Pending, Resolved, Closed, Cancelled.

- **Save Workflow** — changes save.
- **Reset to Default** — default par wapas.

:::caution
Yahan band kiya gaya transition **server reject** kar deta hai jab agent use try karta hai. Kam se kam ek raasta terminal status (Closed/Cancelled) tak zaroor khula rakhein, warna tickets atak jayenge.
:::

Changes stage aur status se chalte hain — unki setting `Customization → Change Management → Stage & Status` mein hai.

## Closure Rules

Incident, Problem aur Change ko **resolve aur close** karne se pehle kya chahiye.

### Closing tickets

- **Require a solution** — resolve karte waqt agent fix describe kare.
- **Require all tasks completed** — saare tasks done hon.
- **Require satisfaction survey** — requester se rating maangi jaye.
- **Auto-close resolved tickets** — resolved ticket jise kisi ne reopen nahi kiya, itne din baad apne aap close. `0` = off.

### Required to resolve

Jo fields yahan tick hain, unke khaali rehte ticket **resolve nahi ho sakta**. Agents ko yeh fields `*` ke saath dikhte hain.

- **Assignment** — Group, Technician
- **Classification** — Category, Subcategory, Item, Priority, Urgency, Impact
- **Where** — Site, Department, Location
- **Resolution** — Solution type

## Scheduled Tasks

Recurring automated tasks aur jobs.

## Recurring Tickets

Incidents jo **schedule par apne aap** raise hote hain — jaise har Monday "Server backup check" ya har mahine "Patch review". **New Recurring Ticket** se banayein.

## Delegation

Jab aap chhutti par hon to apne **approvals kisi aur ko** de dein, taaki requests aapke wapas aane tak atki na rahein.

## Conflict Detection

Changes ko aapas mein ya freeze windows se takrane se rokna.

### Overlapping changes

- **Enable collision detection**
- **Max concurrent changes**

### Weekly blackout windows

**Enforce blackout windows** on karke windows likhein — ek line mein ek, is format mein:

```text
Name|day numbers|HH:MM|HH:MM
```

Example:

```text
Payroll freeze|5|21:00|23:59
```

- Day numbers: `0` = Sunday … `6` = Saturday.
- Start time **inclusive** hai, end time **exclusive** (`00:00|06:00` 05:59 ko block karta hai, 06:00 ko nahi).
- End time start se pehle ho to window midnight ke paar chali jati hai.
- **Blackout window timezone** — default mein organisation ka timezone.

### Freeze periods

Date ranges jinme koi change schedule nahi ho sakta (**From, To, Reason**).

:::note
**Emergency changes** freeze periods se nahi rukte.
:::
