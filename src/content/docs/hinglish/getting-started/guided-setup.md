---
title: Guided Setup (Go-live checklist)
description: Naye admin ke liye — service desk ko live karne se pehle kya-kya configure karna hai.
sidebar:
  order: 3
---

**Guided Setup** ek first-run checklist hai jo batati hai ki go-live se pehle kaun-kaun se area configure karne hain. Har task us page ko kholta hai jahan woh setting hoti hai.

**Kahan milega:** `Admin Center → Instance Configurations → Guided Setup`
(ya Admin Center ke upar **Continue setup** button)

## Checklist ke areas

| Area | Kya set hota hai |
| --- | --- |
| **Organization** | Organisation identity, sites & locations, departments, working hours/holidays, organization roles. |
| **Users & Access** | Users, permission profiles, groups, sign-in security. |
| **Email** | Outbound sending aur inbound mail collectors. |
| **Service Desk** | Categories, priority, SLA jaise incident basics. |
| **Service Catalog & Portal** | Portal par dikhne wale service categories aur items. |
| **Change Management** | Stages, roles, CAB, risk. |
| **Notifications** | Kaun, kis event par, kis channel se notify hoga. |
| **Assets & CMDB** | Asset types aur CI classes. |
| **Knowledge** | Knowledge base ki taiyari. |
| **Integrations & Data** | Directory sync, data import wagairah. |

## Tasks kaise kaam karte hain

- Kuch tasks **Mandatory** (`*`) hote hain — jaise **sites** aur **departments** add karna. Inke bina tickets ka ownership aur routing sahi nahi chalta.
- Kai tasks **"detected automatically"** hote hain: jaise hi aap sites add karte hain, checklist khud count dikha deti hai.
- Baaki tasks par aapko yeh buttons milte hain:
  - **Configure / Open** — setting wala page kholta hai.
  - **Mark complete** — task ko done mark karta hai.
  - **Skip** — abhi ke liye chhod dein.
  - **Reopen** — done task ko wapas khol dein.
- Upar **All / To do / Done** filter se list chhoti kar sakte hain.

## Recommended order

1. **Organisation identity** set karein — naam, logo, login page. ([Instance Configurations](/docs/product-documentation/hinglish/admin/instance-config/))
2. **Sites** aur **Departments** banayein (mandatory).
3. **Business Calendar** banayein — SLA timers isi par chalte hain.
4. **Users, groups aur permission profiles** set karein. ([Users & Permissions](/docs/product-documentation/hinglish/admin/users-permissions/))
5. **Email** — sending aur mail collector. ([Mail & Notifications](/docs/product-documentation/hinglish/admin/mail-notifications/))
6. **Categories, SLA** aur zaroori **business rules**. ([SLA & OLA](/docs/product-documentation/hinglish/admin/sla-ola/), [Automation](/docs/product-documentation/hinglish/admin/automation/))
7. **Service catalog** aur portal. ([Templates & Forms](/docs/product-documentation/hinglish/admin/templates-forms/))

:::tip
Admin Center ke upar **Health & Governance** card readiness percentage dikhata hai — isse pata chalta hai setup kitna complete hai.
:::

## Product tour

Guided Setup page ke neeche **Product tour** section hai. Opsore mein naye users ke liye guided tours hote hain, jinme se kuch first-time user ke liye mandatory hain. Completion **per user** save hota hai — browser clear karne se tour dobara nahi chalta. Admin yahan se:

- **Preview the welcome tour** — tour khud dekh sakta hai.
- **Replay for everyone** — sabke liye tour dobara chala sakta hai.
