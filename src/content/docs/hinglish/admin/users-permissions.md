---
title: Users & Permissions
description: Users, permission profiles (RBAC), assignment groups, authentication aur privacy.
sidebar:
  order: 4
---

Is group mein log, roles, groups, sign-in security aur privacy ki settings hain.

**Kahan milega:** `Admin Center → Users & Permissions`

## User Management

User accounts banana, edit karna aur manage karna. Do tarah ke users hote hain:

- **Requester** — end user jo tickets raise karta hai. → **New requester**
- **Technician** — jo tickets par kaam karta hai. → **New technician**

**Export** se user list download kar sakte hain.

:::tip
Bahut saare users ek saath laane ke liye [Active Directory sync](/docs/product-documentation/hinglish/admin/integrations-ai/#active-directory) ya [Import Data](/docs/product-documentation/hinglish/admin/data-admin/#import-data) use karein.
:::

## Permission Profiles

Opsore **role-based access control (RBAC)** use karta hai. Har user ko ek **permission profile** milta hai jo tay karta hai woh kya dekh aur kar sakta hai.

Har profile ka ek **base role** hota hai: *End User, Agent* ya *Manager*.

### Built-in (System) profiles ke examples

| Profile | Base role | Kya kar sakta hai |
| --- | --- | --- |
| **Approver** | End User | Requester jaisa self-service, plus jin tickets/changes ka approver hai unhe approve karna. |
| **Asset Manager** | Agent | Asset register ka owner; contracts aur vendors maintain karta hai. |
| **Auditor** | Agent | Lagbhag sab kuch **read-only** + export. Kuch badal nahi sakta. |
| **CMDB Manager** | Agent | CMDB aur network map ka owner; assets aur changes read-only. |
| **Change Manager** | Manager | Change management ka owner; change approvals decide karta hai. |
| **Endpoint Support Technician** | Agent | Endpoint agents aur rollouts, Opsore Desk se connect, apne group ke tickets. |
| **IT Manager** | Manager | Management-level access. |

Apna profile banane ke liye **New profile**.

### Profile ke sub-pages

Pehle **Profiles** mein ek profile select karein — baaki sections usi selected profile ko edit karte hain:

- **Permission Matrix** — har entity (tickets, assets, changes…) par create/read/update/delete rights.
- **Action Permissions** — specific actions (jaise approve, export).
- **Effective Access** — inheritance ke baad actual access kya banta hai.
- **Simulation** — "is user ko kya dikhega?" test karein.
- **Compare Profiles** — do profiles ka fark.
- **User Assignments** — kis user ko kaun sa profile mila hai.

:::note
**Field-level permissions** (kaun sa field kis profile ko dikhega/editable hoga) alag jagah hain: `Logs & Diagnostics → Field-level Permissions`.
:::

:::caution
Permission badalne se pehle **Simulation** se check kar lein. Galat permission se ya to log kaam nahi kar payenge, ya unhe woh data dikhega jo nahi dikhna chahiye.
:::

## Assignment Groups

Technicians ke **groups** — ticket routing, escalation aur on-call rotation ke liye. Groups hierarchical ho sakte hain.

Group ke types:

- **Support** — normal support team (jaise Service Desk, Network, Desktop Support).
- **Escalation** — jahan tickets escalate hote hain.
- **On-Call** — on-call rotation wala group.

Har group ka ek **scope** hota hai — *Whole organisation* ya kisi specific site aur uske neeche. Ek group ko **Catch-all** bhi mark kar sakte hain, jahan woh tickets jaate hain jo kisi rule se match nahi hue.

Naya group: **New group**.

## Auth & Security

Authentication methods aur security policies. Sub-pages:

- **Directory & SSO** — external identity providers. Provider off karne par local passwords par fallback hota hai.
- **Two-Factor Auth** — 2FA.
- **Email Code at Login** — login par email se code.
- **Password Policies** — password ki length/complexity rules.
- **Change Password**
- **Sessions** — session security.
- **Login Audit** — kaun kab login hua.

## Privacy & Consent

Consent management, **erasure requests** aur **DPDPA compliance** (India ka Digital Personal Data Protection Act). Yahan aap user consent track karte hain aur data delete karne ki requests handle karte hain.

## Organization Roles vs Permission Profiles

Yeh do alag cheezein hain — confuse mat hoiye:

| | Organization Roles | Permission Profiles |
| --- | --- | --- |
| **Kya batata hai** | Position — Department Head, Site Manager… | Access — kya dekh/kar sakta hai |
| **Kahan use hota hai** | Approvals | Poore app mein |
| **Kahan set hota hai** | [Instance Configurations](/docs/product-documentation/hinglish/admin/instance-config/#organization-roles) | Users & Permissions |
