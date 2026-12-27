---
title: Data Administration & Diagnostics
description: Data retention, audit, export history, data import and logs & diagnostics.
sidebar:
  order: 11
---

**Where to find it:** `Admin Center → Data Administration` and `Admin Center → Logs & Diagnostics`

## Data Retention

How long operational and compliance records are retained, archived and purged.

(The **Compl** / Compliance icon in the left navigation also leads to this page.)

### Policies

Every **data type** has its own policy:

| Data type | Example retention |
| --- | --- |
| Agent Events | 180 days |
| Audit Logs | 1 year |
| Login Audit Logs | 1 year |
| Closed Incidents | 2 years |
| Completed Changes | 2 years |
| Resolved Problems | 2 years |
| Read Notifications | 90 days |
| Trashed Assets | 1 year |
| Expired User Sessions | 30 days |

Each policy shows: **Retention Period, Enabled, Archive Before Delete, Eligible for Purge, Last Purged**.

### Compliance guardrail

**CERT-In** audit data is protected by minimum retention rules — **Audit Logs** and **Login Audit Logs** must be kept for at least **180 days**. You cannot set less than that.

### Manual purge

Every row has **Purge Now** — after review, an admin can force the cleanup.

:::danger
**A purge is permanent** — purged data does not come back. Check the *Eligible for Purge* count first, and keep **Archive Before Delete** on wherever you can.
:::

## Audit Configuration

Settings for audit logging, **integrity verification** and log export.

## Export History

**Who exported what, and when**, across the organisation. Useful when investigating a data leak.

## Import Data

A wizard for bringing data into Opsore from another tool. You can import **requests/incidents, problems, changes, assets, users** and **solutions** — from a CSV, Excel or JSON file.

An export from ServiceDesk Plus, ServiceNow, GLPI, Freshservice, Jira SM, Zendesk, BMC Remedy or any other tool works. Columns are mapped automatically and previewed before anything is written.

**Limit:** a maximum of **10,000 records** per file.

### The 4 wizard steps

1. **Choose File**
   - Pick the **Module** (such as *Requests / Incidents*). Required columns differ per module — for requests they are `subject` and `requester_email`.
   - Pick the **import mode** — such as *Add new records, skip ones already imported*.
   - Pick the **File Format** (CSV, Excel, JSON) and **Character Encoding** (UTF-8).
2. **Map Fields** — match the file's columns to Opsore's fields.
3. **Preview** — see what will be imported.
4. **Import**

:::tip
Map the source system's record ID (such as the old tool's Request ID) to the **Source ID** column. Then re-running the same file **updates** records instead of duplicating them.
:::

Download the **sample file** on the page to understand the format. Past imports are under the **Import History** tab.

### Recommended import order

1. Users
2. Assets
3. Solutions
4. Requests / Incidents
5. Problems
6. Changes

(Bring users in first, otherwise ticket requesters will not match.)

## Logs & Diagnostics

When something is failing silently, look here:

| Page | What it shows |
| --- | --- |
| **Dead-Letter Queue** | Failed background jobs awaiting replay. |
| **Delivery Trace** | Delivery attempts for each notification. |
| **Notification DLQ** | Notifications that failed every attempt. |
| **Storm Breaker** | The circuit breaker for notification storms. |
| **Field-level Permissions** | Visible and editable fields per permission profile; *Monitor / Enforce* mode per entity. |

:::tip
Run field-level permissions in **Monitor** mode first — it shows what would have been blocked without stopping anyone's work. Switch to **Enforce** once it looks right.
:::
