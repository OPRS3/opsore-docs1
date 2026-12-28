---
title: Discovery & Agents
description: Automatic device inventory from network discovery scans and endpoint agents.
sidebar:
  order: 3
---

Recording every device by hand is hard. Opsore gives you two ways to get devices into the inventory **automatically**: **endpoint agents** and **discovery scans**.

## Endpoint Agents

`More → Inventory → Agents` (or `Admin Center → Probes & Discovery → Agent Management`)

An **endpoint agent** is a small piece of software installed on a workstation or server. It:

- collects hardware and software **inventory**,
- can run **remote commands**,
- helps with software deployment and **compliance monitoring**,
- enables [Opsore Desk](/docs/product-documentation/service-desk/opsore-desk/) remote sessions.

### The Agent Management page

Summary at the top: how many **endpoints**, how many **online / offline**, and when the last heartbeat arrived.

Tabs:

| Tab | What it does |
| --- | --- |
| **Devices** | All enrolled endpoints. |
| **Commands** | Commands sent to devices. |
| **Discovery Scan** | Network scans through an agent. |
| **Deploy Agent** | Instructions to install the agent on a new device. |
| **AD Sync** | Sync from Active Directory. |

Device list columns: **Status, Hostname, IP Address, OS, CPU / RAM, Disk, User, Group, Compliance, Last Seen**.
Filters: **All Status · All Platforms · All Groups**.

### Deploying a new agent

1. In Agent Management, click **Deploy agent**.
2. Follow the steps shown to install the agent on the target machine.
3. After a short while the device shows as **Online** in the **Devices** tab and a record for it is created in Assets.

:::note
More agent-related settings are in `Admin Center → Probes & Discovery`: **Agent Scan Permissions**, **Agent Metrics** and **Opsore Desk settings**.
:::

## Discovery Scans

`More → CMDB & Discovery → Discovery`

A **discovery scan** sweeps a network (subnet) to find devices. It fills the gap between what is actually deployed and what is recorded in assets and the CMDB.

### How a scan works

1. **Choose the scope** — such as subnet ranges.
2. **Pick a device** — one with the agent installed and scanning enabled.
3. That device **sweeps its own network** and reports back.

:::caution
Scans run **through agent devices**. So there must be at least one agent on the network you want to scan, and it must have permission to scan.
:::

### What is on the page

- Counts: **Total Scans, Completed, Total Devices Found, New Devices**.
- **Scan Queue** — queued, running, completed and failed scan jobs.
- **New Scan** — create a new scan.
- **Credentials** — credentials used to pull detail from devices.
- **Agentless inventory** — inventory without an agent.
- **Manage rules / Create rules** — discovery rules.

## Admin settings

`Admin Center → Probes & Discovery`:

- **IP Networks** — IP address management and subnet tracking.
- **Discovery Rules** — normalise and govern discovered devices (which device goes into which type or class).
- **Agent Management** — enrol agents, watch sync posture, drive rollout rings.
- **Opsore Desk settings** — Desk rollout, session rules and reports.
