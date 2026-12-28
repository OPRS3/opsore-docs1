---
title: Assets
description: Asset Management — IT aur non-IT assets ko track, manage aur monitor karna.
sidebar:
  order: 1
---

**Asset Management** mein aap organisation ke saare assets — laptops, servers, software licences, network devices, yahan tak ki non-IT cheezein — ka record rakhte hain: kiske paas hai, kahan hai, kis haal mein hai.

**Kahan milega:** `More → Inventory → Assets`

## Asset list

Upar tabs: **All Assets · IT Assets · Non-IT Assets**

Har asset par dikhta hai: naam, **asset tag** (jaise `AST-00009`), status (**Active**, **Retired** …), kis user ko assigned hai, kis **site** par hai, aur warranty/expiry ke din (jaise *54d left*).

:::note
Endpoint agent se discover hue devices ka tag alag prefix se aata hai (jaise `AGT-…`). Tag ka format admin [System Customization](/docs/product-documentation/hinglish/admin/instance-config/#system-customization) mein set karta hai.
:::

### Toolbar

| Button | Kaam |
| --- | --- |
| **Add Asset** | Naya asset banayein. |
| **Saved Views / Views** | Apne filters save karein. |
| **Filters**, status dropdown | List ko filter karein. |
| **Columns** | Columns chunein. |
| **Import** / **Export** | Bulk mein assets laayein ya nikaalein. |
| **Trash** | Deleted assets. |

## Registers

Assets ke alawa specialised registers bhi hain:

- **Software & Licences**
- **Network**
- **Certificates**
- **Data Center** aur **Racks**
- **Domains & DNS**
- **Telephony**
- **Consumables** aur **Cartridges**
- **Reservations** — asset pehle se book karna.
- **Transfers** — asset ek jagah/user se doosre ko dena.

## Naya asset add karna

1. **Add Asset** par click karein.
2. Chahein to [asset template](/docs/product-documentation/hinglish/admin/templates-forms/) chunein — common fields pehle se bhar jayenge.
3. Zaroori details bharein: naam, type, status, site, assigned user, serial number, purchase/warranty details.
4. Save karein. Asset ko tag apne aap mil jata hai.

## Bulk import

Bahut saare assets ek saath laane ke liye **Import** use karein, ya admin ka [Import Data](/docs/product-documentation/hinglish/admin/data-admin/#import-data) wizard (CSV, Excel ya JSON).

:::tip
Import se pehle duplicate serial numbers check kar lein — ek hi serial do baar aane par records gadbad ho sakte hain.
:::

## Asset activity

Page ke neeche **Asset activity** table mein assets par hue saare audit-log entries dikhte hain: **When, Action, User, Asset**. Agent wale devices par System ki taraf se regular *asset updated* entries aati rehti hain — yeh normal hai (inventory sync).

## Assets ka baaki modules se rishta

- **Tickets** — incident banate waqt *Related assets and CIs* mein asset link karein.
- **Changes** — *Affected CIs / assets* se collision detection chalti hai.
- **Contracts** — contract kin assets ko cover karta hai. ([Vendors & Contracts](/docs/product-documentation/hinglish/assets-cmdb/vendors-contracts/))
- **CMDB** — asset ek Configuration Item ke roop mein relationships mein dikhta hai. ([CMDB](/docs/product-documentation/hinglish/assets-cmdb/cmdb/))
