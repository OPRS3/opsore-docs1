---
title: SLA Dashboard
description: SLA compliance aur breaches ko real-time monitor karna.
sidebar:
  order: 6
---

**SLA Dashboard** batata hai ki aapki team apne response aur resolution targets kitne achhe se meet kar rahi hai.

**Kahan milega:** `More → Analytics & Workbench → SLA Dashboard`

## Upar ke numbers

| Card | Matlab |
| --- | --- |
| **Compliance Rate** | SLA wale tickets mein se kitne percent target ke andar hain. |
| **Breached (30d)** | Pichhle 30 din mein kitne tickets ka SLA toota. |
| **Currently late** | Abhi kitne tickets target se late chal rahe hain. |
| **At Risk** | Jo breach hone ke kareeb hain. |
| **Compliant** | Jo target ke andar hain. |

## Charts

- **30-Day Compliance Trend** — roz ka Met vs Breached.
- **Breaches by Priority** — critical, high, medium ke hisaab se breaches.

## Active Tickets – SLA Status

Neeche table mein har active ticket: **Ticket, Subject, Priority, SLA Policy, Status, Time Remaining**.
Filters: **All SLA states** aur **All priorities**.

**SLA Policy** column se pata chalta hai ticket par kaun si policy lagi hai — yeh debugging mein kaam aata hai jab lage ki galat SLA lag gaya.

Upar **"All sites · All groups"** se scope chhota karein, aur **More reports** se aur reports dekhein.

## SLA breach kyun hota hai — checklist

1. **Ticket unassigned pada hai?** Incidents list mein *Unassigned* tab dekhein.
2. **Galat priority?** Urgency/impact sahi chuna gaya tha?
3. **Business calendar sahi hai?** SLA timer business hours par chalta hai — galat calendar ya timezone se target galat banega.
4. **Policy targets realistic hain?** Bahut chhote targets (jaise 10 minute resolution) lagbhag hamesha breach honge.

SLA policies yahan set hoti hain: [SLA & OLA](/docs/product-documentation/hinglish/admin/sla-ola/)
