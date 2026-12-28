---
title: Users & Permissions
description: Users, permission profiles (RBAC), assignment groups, authentication and privacy.
sidebar:
  order: 4
---

This group holds the settings for people, roles, groups, sign-in security and privacy.

**Where to find it:** `Admin Center → Users & Permissions`

## User Management

Create, edit and manage user accounts. There are two kinds of user:

- **Requester** — an end user who raises tickets. → **New requester**
- **Technician** — someone who works on tickets. → **New technician**

**Export** downloads the user list.

:::tip
To bring in many users at once, use [Active Directory sync](/docs/product-documentation/admin/integrations-ai/#active-directory) or [Import Data](/docs/product-documentation/admin/data-admin/#import-data).
:::

## Permission Profiles

Opsore uses **role-based access control (RBAC)**. Every user gets a **permission profile** that decides what they can see and do.

Every profile has a **base role**: *End User, Agent* or *Manager*.

### Examples of built-in (System) profiles

| Profile | Base role | What it can do |
| --- | --- | --- |
| **Approver** | End User | Self-service like a requester, plus approving the tickets and changes they are an approver for. |
| **Asset Manager** | Agent | Owns the asset register; maintains contracts and vendors. |
| **Auditor** | Agent | **Read-only** access to almost everything, plus export. Cannot change anything. |
| **CMDB Manager** | Agent | Owns the CMDB and network map; read-only assets and changes. |
| **Change Manager** | Manager | Owns change management; decides change approvals. |
| **Endpoint Support Technician** | Agent | Endpoint agents and rollouts, connects with Opsore Desk, works tickets in own group. |
| **IT Manager** | Manager | Management-level access. |

To create your own profile, use **New profile**.

### Profile sub-pages

First select a profile under **Profiles** — every other section edits that selected profile:

- **Permission Matrix** — create/read/update/delete rights on each entity (tickets, assets, changes…).
- **Action Permissions** — specific actions (such as approve, export).
- **Effective Access** — what the actual access comes to after inheritance.
- **Simulation** — test "what will this user see?"
- **Compare Profiles** — the difference between two profiles.
- **User Assignments** — which user has which profile.

:::note
**Field-level permissions** (which field is visible or editable for which profile) live elsewhere: `Logs & Diagnostics → Field-level Permissions`.
:::

:::caution
Check with **Simulation** before changing a permission. A wrong permission means either people cannot work, or they see data they should not.
:::

## Assignment Groups

**Groups** of technicians — for ticket routing, escalation and on-call rotation. Groups can be hierarchical.

Group types:

- **Support** — a normal support team (such as Service Desk, Network, Desktop Support).
- **Escalation** — where tickets are escalated to.
- **On-Call** — a group with an on-call rotation.

Every group has a **scope** — *Whole organisation*, or a specific site and below. A group can also be marked **Catch-all**, which receives the tickets that matched no rule.

New group: **New group**.

## Auth & Security

Authentication methods and security policies. Sub-pages:

- **Directory & SSO** — external identity providers. Turning a provider off falls back to local passwords.
- **Two-Factor Auth** — 2FA.
- **Email Code at Login** — a code by email at sign-in.
- **Password Policies** — rules for password length and complexity.
- **Change Password**
- **Sessions** — session security.
- **Login Audit** — who signed in and when.

## Privacy & Consent

Consent management, **erasure requests** and **DPDPA compliance** (India's Digital Personal Data Protection Act). Here you track user consent and handle requests to delete data.

## Organization Roles vs Permission Profiles

These are two different things — don't mix them up:

| | Organization Roles | Permission Profiles |
| --- | --- | --- |
| **What it says** | Position — Department Head, Site Manager… | Access — what they can see and do |
| **Where it is used** | Approvals | Throughout the app |
| **Where it is set** | [Instance Configurations](/docs/product-documentation/admin/instance-config/#organization-roles) | Users & Permissions |
