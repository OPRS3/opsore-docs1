---
title: Guided Setup (Go-live checklist)
description: For new admins — what to configure before taking the service desk live.
sidebar:
  order: 3
---

**Guided Setup** is a first-run checklist that tells you which areas to configure before going live. Every task opens the page where that setting lives.

**Where to find it:** `Admin Center → Instance Configurations → Guided Setup`
(or the **Continue setup** button at the top of the Admin Center)

## Checklist areas

| Area | What gets set |
| --- | --- |
| **Organization** | Organisation identity, sites & locations, departments, working hours/holidays, organization roles. |
| **Users & Access** | Users, permission profiles, groups, sign-in security. |
| **Email** | Outbound sending and inbound mail collectors. |
| **Service Desk** | Incident basics such as categories, priority and SLA. |
| **Service Catalog & Portal** | The service categories and items shown on the portal. |
| **Change Management** | Stages, roles, CAB, risk. |
| **Notifications** | Who is notified, on which event, over which channel. |
| **Assets & CMDB** | Asset types and CI classes. |
| **Knowledge** | Getting the knowledge base ready. |
| **Integrations & Data** | Directory sync, data import and so on. |

## How tasks work

- Some tasks are **Mandatory** (`*`) — such as adding **sites** and **departments**. Without them, ticket ownership and routing do not work properly.
- Many tasks are **"detected automatically"**: as soon as you add sites, the checklist shows the count by itself.
- On the other tasks you get these buttons:
  - **Configure / Open** — opens the settings page.
  - **Mark complete** — marks the task as done.
  - **Skip** — leave it for now.
  - **Reopen** — reopen a completed task.
- Use the **All / To do / Done** filter at the top to shorten the list.

## Recommended order

1. Set the **organisation identity** — name, logo, login page. ([Instance Configurations](/docs/product-documentation/admin/instance-config/))
2. Create **Sites** and **Departments** (mandatory).
3. Create a **Business Calendar** — SLA timers run against it.
4. Set up **users, groups and permission profiles**. ([Users & Permissions](/docs/product-documentation/admin/users-permissions/))
5. **Email** — sending and a mail collector. ([Mail & Notifications](/docs/product-documentation/admin/mail-notifications/))
6. **Categories, SLAs** and the essential **business rules**. ([SLA & OLA](/docs/product-documentation/admin/sla-ola/), [Automation](/docs/product-documentation/admin/automation/))
7. The **service catalog** and portal. ([Templates & Forms](/docs/product-documentation/admin/templates-forms/))

:::tip
The **Health & Governance** card at the top of the Admin Center shows a readiness percentage — it tells you how complete the setup is.
:::

## Product tour

At the bottom of the Guided Setup page there is a **Product tour** section. Opsore has guided tours for new users, some of which are mandatory for a first-time user. Completion is saved **per user** — clearing the browser does not re-trigger a tour. From here an admin can:

- **Preview the welcome tour** — watch the tour themselves.
- **Replay for everyone** — run the tour again for all users.
