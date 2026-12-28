---
title: Customization
description: Incident, Problem aur Change ka behaviour, custom fields, KB access, Assets & CMDB settings aur user survey.
sidebar:
  order: 6
---

Yahan aap tay karte hain ki incidents, problems, changes, fields aur knowledge **kaise behave** karein.

**Kahan milega:** `Admin Center → Customization`

## Incident Management

Incidents normal service mein aayi rukawat ko track karte hain. Yahan teen lists configure hoti hain:

### Pending reasons

Ticket ko hold par kyun rakha gaya. Defaults:

- Awaiting customer response
- Awaiting vendor response
- Awaiting parts/hardware
- Awaiting approval
- Awaiting third-party
- Scheduled maintenance window

### Solution types

Ticket kaise fix hua. Defaults: *Workaround, Permanent fix, Configuration change, Software update, Hardware replacement, User training, No action required*.

### Followup types

Follow-up ke channels: *helpdesk, phone, email, chat*.

### Priority Matrix

Sub-page **Priority Matrix** mein aap batate hain ki **urgency × impact** ke har combination par kaun si **priority** banegi. Agents priority khud nahi chunte — yahi matrix nikalti hai, aur usi priority se [SLA](/docs/product-documentation/hinglish/admin/sla-ola/) lagta hai.

## Problem Management

Root cause analysis aur known error management ki settings:

- **Default RCA method** — naye analysis par pehle se selected: *5 Whys, Fishbone* ya *Fault Tree*.
- **Auto-link related incidents** — matching incidents apne aap problem se link hon.
- **Approve known errors before publishing** — har known error ko reviewer approve kare.

Sub-page: **Known Errors (KEDB)**.

## Change Management

CAB aur risk assessment framework. Yeh settings **tenant-scoped** hain; jo yahan set nahi hai uske liye global default lagta hai.

### Change Requirements

Change aage badhne se pehle kya mandatory ho:

- Require **risk assessment**
- Require **test plan**
- Require **backout plan**
- Require **PIR on closure** (Post-Implementation Review)
- Require a **comment to approve**

:::note
**Reject** karne par reason hamesha zaroori hai (kam se kam 5 characters) — yeh setting se band nahi hota.
:::

- **Escalate an undecided CAB vote after (hours)** — itne ghante baad change ka Change Manager approver ban jata hai. `0` = kabhi nahi. Kuch bhi apne aap approve nahi hota.

### Emergency changes

- **Auto-approve emergency changes** — emergency changes bina CAB ke approve hon.

:::caution
Yeh option soch-samajhkar on karein. Emergency ka matlab jaldi hai, bina review ke nahi — baad mein review zaroor rakhein.
:::

### Risk-driven governance

**Enable risk-driven workflow** on karne par risk score approvals, readiness aur scheduling guidance ko drive karta hai:

- High-risk aur critical-risk **score thresholds**
- High-risk aur critical-risk ke liye **minimum approvals**
- **Suggestion horizon (hours)**

### Sub-pages

**Stage & Status · Change Roles · CAB · Risk Matrix**

## Custom Fields

Kisi bhi entity type (Tickets, Assets, Problems, Changes, CIs) par **bina code ke** apne fields add karein.

1. **New Field** par click karein.
2. Entity type, field ka naam aur type chunein.
3. **Required** aur **Active** set karein.
4. **Order** se form mein position tay karein.

Sub-page **Custom Dropdowns** mein dropdown options ki lists banti hain.

## KB Access Control

Knowledge kis **role** aur **audience** ko dikhegi. Isse tay hota hai kaun se articles requesters dekh sakte hain aur kaun se sirf internal team.

## Assets & CMDB settings

`Admin Center → Assets & CMDB`:

- **Asset Configuration** — asset types, lifecycle settings aur CMDB settings.
- **CI Classes** — Configuration Item classes aur unka metadata (jaise Server, Application, Database).
- **Relationship Types** — CIs ke beech relationships ki vocabulary.

## User Survey

`Admin Center → User Survey` — ticket resolve hone ke baad requester se feedback lena.

### Survey Settings

- **Send satisfaction surveys** — on/off. Off hone par bhi workflow ka *Send Survey* step survey bhej sakta hai.
- **Send when the ticket is** — jaise *Resolved*.
- **Wait before sending (hours)** — `0` matlab agle check par (har 5 minute).
- **How often** — jaise *Every ticket*.
- **Survey stays open (days)**
- **Welcome message, Comment box label, Thank-you message**

### Baaki tabs

- **Define Survey** — sawaal aur answer scale.
- **Survey Preview** — survey bilkul waisa jaisa requester ko dikhega.
- **Survey Results** — answered surveys aur scores.

Survey ka invitation email aur in-app dono se jata hai; email ka text `Email Templates › Satisfaction survey` mein badlein.
