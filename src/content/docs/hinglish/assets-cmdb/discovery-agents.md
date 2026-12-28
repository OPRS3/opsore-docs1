---
title: Discovery & Agents
description: Network discovery scans aur endpoint agents se devices ka automatic inventory.
sidebar:
  order: 3
---

Haath se har device ka record banana mushkil hai. Opsore do tareeke deta hai jisse devices **apne aap** inventory mein aa jayein: **endpoint agents** aur **discovery scans**.

## Endpoint Agents

`More → Inventory → Agents` (ya `Admin Center → Probes & Discovery → Agent Management`)

**Endpoint agent** ek chhota software hai jo workstation ya server par install hota hai. Yeh:

- hardware aur software **inventory** collect karta hai,
- **remote commands** chala sakta hai,
- software deployment aur **compliance monitoring** mein madad karta hai,
- [Opsore Desk](/docs/product-documentation/hinglish/service-desk/opsore-desk/) remote sessions ko enable karta hai.

### Agent Management page

Upar summary: kitne **endpoints**, kitne **online / offline**, last heartbeat kab aaya.

Tabs:

| Tab | Kaam |
| --- | --- |
| **Devices** | Saare enrolled endpoints. |
| **Commands** | Devices par bheje gaye commands. |
| **Discovery Scan** | Agent ke through network scan. |
| **Deploy Agent** | Naye device par agent install karne ke instructions. |
| **AD Sync** | Active Directory se sync. |

Device list ke columns: **Status, Hostname, IP Address, OS, CPU / RAM, Disk, User, Group, Compliance, Last Seen**.
Filters: **All Status · All Platforms · All Groups**.

### Naya agent deploy karna

1. Agent Management mein **Deploy agent** par click karein.
2. Diye gaye steps follow karke target machine par agent install karein.
3. Kuch der mein device **Devices** tab mein **Online** dikhega aur Assets mein uska record ban jayega.

:::note
Agent se related aur settings `Admin Center → Probes & Discovery` mein hain: **Agent Scan Permissions**, **Agent Metrics** aur **Opsore Desk settings**.
:::

## Discovery Scans

`More → CMDB & Discovery → Discovery`

**Discovery scan** network (subnet) ko sweep karke devices dhundhta hai. Yeh us gap ko bharta hai jo "asli mein deployed" aur "assets/CMDB mein recorded" ke beech hota hai.

### Scan kaise chalta hai

1. **Scope chunein** — jaise subnet ranges.
2. **Device chunein** — aisa device jis par agent installed ho aur scanning enabled ho.
3. Woh device **apne network ko sweep** karta hai aur results report karta hai.

:::caution
Scans **agent devices ke through** chalte hain. Isliye kam se kam ek agent us network mein hona chahiye jise aap scan karna chahte hain, aur us par scanning ki permission honi chahiye.
:::

### Page par kya hai

- Counts: **Total Scans, Completed, Total Devices Found, New Devices**.
- **Scan Queue** — queued, running, completed aur failed scan jobs.
- **New Scan** — naya scan banayein.
- **Credentials** — devices se detail nikaalne ke liye credentials.
- **Agentless inventory** — bina agent ke inventory.
- **Manage rules / Create rules** — discovery rules.

## Admin settings

`Admin Center → Probes & Discovery`:

- **IP Networks** — IP address management aur subnet tracking.
- **Discovery Rules** — discovered devices ko normalise aur govern karna (kaun sa device kis type/class mein jayega).
- **Agent Management** — agents enrol karna, sync posture dekhna, rollout rings chalana.
- **Opsore Desk settings** — Desk rollout, session rules aur reports.
