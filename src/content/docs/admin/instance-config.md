---
title: Instance Configurations
description: Organisation identity, sites, departments, business calendar, categories and organization roles.
sidebar:
  order: 3
---

**Instance Configurations** is where you describe who your organisation is and how it is structured — identity, sites, departments, working calendar and platform-wide defaults. It is the first thing to set up, because everything else (tickets, SLAs, routing) rests on it.

**Where to find it:** `Admin Center → Instance Configurations`

## Tenant Identity & Branding

The organisation's **name, logo, login page artwork** and **theme presets**. This is what users see on the login page and inside the app.

## System Customization

Platform-wide defaults:

- **Currency**
- **Ticket ID format** (such as `TKT-…`)
- **Asset tag** configuration (such as `AST-…`)

:::caution
Decide the ID format **before** going live. If you change it later, old and new records will carry different-looking IDs.
:::

## Sites & Locations

Offices, data centres and locations — across cities and countries. Tickets, assets and people all belong to a **site**.

- **Site is mandatory** when creating a ticket, problem or change.
- SLA policies and business rules can differ by site.

## Departments

Departments, the site each one sits under, and the **sub-department hierarchy**. They are used for ownership and routing. **Department** is also mandatory on a ticket.

## Business Calendar

Working hours, holidays and operational schedules.

**SLA timers run against this calendar** — if the office is open 9 to 6, the SLA timer does not run at night.

1. Click **Add Calendar**.
2. Set the working days, hours and timezone.
3. Add holidays.
4. Keep one calendar as the **Default**.

:::tip
Create a separate calendar for sites in a different timezone. The SLA block on a ticket shows which calendar and timezone its timer is running on.
:::

## Categories

The **category tree** that agents and requesters pick from when creating an incident or request.

Counts at the top: **Categories, Top-level, Sub-categories**.

The default top-level categories look something like this:

| Category | For |
| --- | --- |
| Access | Account, permission and access requests |
| Email | Mailbox, distribution list, spam |
| General | Default catch-all |
| Hardware | Desktops, laptops, monitors, peripherals |
| Network | Connectivity, VPN, Wi-Fi, firewall |
| Printer | Printing, scanning, driver issues |
| Security | Suspicious activity, malware, phishing |
| Software | Applications, licenses, installations |
| Other | Anything that fits nowhere else |

Each row has three actions:

- **+ Add sub-category** — a new sub-category under that category.
- **Edit** — change the name or description.
- **Delete** — remove the category.

For a new top-level category, use **Add Category** at the top.

:::tip
Keep the tree small. With too many categories people pick the wrong one or put everything under "Other" — and your reports become useless.
:::

## Organization Roles

Who is the **CEO, Site Manager, Department Head** or **Reporting Manager**.

:::note
These are **positions for approvals**, not permissions. For example, when a workflow has a "Department Head approval" step, this is where Opsore looks up who the approver is. Who can see or do what is decided by [Permission Profiles](/docs/product-documentation/admin/users-permissions/#permission-profiles).
:::

## Translations

UI translations and language packs — to show the interface in another language.

## Guided Setup

The go-live checklist. Full guide: [Guided Setup](/docs/product-documentation/getting-started/guided-setup/)
