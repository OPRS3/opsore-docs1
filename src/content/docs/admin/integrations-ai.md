---
title: Integrations & AI
description: Active Directory, AI providers, notification channels, webhooks and events.
sidebar:
  order: 10
---

**Where to find it:** `Admin Center → Integrations`

## Active Directory

**Sync users from Active Directory over LDAPS** — so that users need not be created by hand and joiners and leavers update automatically.

## AI Providers

This is where you configure the AI provider that powers the virtual agent, smart suggestions and AI writing tools.

### Choosing a provider

Pick one provider under **Active Provider** — it is used for all AI features. Supported providers: **Groq, OpenAI, Anthropic, Google AI**.

### Setup

1. Pick the provider and **Enable** it.
2. Enter the **API key** from the provider's console.
3. Pick the **Model**.
4. **Base URL** (optional) — only for a custom endpoint.
5. Press **Test Connection**.
6. **Save Provider Settings**.

:::caution
An API key is a secret. Do not share it in chat, a ticket or email, and create a separate key for this purpose so that it can be revoked if needed.
:::

### AI features

The active provider powers these features:

| Feature | What it does |
| --- | --- |
| **Virtual Agent** | An AI chat assistant. |
| **Smart Categorization** | Suggests the ticket category. |
| **Similar Tickets** | Finds similar past tickets. |
| **KB Suggestions** | Recommends relevant knowledge articles. |
| **Resolution Suggestions** | Suggests a solution. |
| **Description Writer** | Writes the ticket description. |
| **Response Writer** | Drafts a professional reply. |
| **Thread Summarizer** | Summarizes a long ticket thread. |
| **Sentiment Analysis** | Detects user frustration. |
| **Smart Routing** | AI-assisted assignment. |

Users see these features on the ticket form (*Enhance with AI*, *AI Assistant*) and on the ticket detail page (*AI Response, Summarize, Suggest Fix*). See [Incidents](/docs/product-documentation/service-desk/incidents/#ai-help).

:::note
AI features need the **AI Intelligence** module to be on under [Modules](/docs/product-documentation/admin/modules/). Always read an AI suggestion once before sending it.
:::

## Channels

Notification channels besides email: **Slack, Teams, SMS, push** and **PagerDuty**.

After setting up a channel, it has to be ticked in the [Notification Rules](/docs/product-documentation/admin/mail-notifications/#notification-rules) grid.

## Webhooks

**Outbound webhooks** — send an HTTP call to an external system when an event happens in Opsore. For example, telling your internal tool when a ticket is created.

## Events

The **monitoring and event console** — a **deduplicated lifecycle** for alerts coming from monitoring tools. When the same alert arrives again and again, it joins one event instead of piling up separate tickets.
