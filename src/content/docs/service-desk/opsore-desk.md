---
title: Opsore Desk (Remote support)
description: For technicians — connecting remotely to a user's device.
sidebar:
  order: 8
---

**Opsore Desk** lets a technician start a **remote session** on a user's device — to see and fix an issue without going to their desk.

**Where to find it:** `More → Operations → Opsore Desk`

:::caution
Every session is **recorded in the audit log under your name**. Connect only when there is a ticket or a request from the user.
:::

## Devices tab

This lists the devices that have the endpoint agent installed. Columns:

- **Device** — hostname and IP address.
- **Opsore Desk** — whether the Desk service is running (such as *Running · Desk online*).
- **Agent** — agent Online/Offline.
- **User** — the user logged in on the device.
- **Group**, **Last seen**
- **Actions** → **Connect**

## Starting a remote session

1. Find the device in the **Devices** tab.
2. Check that the agent is **Online** and Desk is **Running**.
3. Click **Connect**.

## Sessions tab

The **Sessions** tab keeps a record of past and current sessions.

## More help

- The **Technician guide** link at the top of the page has step-by-step instructions.
- From **Settings** (or `Admin Center → Probes & Discovery → Opsore Desk settings`) an admin manages rollout, session rules and reports.

Device not in the list? The endpoint agent has to be deployed on it first: [Discovery & Agents](/docs/product-documentation/assets-cmdb/discovery-agents/)
