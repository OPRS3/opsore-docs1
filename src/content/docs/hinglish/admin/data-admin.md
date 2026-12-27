---
title: Data Administration & Diagnostics
description: Data retention, audit, export history, data import aur logs & diagnostics.
sidebar:
  order: 11
---

**Kahan milega:** `Admin Center → Data Administration` aur `Admin Center → Logs & Diagnostics`

## Data Retention

Operational aur compliance records kitne time tak rakhe, archive aur purge kiye jayein.

(Left navigation ka **Compl** / Compliance icon bhi isi page par le jata hai.)

### Policies

Har **data type** ki apni policy hoti hai:

| Data type | Example retention |
| --- | --- |
| Agent Events | 180 din |
| Audit Logs | 1 saal |
| Login Audit Logs | 1 saal |
| Closed Incidents | 2 saal |
| Completed Changes | 2 saal |
| Resolved Problems | 2 saal |
| Read Notifications | 90 din |
| Trashed Assets | 1 saal |
| Expired User Sessions | 30 din |

Har policy par: **Retention Period, Enabled, Archive Before Delete, Eligible for Purge, Last Purged**.

### Compliance guardrail

**CERT-In** audit data minimum retention rules se protected hai — **Audit Logs** aur **Login Audit Logs** kam se kam **180 din** rakhne hi padte hain. Isse kam aap set nahi kar sakte.

### Manual purge

Har row par **Purge Now** hai — review ke baad admin cleanup force kar sakta hai.

:::danger
**Purge permanent hai** — purge hua data wapas nahi aata. Pehle *Eligible for Purge* count dekhein, aur jahan ho sake **Archive Before Delete** on rakhein.
:::

## Audit Configuration

Audit logging, **integrity verification** aur log export ki settings.

## Export History

Poori organisation mein **kisne kya export kiya aur kab**. Data leak ki jaanch mein kaam aata hai.

## Import Data

Doosre tool se Opsore mein data laane ka wizard. Aap **requests/incidents, problems, changes, assets, users** aur **solutions** import kar sakte hain — CSV, Excel ya JSON file se.

ServiceDesk Plus, ServiceNow, GLPI, Freshservice, Jira SM, Zendesk, BMC Remedy ya kisi bhi tool ka export chalta hai. Columns apne aap map hote hain aur likhne se pehle preview dikhta hai.

**Limit:** ek file mein maximum **10,000 records**.

### Wizard ke 4 steps

1. **Choose File**
   - **Module** chunein (jaise *Requests / Incidents*). Har module ke required columns alag hain — requests ke liye `subject` aur `requester_email`.
   - **Import mode** chunein — jaise *Add new records, skip ones already imported*.
   - **File Format** (CSV, Excel, JSON) aur **Character Encoding** (UTF-8) chunein.
2. **Map Fields** — file ke columns ko Opsore ke fields se milayein.
3. **Preview** — dekhein kya import hoga.
4. **Import**

:::tip
Source system ki record ID (jaise purane tool ka Request ID) ko **Source ID** column se map karein. Isse wahi file dobara chalane par records **update** hote hain, duplicate nahi bante.
:::

Format samajhne ke liye page par diya **sample file** download karein. Purane imports **Import History** tab mein milte hain.

### Recommended import order

1. Users
2. Assets
3. Solutions
4. Requests / Incidents
5. Problems
6. Changes

(Pehle users laayein, warna tickets ke requester match nahi honge.)

## Logs & Diagnostics

Jab kuch chupchap fail ho raha ho, yahan dekhein:

| Page | Kya dikhata hai |
| --- | --- |
| **Dead-Letter Queue** | Fail hue background jobs jo replay ka wait kar rahe hain. |
| **Delivery Trace** | Har notification ke delivery attempts. |
| **Notification DLQ** | Notifications jo har attempt mein fail hui. |
| **Storm Breaker** | Notification storms ke liye circuit breaker. |
| **Field-level Permissions** | Har permission profile ke liye visible aur editable fields; har entity par *Monitor / Enforce* mode. |

:::tip
Field-level permissions pehle **Monitor** mode mein chalayein — isse pata chalta hai kya block hota, bina kisi ka kaam roke. Theek lage tab **Enforce** karein.
:::
