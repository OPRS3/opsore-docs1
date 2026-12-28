---
title: Incidents & Service Requests
description: Ticket list, naya incident banana, ticket detail page aur ticket par kaam karna.
sidebar:
  order: 1
---

Opsore mein **Incidents** aur **Service Requests** ek hi list mein rehte hain.

- **Incident** — kuch toot gaya ya kaam nahi kar raha (jaise "VPN connect nahi ho raha").
- **Service Request** — kuch chahiye (jaise "naya laptop chahiye", "software install karna hai").

**Kahan milega:** left navigation → **Inc** (Incidents)

## Ticket list

### Tabs aur filters

- **Type tabs:** All Types · Incident · Service Request
- **Status tabs:** All · Open · In Progress · Pending · Resolved · Closed · Cancelled · Unassigned · Reopened · Escalated
- **Search box** — subject ya ID se dhundhein.
- **Dropdowns:** All Incidents (kiske tickets), All Types, All Priority
- **Filters** — aur detailed filtering ke liye.

### List ke columns

Default columns: **ID, Subject, Status, Priority, Requester, Assigned To, Category, SLA Compliance, Updated**.
**Configure columns** button (jaise `9/17`) se aap columns chhupa ya dikha sakte hain.

**SLA Compliance** column batata hai ticket apne target ke kitna paas hai — bacha hua time, ya breach ho chuka ho to kitna late (laal mein).

### Upar ke buttons

| Button | Kaam |
| --- | --- |
| **Views** | Saved views — apne filters save karke dobara use karein. |
| **Export** | List ko export karein. |
| **Trash** | Delete kiye gaye tickets. |
| **New Incident** | Naya ticket banayein. |

Rows ke checkbox select karke ek saath kai tickets par action le sakte hain, aur har row ke end mein **⋯** se us ticket ke actions milte hain.

## Naya incident banana

**New Incident** par click karein (ya top bar ka **+ New**). Form char sections mein hai:

### 1. Request Information

- **Requester** — kiske liye ticket hai.
- **Site** `*` aur **Department** `*` — mandatory.
- **Location**, **Tags** — optional.

### 2. Assignment & Priority

- **Assignment group** aur **Assigned to** — kaun handle karega. Khaali chhodenge to business rules/auto-assign ke hisaab se route ho sakta hai.
- **Source** — Self-Service Portal, Email, Phone Call, Live Chat, Monitoring Alert.
- **Urgency** aur **Impact** — Very High se Very Low tak.
- **Priority** — yeh **urgency × impact** se apne aap nikalti hai.

:::tip
Priority seedha set karne ki koshish mat kijiye. Sahi **urgency** aur **impact** chuniye — priority matrix sahi band de degi, aur usi se SLA lagta hai.
:::

### 3. Classification

- **Type** — Incident ya Service Request.
- **Category** — admin ke banaye [category tree](/docs/product-documentation/hinglish/admin/instance-config/#categories) se.

### 4. Related Information

- **Related assets and CIs** — kaun sa device/service affected hai.
- **Observers / Watchers** — jinhe updates milne chahiye.
- **Short description** `*` aur **Description** `*` — mandatory.
- **Attach files** — drag & drop ya browse.

Upar **Use template…** se pre-filled [incident template](/docs/product-documentation/hinglish/admin/templates-forms/) chun sakte hain. Sab bharne ke baad **Create Ticket**.

### AI help

Agar AI on hai to form mein:

- **Enhance with AI** — aapki description ko behtar likhta hai.
- **AI Assistant** panel — subject aur description type karte hi **type, priority aur category** suggest karta hai.

## Ticket detail page

Kisi ticket par click karne se detail page khulta hai. Upar ticket ID, subject, type, status, priority aur SLA state (jaise *SLA breached*) dikhta hai.

### Quick actions

- **Assign to Me** — ticket apne naam karein.
- **Start Work** — kaam shuru karein (status aage badhta hai).
- **More** — baaki actions.

### Details panel

Requester, Site, Department, Status, Priority, Urgency, Impact, Assignment group, Assigned to, Category, Source, Created, Due date.

**SLA block** mein **Response** aur **Resolution** ke targets, progress percentage aur yeh bhi dikhta hai ki timer kis business calendar aur timezone par chal raha hai.

### Tabs

| Tab | Kya milta hai |
| --- | --- |
| **Activity** | Comments aur updates. |
| **Tasks** | Ticket se jude tasks/checklist. |
| **Links** | Related tickets, problems, changes. |
| **Approvals** | Pending aur ho chuke approvals. |
| **Workflow** | Ticket kis workflow step par hai. |
| **People** | Requester, assignee, watchers. |
| **History** | Poora audit trail. |
| **Time Log** | Kitna time laga. |
| **SLA** | SLA ki detail. |
| **Statistics**, **Costs**, **Items** | Extra data. |

Service requests mein **Request details** aur **Fulfillment Progress** bhi dikhta hai (kitne fulfillment tasks complete hue).

### Reply aur notes

Activity box mein aap do tarah ka message likh sakte hain:

- **Public reply** — requester ko dikhta hai.
- **Internal note** — sirf support team ke liye; requester ko kabhi nahi dikhta.

Saath mein yeh helpers hain: **Templates** (canned replies), **AI Response**, **Summarize**, **Suggest Fix**. Likhne ke baad **Send update**.

Neeche **Documents** section mein files **Upload** ya **Link** kar sakte hain.

## Ticket ka status flow

Statuses: **Open → In Progress → Pending → Resolved → Closed** (aur **Cancelled**).

- Kaun sa status kis status mein ja sakta hai, yeh admin [Status Workflows](/docs/product-documentation/hinglish/admin/automation/#status-workflows) mein tay karta hai.
- **Pending** karte waqt reason dena hota hai (jaise *Awaiting customer response*).
- **Resolve** karte waqt kya-kya zaroori hai (solution, tasks complete, wagairah) — yeh [Closure Rules](/docs/product-documentation/hinglish/admin/automation/#closure-rules) se aata hai.

:::caution
Agar koi status change reject ho raha hai, to iska matlab admin ne woh transition band kiya hai ya closure rule ka koi required field khaali hai.
:::
