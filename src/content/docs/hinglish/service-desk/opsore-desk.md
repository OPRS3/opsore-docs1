---
title: Opsore Desk (Remote support)
description: Technicians ke liye — user ke device se remote connect karna.
sidebar:
  order: 7
---

**Opsore Desk** se technician kisi user ke device se **remote session** shuru kar sakta hai — bina uski seat tak gaye issue dekhne aur fix karne ke liye.

**Kahan milega:** `More → Operations → Opsore Desk`

:::caution
Har session **audit log mein aapke naam se record** hota hai. Sirf tabhi connect karein jab ticket ya user ki request ho.
:::

## Devices tab

Yahan woh devices dikhte hain jin par endpoint agent installed hai. Columns:

- **Device** — hostname aur IP address.
- **Opsore Desk** — Desk service chal rahi hai ya nahi (jaise *Running · Desk online*).
- **Agent** — agent Online/Offline.
- **User** — device par logged-in user.
- **Group**, **Last seen**
- **Actions** → **Connect**

## Remote session shuru karna

1. **Devices** tab mein device dhundhein.
2. Check karein ki agent **Online** hai aur Desk **Running** hai.
3. **Connect** par click karein.

## Sessions tab

**Sessions** tab mein pichhle aur chalu sessions ka record milta hai.

## Aur help

- Page ke upar **Technician guide** link mein step-by-step instructions hain.
- **Settings** se (ya `Admin Center → Probes & Discovery → Opsore Desk settings`) admin rollout, session rules aur reports manage karta hai.

Device list mein nahi dikh raha? Pehle us par endpoint agent deploy karna hoga: [Discovery & Agents](/docs/product-documentation/hinglish/assets-cmdb/discovery-agents/)
