---
title: Mail & Notifications
description: Email bhejna, email se ticket banana, blacklists aur notification rules.
sidebar:
  order: 5
---

Is group mein outbound sender identities, inbound **mail-to-ticket** engine aur notification rules hain.

**Kahan milega:** `Admin Center → Mail Settings`

## Email Sending

Opsore kis naam aur address se email bhejega — **sender identities**, **delegated domains** aur outbound mail settings.

## Mail Collectors

**Mail collector** ek inbound mailbox hai jise Opsore poll karta hai — us par aaya email **apne aap ticket** ban jata hai. Jaise `support@…` par mail aaye to ticket ban jaye.

Mailbox list mein dikhta hai: **Name, Protocol** (jaise IMAP), **Host, Status, Last poll, Errors**.

### Naya mailbox jodna

1. **New mailbox** par click karein.
2. Protocol, host/port aur mailbox ki authentication details bharein.
3. Save karke **Last poll** aur **Errors** column dekhein — errors `0` hone chahiye.

Mail ingestion ke sub-pages:

- **Mail Audit** — kaun sa mail aaya aur uska kya hua.
- **Mail Reject Queue** — reject hue mails.
- **Mail DLQ** — jo process nahi ho paye.

:::tip
Email se ticket nahi ban raha? Is order mein check karein: collector **active** hai → **Last poll** recent hai → **Mail Audit** → **Reject Queue** → **Blacklists**.
:::

## Mail Blacklists

Blocked senders aur domains. Yahan add kiye gaye address se aaye mail ticket nahi banate — spam aur auto-reply loops rokne ke liye.

## Notification Rules

Yahan tay hota hai **kaun** notify hoga, **kis event** par, **kis channel** se.

Yeh ek grid hai — har **event × audience × channel** ke liye ek checkbox.

- **Modules (tabs):** Ticket · Problem · Change · CI
- **Channels (columns):** Email · In-app · SMS · Chat
- **Audiences:** Requesters, technicians wagairah

Requester ke liye ticket events ke examples:

- ticket create hua
- ticket update hua
- ticket assign/reassign hua
- status badla
- ticket resolve / close / cancel hua
- email reply receive hui (receipt) — yeh default mein off hota hai

:::note
**Untick** kiya hua cell kabhi fire nahi hota. **Tick** kiya hua cell bhi user ki apni preferences, **quiet hours** aur **blackouts** ko respect karta hai — yaani tick hone par bhi har baar notification jaye, zaroori nahi.
:::

**Reset to defaults** se grid wapas default par aa jati hai.

SMS column kaam karne ke liye pehle SMS channel set karna hota hai: [Channels](/docs/product-documentation/hinglish/admin/integrations-ai/#channels).

### Notification ke sub-pages

- **Email Templates** — har notification ka subject/body.
- **Email Branding** — emails ka look.
- **Quiet Hours** — jab notifications nahi jayengi.
- **Blackouts** — specific periods jab notifications band.
- **Suppression List** — jin addresses par mail nahi jayega.

## Notifications debug karna

`Admin Center → Logs & Diagnostics`:

- **Delivery Trace** — har notification ke delivery attempts.
- **Notification DLQ** — jo har attempt mein fail hui.
- **Storm Breaker** — notification storm (achanak bahut zyada notifications) ke liye circuit breaker.
