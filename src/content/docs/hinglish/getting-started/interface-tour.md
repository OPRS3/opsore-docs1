---
title: Interface ka tour
description: Opsore ki screen par kya kahan milta hai — left navigation, top bar aur dashboard.
sidebar:
  order: 2
---

Login karne ke baad aapko teen main hisse dikhte hain: **left navigation rail**, **top bar** aur beech mein **page content**.

## Left navigation

Left side ki patti se aap main modules par jaate hain:

| Icon / Label | Kahan le jaata hai |
| --- | --- |
| **Home** | Dashboard — service desk ka real-time overview. |
| **Inc** (Incidents) | Incidents aur service requests ki list. |
| **Prob** (Problems) | Problem Management. |
| **More** | Baaki saare modules ka menu (neeche dekhein). |
| **Admin** | Admin Center — saari settings. |
| **Compl** (Compliance) | Data retention aur compliance settings. |

### "More" menu

**More** par click karne se modules groups mein dikhte hain:

- **Operations** — Changes, Opsore Desk, Knowledge Base, Self-Service Portal
- **Inventory** — Assets, Agents
- **CMDB & Discovery** — CIs, Map & Impact, Health, Discovery
- **Financial** — Vendors, Contracts
- **Analytics & Workbench** — SLA Dashboard

## Top bar

| Control | Kaam |
| --- | --- |
| **Search** ("Search modules, settings and actions…") | Kisi bhi module, setting ya action ko naam se dhundhein. Keyboard shortcut se bhi khulta hai. |
| **+ New** | Kahin se bhi naya record (jaise incident) banane ka shortcut. |
| **Quick actions** (bijli wala icon) | Jo cheezein aapke approval ka wait kar rahi hain, unka count yahan dikhta hai. |
| **Send feedback** | Product team ko feedback bhejne ke liye. |
| **Notifications** (ghanti) | Unread notifications — SLA warnings, assignments, updates. |
| **Setup** (gear) | Seedha Admin Center. |
| **Account menu** | Aapka profile aur sign-out. |

Neeche right corner mein **AI assistant** ka button hota hai (agar AI module on hai).

## Dashboard (Home)

Home page par incident management ka overview milta hai. Upar tabs hote hain: **Overview, Operations, Scheduler, Tech Availability, Analytics, Governance**.

Overview tab par yeh widgets milte hain:

- **Ticket volume** — pichhle 14 din mein incoming vs resolved vs reopened.
- **Inbox** — saari queues ki latest activity.
- **Incident distribution** — open incidents priority ke hisaab se.
- **Ticket status** — Open, In Progress, Pending, Resolved, Closed, Cancelled ka breakup.
- **Technician workload** — har technician par open aur critical load.
- **SLA health** — active tickets apne resolution target ke against.
- **Major and high-priority alerts** — sabse purane open P1/P2 incidents.

Upar **"All sites · All groups"** filter se aap dashboard ko kisi ek site ya group tak limit kar sakte hain, aur **Refresh** se data taaza kar sakte hain.

:::tip
Dashboard par chhote **tips** bhi aate hain. Ek kaam ka tip: priority khud set mat kijiye — **urgency aur impact** chuniye, priority matrix se apne aap nikalti hai.
:::

## Breadcrumbs aur help cards

- Har page ke upar breadcrumb (jaise `Admin › Instance Configurations › Categories`) dikhta hai, jisse aap ek level upar ja sakte hain.
- Kai pages par chhota **help card** hota hai jo batata hai page kis liye hai. Admin inhe **Modules** view se on/off kar sakta hai.
