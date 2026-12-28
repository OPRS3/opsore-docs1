---
title: Instance Configurations
description: Organisation identity, sites, departments, business calendar, categories aur organization roles.
sidebar:
  order: 3
---

**Instance Configurations** mein aap batate hain ki aapki organisation kaun hai aur kaise bani hai — identity, sites, departments, working calendar aur platform-wide defaults. Yeh sabse pehla setup hai kyunki baaki sab (tickets, SLA, routing) isi par tikta hai.

**Kahan milega:** `Admin Center → Instance Configurations`

## Tenant Identity & Branding

Organisation ka **naam, logo, login page artwork** aur **theme presets**. Users ko login page aur app mein yahi dikhta hai.

## System Customization

Platform-wide defaults:

- **Currency**
- **Ticket ID format** (jaise `TKT-…`)
- **Asset tag** configuration (jaise `AST-…`)

:::caution
ID format live hone se **pehle** tay kar lein. Baad mein badalne par purane aur naye records ke IDs alag-alag dikhenge.
:::

## Sites & Locations

Offices, data centres aur locations — cities aur countries ke hisaab se. Tickets, assets aur log sab kisi **site** se jude hote hain.

- Ticket, problem aur change banate waqt **Site mandatory** hai.
- SLA policies aur business rules site ke hisaab se alag ho sakti hain.

## Departments

Departments, har department kis site ke neeche hai, aur **sub-department hierarchy**. Ownership aur routing mein use hote hain. Ticket par **Department** bhi mandatory hai.

## Business Calendar

Working hours, holidays aur operational schedules.

**SLA timers isi calendar par chalte hain** — agar office 9 se 6 hai to raat ko SLA ka timer nahi chalta.

1. **Add Calendar** par click karein.
2. Working days, hours aur timezone set karein.
3. Holidays add karein.
4. Ek calendar ko **Default** rakhein.

:::tip
Alag timezone wali sites ke liye alag calendar banayein. Ticket ke SLA block mein dikhta hai ki timer kis calendar aur timezone par chal raha hai.
:::

## Categories

Woh **category tree** jisse agents aur requesters incident/request banate waqt category chunte hain.

Upar counts: **Categories, Top-level, Sub-categories**.

Default top-level categories kuch aisi hoti hain:

| Category | Kis liye |
| --- | --- |
| Access | Account, permission aur access requests |
| Email | Mailbox, distribution list, spam |
| General | Default catch-all |
| Hardware | Desktops, laptops, monitors, peripherals |
| Network | Connectivity, VPN, Wi-Fi, firewall |
| Printer | Printing, scanning, driver issues |
| Security | Suspicious activity, malware, phishing |
| Software | Applications, licenses, installations |
| Other | Jo kahin aur fit na ho |

Har row par teen actions hain:

- **+ Add sub-category** — us category ke neeche nayi sub-category.
- **Edit** — naam/description badlein.
- **Delete** — category hatayein.

Nayi top-level category ke liye upar **Add Category**.

:::tip
Tree chhota rakhein. Bahut zyada categories hongi to log galat chunenge ya sab "Other" mein daal denge — aur reports bekaar ho jayengi.
:::

## Organization Roles

Kaun **CEO, Site Manager, Department Head** ya **Reporting Manager** hai.

:::note
Yeh **positions approvals ke liye** hain, permissions ke liye nahi. Jaise workflow mein "Department Head approval" step ho to Opsore yahin se dekhta hai approver kaun hai. Kaun kya dekh/kar sakta hai, woh [Permission Profiles](/docs/product-documentation/hinglish/admin/users-permissions/#permission-profiles) se tay hota hai.
:::

## Translations

UI translations aur language packs — interface ko doosri bhasha mein dikhane ke liye.

## Guided Setup

Go-live checklist. Poori guide: [Guided Setup](/docs/product-documentation/hinglish/getting-started/guided-setup/)
