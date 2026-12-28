---
title: Templates, Forms & Portal
description: The service catalog, record templates, form rules and self-service portal settings.
sidebar:
  order: 7
---

**Where to find it:** `Admin Center → Templates & Forms` and `Admin Center → Self-Service Portal`

## Service Category

**Service categories** group catalog items on the portal. Each category has an icon, an order and an active status.

Examples:

| Category | For |
| --- | --- |
| IT Support | Reporting problems and getting IT help |
| Access Management | Accounts, passwords, application access |
| Software | Installation and licensing of approved software |
| Hardware | Laptops, monitors, peripherals, repairs |
| Email | Mailboxes, distribution lists, shared calendars |
| Employee Onboarding | Everything a new joiner needs on day one |

- **New Service Category** — a new category.
- **Customize Catalog** — manage catalog items.

:::caution
All items in an **inactive** category are hidden from requesters.
:::

## Record templates

Templates make forms arrive pre-filled — this saves time and keeps data consistent.

| Template | What it is |
| --- | --- |
| **Incident Template** | Pre-filled incident forms, with field controls. |
| **Problem Template** | Pre-filled problem records. |
| **Change Template** | Pre-filled changes — with roles and plans. |
| **Solution Template** | Reusable solutions and **canned replies**. |
| **Task Template** | Task checklists attached to records. |
| **Announcement Template** | Reusable announcement wording. |
| **Asset Template** | Pre-configured templates for creating assets. |

Users find these templates in forms under the **Use template…** / **Select Template** dropdown.

:::tip
For a ticket that comes in every day (such as a password reset or a printer issue), create an incident template plus a solution template. The agent's work comes down to two clicks.
:::

## Form Rules

**Form Rules** control the fields on a module's forms — **per template**:

- **Show / Hide** — whether a field is visible.
- **Mandate** — make a field mandatory.
- **Set** — fill in a field's value automatically.

Example: "If Category = Hardware, make the *Asset* field mandatory."

## Self-Service Portal settings

`Admin Center → Self-Service Portal`

### Portal Branding

The self-service portal experience — a separate configuration can be created **per department**. Start with **New Configuration**.

### Announcements

Announcements for requesters and agents — such as planned maintenance or an outage notice. They appear in the *Announcements* section of the [portal home page](/docs/product-documentation/service-desk/self-service-portal/).

## The flow for building a service catalog

1. Create a **Service Category** (such as *Hardware*).
2. Add **catalog items** to it (such as *New Laptop Request*) — from *Customize Catalog*.
3. Build a **workflow** for the item — approvals and fulfillment tasks. ([Workflows](/docs/product-documentation/admin/automation/#workflows))
4. Apply **Form Rules** if needed.
5. Test it on the portal as a requester.
