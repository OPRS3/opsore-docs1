---
title: CMDB (Configuration Items)
description: CI Explorer, relationships, the impact map and CMDB health.
sidebar:
  order: 2
---

The **CMDB** (Configuration Management Database) holds your **Configuration Items (CIs)** and the **relationships** between them. The asset register tells you "what do we have"; the CMDB tells you "what depends on what".

Example: *Payroll Service* (a Business Service) → runs on an *Application* → which uses a *Database* → which is hosted on a *Server*. If the server goes down, you know straight away that Payroll will be affected.

**Where to find it:** `More → CMDB & Discovery`

## CIs (CI Explorer)

`More → CMDB & Discovery → CIs`

### Environment tabs

**All · Production · Staging · Development · Test**

### Filters

**Classes · All CI Classes · All Statuses · All Criticality · Filters**, along with **Views**, **Columns** and **Trash**.

### Columns

**Name, Asset tag, CI class, Status, Environment, Criticality, IP address, Hostname, Relationships** (how many relationships it has).

### Examples of CI classes

*Workstation, Server, Application, Database, Business Service, DNS Record, Backup System* and so on. Classes are defined by the admin in [CI Classes](/docs/product-documentation/admin/customization/#assets--cmdb-settings).

### Buttons

| Button | What it does |
| --- | --- |
| **New CI** | Create a new Configuration Item. |
| **Export CSV** | Download the CI list. |
| **View Relationships** | Open the relationship map. |
| **View Impact** | See the impact analysis. |

## Map & Impact

`More → CMDB & Discovery → Map & Impact`

Here CIs are shown as a **graph** — what is connected to what. It is used for:

- **Impact analysis** — "if this server stops, which services go down?"
- **Change planning** — seeing what will be affected before raising a change.
- **Incident troubleshooting** — walking down from the affected service to find the faulty component.

Relationship types (such as *runs on*, *depends on*) are created by the admin in [Relationship Types](/docs/product-documentation/admin/customization/#assets--cmdb-settings).

## Health

`More → CMDB & Discovery → Health`

CMDB health tells you how trustworthy your data is — for example how many CIs have required fields empty, or how many have no relationships.

:::tip
A CMDB is only useful when the data is right. Don't leave **Environment** and **Criticality** as "Not set" — impact analysis and change risk depend on them.
:::

## Tips for a good CMDB

1. Create the **Business Services** first (what the business sees), then work downwards.
2. Give every CI the right **class** — the class decides its attributes.
3. Do create relationships — a CI on its own is just an asset record.
4. Wherever you can, bring data in automatically with [Discovery and agents](/docs/product-documentation/assets-cmdb/discovery-agents/).
