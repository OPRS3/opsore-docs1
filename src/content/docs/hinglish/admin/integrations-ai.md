---
title: Integrations & AI
description: Active Directory, AI providers, notification channels, webhooks aur events.
sidebar:
  order: 10
---

**Kahan milega:** `Admin Center → Integrations`

## Active Directory

Users ko **Active Directory se LDAPS par sync** karein — taaki har user ko haath se na banana pade aur joiners/leavers apne aap update hon.

## AI Providers

Yahan aap woh AI provider configure karte hain jo virtual agent, smart suggestions aur AI writing tools ko power karta hai.

### Provider chunna

**Active Provider** mein ek provider chunein — wahi saare AI features ke liye use hoga. Supported providers: **Groq, OpenAI, Anthropic, Google AI**.

### Setup

1. Provider chunein aur **Enable** karein.
2. Provider ke console se mili **API key** daalein.
3. **Model** chunein.
4. **Base URL** (optional) — sirf custom endpoint ke liye.
5. **Test Connection** dabayein.
6. **Save Provider Settings**.

:::caution
API key ek secret hai. Ise chat, ticket ya email mein share mat kijiye, aur isi kaam ke liye alag key banayein taaki zaroorat par revoke ki ja sake.
:::

### AI features

Active provider in features ko chalata hai:

| Feature | Kya karta hai |
| --- | --- |
| **Virtual Agent** | AI chat assistant. |
| **Smart Categorization** | Ticket category suggest karta hai. |
| **Similar Tickets** | Milte-julte purane tickets dhundhta hai. |
| **KB Suggestions** | Relevant knowledge articles recommend karta hai. |
| **Resolution Suggestions** | Solution suggest karta hai. |
| **Description Writer** | Ticket description likhta hai. |
| **Response Writer** | Professional reply draft karta hai. |
| **Thread Summarizer** | Lambe ticket thread ka summary. |
| **Sentiment Analysis** | User ki frustration pehchanta hai. |
| **Smart Routing** | AI-assisted assignment. |

Users ko yeh features ticket form (*Enhance with AI*, *AI Assistant*) aur ticket detail (*AI Response, Summarize, Suggest Fix*) mein dikhte hain. Dekhein: [Incidents](/docs/product-documentation/hinglish/service-desk/incidents/#ai-help).

:::note
AI features ke liye [Modules](/docs/product-documentation/hinglish/admin/modules/) mein **AI Intelligence** module on hona chahiye. AI ke suggestions ko hamesha ek baar padh kar hi bhejein.
:::

## Channels

Email ke alawa notifications ke channels: **Slack, Teams, SMS, push** aur **PagerDuty**.

Channel set karne ke baad use [Notification Rules](/docs/product-documentation/hinglish/admin/mail-notifications/#notification-rules) ki grid mein tick karna hota hai.

## Webhooks

**Outbound webhooks** — Opsore mein koi event hone par kisi external system ko HTTP call bhejna. Jaise ticket create hone par apne internal tool ko batana.

## Events

**Monitoring aur event console** — monitoring tools se aaye alerts ka **deduplicated lifecycle**. Ek hi alert baar-baar aaye to woh ek hi event mein jud jata hai, alag-alag tickets ka dher nahi lagta.
