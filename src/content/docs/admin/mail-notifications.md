---
title: Mail & Notifications
description: Sending email, creating tickets from email, blacklists and notification rules.
sidebar:
  order: 5
---

This group holds the outbound sender identities, the inbound **mail-to-ticket** engine and the notification rules.

**Where to find it:** `Admin Center → Mail Settings`

## Email Sending

The name and address Opsore sends email from — **sender identities**, **delegated domains** and outbound mail settings.

## Mail Collectors

A **mail collector** is an inbound mailbox that Opsore polls — an email arriving in it becomes a **ticket automatically**. For example, mail sent to `support@…` turns into a ticket.

The mailbox list shows: **Name, Protocol** (such as IMAP), **Host, Status, Last poll, Errors**.

### Connecting a new mailbox

1. Click **New mailbox**.
2. Fill in the protocol, host and port, and the mailbox's authentication details.
3. Save, then watch the **Last poll** and **Errors** columns — errors should be `0`.

Mail ingestion sub-pages:

- **Mail Audit** — which mail arrived and what happened to it.
- **Mail Reject Queue** — rejected mail.
- **Mail DLQ** — mail that could not be processed.

:::tip
Email not turning into a ticket? Check in this order: the collector is **active** → **Last poll** is recent → **Mail Audit** → **Reject Queue** → **Blacklists**.
:::

## Mail Blacklists

Blocked senders and domains. Mail from an address added here does not create a ticket — used to stop spam and auto-reply loops.

## Notification Rules

This decides **who** is notified, on **which event**, over **which channel**.

It is a grid — one checkbox for each **event × audience × channel**.

- **Modules (tabs):** Ticket · Problem · Change · CI
- **Channels (columns):** Email · In-app · SMS · Chat
- **Audiences:** requesters, technicians and so on

Examples of ticket events for the requester:

- a ticket is created
- a ticket is updated
- a ticket is assigned or reassigned
- the status changes
- a ticket is resolved / closed / cancelled
- an email reply is received (receipt) — off by default

:::note
An **unticked** cell never fires. A **ticked** cell still respects each user's own preferences, **quiet hours** and **blackouts** — so a tick does not guarantee a notification every time.
:::

**Reset to defaults** returns the grid to its defaults.

For the SMS column to work, the SMS channel has to be set up first: [Channels](/docs/product-documentation/admin/integrations-ai/#channels).

### Notification sub-pages

- **Email Templates** — the subject and body of each notification.
- **Email Branding** — the look of emails.
- **Quiet Hours** — when notifications are not sent.
- **Blackouts** — specific periods when notifications are off.
- **Suppression List** — addresses that will not receive mail.

## Debugging notifications

`Admin Center → Logs & Diagnostics`:

- **Delivery Trace** — delivery attempts for each notification.
- **Notification DLQ** — notifications that failed every attempt.
- **Storm Breaker** — a circuit breaker for notification storms (a sudden flood of notifications).
