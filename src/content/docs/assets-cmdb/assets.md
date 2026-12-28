---
title: Assets
description: Asset Management — tracking, managing and monitoring IT and non-IT assets.
sidebar:
  order: 1
---

**Asset Management** is where you keep the record of all your organisation's assets — laptops, servers, software licences, network devices, even non-IT items: who has it, where it is, and what state it is in.

**Where to find it:** `More → Inventory → Assets`

## Asset list

Tabs at the top: **All Assets · IT Assets · Non-IT Assets**

Each asset shows its name, **asset tag** (such as `AST-00009`), status (**Active**, **Retired** …), the user it is assigned to, the **site** it is at, and the days left on warranty or expiry (such as *54d left*).

:::note
Devices discovered by the endpoint agent get a tag with a different prefix (such as `AGT-…`). The tag format is set by the admin in [System Customization](/docs/product-documentation/admin/instance-config/#system-customization).
:::

### Toolbar

| Button | What it does |
| --- | --- |
| **Add Asset** | Create a new asset. |
| **Saved Views / Views** | Save your filters. |
| **Filters**, status dropdown | Filter the list. |
| **Columns** | Choose columns. |
| **Import** / **Export** | Bring assets in or take them out in bulk. |
| **Trash** | Deleted assets. |

## Registers

Besides assets there are specialised registers:

- **Software & Licences**
- **Network**
- **Certificates**
- **Data Center** and **Racks**
- **Domains & DNS**
- **Telephony**
- **Consumables** and **Cartridges**
- **Reservations** — book an asset in advance.
- **Transfers** — move an asset from one place or user to another.

## Adding a new asset

1. Click **Add Asset**.
2. Optionally pick an [asset template](/docs/product-documentation/admin/templates-forms/) — common fields are filled in for you.
3. Fill in the key details: name, type, status, site, assigned user, serial number, purchase and warranty details.
4. Save. The asset gets its tag automatically.

## Bulk import

To bring in many assets at once, use **Import**, or the admin's [Import Data](/docs/product-documentation/admin/data-admin/#import-data) wizard (CSV, Excel or JSON).

:::tip
Check for duplicate serial numbers before importing — the same serial appearing twice can muddle the records.
:::

## Asset activity

The **Asset activity** table at the bottom of the page lists all audit-log entries recorded against assets: **When, Action, User, Asset**. Devices with an agent get regular *asset updated* entries from System — this is normal (inventory sync).

## How assets relate to other modules

- **Tickets** — link an asset under *Related assets and CIs* when creating an incident.
- **Changes** — *Affected CIs / assets* drives collision detection.
- **Contracts** — which assets a contract covers. ([Vendors & Contracts](/docs/product-documentation/assets-cmdb/vendors-contracts/))
- **CMDB** — an asset appears in relationships as a Configuration Item. ([CMDB](/docs/product-documentation/assets-cmdb/cmdb/))
