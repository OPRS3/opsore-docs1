---
title: Modules (Feature Toggles)
description: Switching platform modules on or off for the tenant.
sidebar:
  order: 2
---

**Feature Toggles** decide which modules are active in your tenant. A module that is off does not appear in users' menus.

**Where to find it:** the **Modules** card in the `Admin Center`

:::note
**Core modules cannot be disabled.** Incident Management is core — it is always on.
:::

## Available modules

| Module | What it provides |
| --- | --- |
| **Incident Management** *(Core)* | Core ticketing and incident tracking. |
| **Problem Management** | Root cause analysis and the problem lifecycle. |
| **Change Management** | Change requests, approval and rollout plans. |
| **Asset & Inventory** | Hardware, software, network and inventory. |
| **Knowledge Base** | Articles, categories and self-service content. |
| **Document Management** | Document library, versioning, attachments. |
| **Reports & Analytics** | Dashboards, saved searches, reports, audit logging. |
| **Automation Engine** | Business rules, SLA management, scheduled tasks. |
| **Notifications** | Event mappings, webhooks, outbound mail. |
| **Financial Management** | Vendors, contracts, budget tracking. |
| **Project Management** | Projects, milestones, timelines. |
| **AI Intelligence** | Virtual agent, smart search, AI ticket assistance. |
| **Network Discovery** | Network scanning, device discovery, topology. |
| **Extensions** | Custom fields and custom menu items. |
| **CMDB** | CIs, CI classes, relationships, impact mapping. |
| **Finance Operations** | Finance hub, approvals, PR/PO, invoices. |
| **Continual Improvement** | Improvement register and analytics. |
| **Risk Register** | Risk identification, scoring, treatment plans. |
| **Service Continuity** | Continuity plans, DR tests, recovery objectives. |
| **Custom Dashboards** | A dashboard builder with custom widgets. |

## Switching a module on or off

1. Open the `Admin Center` and click the **Modules** card.
2. Flip the toggle of the module you want to change.
3. Users may need to refresh the page to see the new menu.

:::caution
Turning a module off does not delete its data, but users will not be able to reach it. If one module depends on another (such as the Automation Engine for SLAs), think before switching it off.
:::

## Help Cards

The same view also has the **Help Cards** toggle. When on, small explanation cards appear at the top of pages — useful for new users; for an experienced team you can switch them off.
