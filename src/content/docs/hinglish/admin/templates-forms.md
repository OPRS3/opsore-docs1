---
title: Templates, Forms & Portal
description: Service catalog, record templates, form rules aur self-service portal ki settings.
sidebar:
  order: 7
---

**Kahan milega:** `Admin Center → Templates & Forms` aur `Admin Center → Self-Service Portal`

## Service Category

**Service categories** portal par catalog items ko groups mein dikhati hain. Har category ka icon, order aur active status hota hai.

Examples:

| Category | Kis liye |
| --- | --- |
| IT Support | Problems report karna aur IT help |
| Access Management | Accounts, passwords, application access |
| Software | Approved software ka installation aur licensing |
| Hardware | Laptops, monitors, peripherals, repairs |
| Email | Mailboxes, distribution lists, shared calendars |
| Employee Onboarding | Naye joiner ko pehle din jo chahiye |

- **New Service Category** — nayi category.
- **Customize Catalog** — catalog items manage karein.

:::caution
**Inactive** category ke saare items requesters se chhup jaate hain.
:::

## Record templates

Templates se forms pehle se bhare hue aate hain — time bachta hai aur data consistent rehta hai.

| Template | Kya hai |
| --- | --- |
| **Incident Template** | Pre-filled incident forms, field controls ke saath. |
| **Problem Template** | Pre-filled problem records. |
| **Change Template** | Pre-filled changes — roles aur plans ke saath. |
| **Solution Template** | Reusable solutions aur **canned replies**. |
| **Task Template** | Records se judne wali task checklists. |
| **Announcement Template** | Reusable announcement wording. |
| **Asset Template** | Asset banane ke liye pre-configured templates. |

Users ko yeh templates forms mein **Use template…** / **Select Template** dropdown mein milte hain.

:::tip
Jo ticket roz aata hai (jaise password reset, printer issue) uske liye incident template + solution template bana dein. Agent ka kaam do click ka reh jayega.
:::

## Form Rules

**Form Rules** se aap kisi module ke forms par fields ko — **per template** — control karte hain:

- **Show / Hide** — field dikhe ya nahi.
- **Mandate** — field mandatory ho.
- **Set** — field ki value apne aap bhare.

Example: "Agar Category = Hardware hai to *Asset* field mandatory kar do."

## Self-Service Portal settings

`Admin Center → Self-Service Portal`

### Portal Branding

Self-service portal ka experience — **department ke hisaab se** alag configuration ban sakti hai. **New Configuration** se shuru karein.

### Announcements

Requesters aur agents ke liye announcements — jaise planned maintenance ya outage notice. Yeh [portal ke home page](/docs/product-documentation/hinglish/service-desk/self-service-portal/) par *Announcements* section mein dikhte hain.

## Service catalog banane ka flow

1. **Service Category** banayein (jaise *Hardware*).
2. Usme **catalog items** add karein (jaise *New Laptop Request*) — *Customize Catalog* se.
3. Item ke liye **workflow** banayein — approvals aur fulfillment tasks. ([Workflows](/docs/product-documentation/hinglish/admin/automation/#workflows))
4. Zaroorat ho to **Form Rules** lagayein.
5. Portal par requester ban kar test karein.
