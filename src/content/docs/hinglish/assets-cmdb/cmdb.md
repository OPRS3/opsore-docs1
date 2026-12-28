---
title: CMDB (Configuration Items)
description: CI Explorer, relationships, impact map aur CMDB health.
sidebar:
  order: 2
---

**CMDB** (Configuration Management Database) mein aap **Configuration Items (CIs)** aur unke aapas ke **relationships** rakhte hain. Asset register batata hai "hamare paas kya hai"; CMDB batata hai "kaun si cheez kis par depend karti hai".

Example: *Payroll Service* (Business Service) → ek *Application* par chalti hai → jo ek *Database* use karti hai → jo ek *Server* par hosted hai. Server down hua to aapko turant pata chalega ki Payroll affect hoga.

**Kahan milega:** `More → CMDB & Discovery`

## CIs (CI Explorer)

`More → CMDB & Discovery → CIs`

### Environment tabs

**All · Production · Staging · Development · Test**

### Filters

**Classes · All CI Classes · All Statuses · All Criticality · Filters**, saath mein **Views**, **Columns** aur **Trash**.

### Columns

**Name, Asset tag, CI class, Status, Environment, Criticality, IP address, Hostname, Relationships** (kitne relationships hain).

### CI classes ke examples

*Workstation, Server, Application, Database, Business Service, DNS Record, Backup System* wagairah. Classes admin [CI Classes](/docs/product-documentation/hinglish/admin/customization/#assets--cmdb-settings) mein define karta hai.

### Buttons

| Button | Kaam |
| --- | --- |
| **New CI** | Naya Configuration Item banayein. |
| **Export CSV** | CI list download karein. |
| **View Relationships** | Relationship map kholein. |
| **View Impact** | Impact analysis dekhein. |

## Map & Impact

`More → CMDB & Discovery → Map & Impact`

Yahan CIs ek **graph** ki tarah dikhte hain — kaun kis se juda hai. Iska use:

- **Impact analysis** — "agar yeh server band hua to kaun si services girengi?"
- **Change planning** — change raise karne se pehle dekhna kya-kya affect hoga.
- **Incident troubleshooting** — affected service se neeche chalkar faulty component dhundhna.

Relationship ke types (jaise *runs on*, *depends on*) admin [Relationship Types](/docs/product-documentation/hinglish/admin/customization/#assets--cmdb-settings) mein banata hai.

## Health

`More → CMDB & Discovery → Health`

CMDB health batata hai aapka data kitna bharosemand hai — jaise kitne CIs mein zaroori fields khaali hain ya kitne bina relationship ke pade hain.

:::tip
CMDB tabhi kaam ka hai jab data sahi ho. **Environment** aur **Criticality** "Not set" mat chhodiye — impact analysis aur change risk inhi par depend karte hain.
:::

## Achhi CMDB ke liye tips

1. Pehle **Business Services** banayein (jo business ko dikhti hain), phir neeche ki taraf jaayein.
2. Har CI ko sahi **class** dein — class se hi uske attributes tay hote hain.
3. Relationships zaroor banayein — akela CI sirf ek asset record hai.
4. Jahan ho sake [Discovery aur agents](/docs/product-documentation/hinglish/assets-cmdb/discovery-agents/) se data automatic laayein.
