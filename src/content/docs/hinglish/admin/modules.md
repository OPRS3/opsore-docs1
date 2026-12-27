---
title: Modules (Feature Toggles)
description: Tenant ke liye platform modules on ya off karna.
sidebar:
  order: 2
---

**Feature Toggles** se aap tay karte hain ki aapke tenant mein kaun se modules chalu rahenge. Jo module off hai, woh users ko menu mein nahi dikhta.

**Kahan milega:** `Admin Center → Modules` card

:::note
**Core modules band nahi ho sakte.** Incident Management core hai — hamesha on rehta hai.
:::

## Available modules

| Module | Kya deta hai |
| --- | --- |
| **Incident Management** *(Core)* | Core ticketing aur incident tracking. |
| **Problem Management** | Root cause analysis aur problem lifecycle. |
| **Change Management** | Change requests, approval aur rollout plans. |
| **Asset & Inventory** | Hardware, software, network aur inventory. |
| **Knowledge Base** | Articles, categories aur self-service content. |
| **Document Management** | Document library, versioning, attachments. |
| **Reports & Analytics** | Dashboards, saved searches, reports, audit logging. |
| **Automation Engine** | Business rules, SLA management, scheduled tasks. |
| **Notifications** | Event mappings, webhooks, outbound mail. |
| **Financial Management** | Vendors, contracts, budget tracking. |
| **Project Management** | Projects, milestones, timelines. |
| **AI Intelligence** | Virtual agent, smart search, AI ticket assistance. |
| **Network Discovery** | Network scanning, device discovery, topology. |
| **Extensions** | Custom fields aur custom menu items. |
| **CMDB** | CIs, CI classes, relationships, impact mapping. |
| **Finance Operations** | Finance hub, approvals, PR/PO, invoices. |
| **Continual Improvement** | Improvement register aur analytics. |
| **Risk Register** | Risk identification, scoring, treatment plans. |
| **Service Continuity** | Continuity plans, DR tests, recovery objectives. |
| **Custom Dashboards** | Custom widgets wala dashboard builder. |

## Module on/off karna

1. `Admin Center` kholkar **Modules** card par click karein.
2. Jis module ko badalna hai uska toggle switch karein.
3. Users ko naya menu dikhne ke liye page refresh karna pad sakta hai.

:::caution
Module off karne se uska data delete nahi hota, par users use access nahi kar payenge. Agar koi module doosre par depend karta hai (jaise SLA ke liye Automation Engine), to off karne se pehle soch lein.
:::

## Help Cards

Isi view mein **Help Cards** ka toggle bhi hai. On rehne par pages ke upar chhote explanation cards dikhte hain — naye users ke liye useful; experienced team ke liye aap inhe off kar sakte hain.
