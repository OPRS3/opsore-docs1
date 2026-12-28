---
title: Problems
description: Problem Management — root cause analysis, work queues aur Known Errors.
sidebar:
  order: 3
---

**Problem** ka matlab hai baar-baar aane wale incidents ke peeche ka **asli kaaran (root cause)**. Incident ko fix karna aag bujhana hai; problem solve karna aag lagne ki wajah hatana hai — taaki future incidents aaye hi na.

**Kahan milega:** left navigation → **Prob** (Problems)

## Problem list

Status tabs: **All · Open · Assigned · Under Analysis · Resolved · Closed**

Columns: **ID** (jaise `PRB000…`), **Title**, **Status**, **Priority**, **Assignee**, **Signals**, **Linked** (kitne incidents jude hain), **Due Date**, **Updated**, **Major** flag.

Rows select karke upar se **Change Status**, **Assign** ya **Delete** kar sakte hain.

## Work queues

List ke upar **Work Queues** hoti hain jo batati hain kahan dhyan dena hai:

| Queue | Matlab |
| --- | --- |
| **Overdue prevention** | Jinki due date nikal rahi hai. |
| **RCA attention** | Jinka root cause analysis pending hai. |
| **Approval queue** | Approval ka wait kar rahe. |
| **Unpublished known errors** | Known error bana hai par publish nahi hua. |
| **Prevention follow-up** | Preventive action ka follow-up baaki. |
| **Recurrence hotspots** | Jahan incidents baar-baar aa rahe hain. |
| **Closure ready** | Band karne ke liye taiyar. |

Saath mein **Insights & Recommended Actions** panel suggestions deta hai.

## Naya problem banana

**New Problem** par click karein. Form ke sections:

### Details

- **Reported By**, **Site** `*`, **Department** `*`
- **Group** aur **Technician** — kaun own karega.
- **Impact** aur **Urgency** → **Priority** inse derive hoti hai.
- **Status** — naya problem hamesha **Open** se shuru hota hai aur workflow ke through aage badhta hai.
- **Due By Date**

### Classification

**Category → Sub Category → Item**

### Impact & Relationships

- **Assets and CIs involved**
- **Linked Incidents** — jin incidents ki wajah se yeh problem bana.
- **Linked Changes** — fix ke liye jo change raise hua.

### Description

- **Title** `*` aur **Description** `*`
- **Symptoms**, **Business Impact**
- **Workaround** — intake par optional hai.

:::caution
Known Error (KEDB) publish karne se pehle ek **validated workaround** zaroori hai. Shuru mein khaali chhod sakte hain, par publish ke time bharna padega.
:::

Attachments problem **save hone ke baad** upload hote hain. Upar **Select Template** se pre-filled [problem template](/docs/product-documentation/hinglish/admin/templates-forms/) le sakte hain.

## Root Cause Analysis (RCA)

Opsore teen RCA methods support karta hai:

- **5 Whys** — "kyun?" paanch baar poochkar jad tak pahunchna.
- **Fishbone** — causes ko categories mein baantna.
- **Fault Tree** — failure se ulta chalkar causes ka tree banana.

Default method admin [Problem Management settings](/docs/product-documentation/hinglish/admin/customization/#problem-management) mein set karta hai.

## Known Errors (KEDB)

Jab root cause pata chal jaye aur workaround validated ho, to problem ko **Known Error** ke roop mein publish kar sakte hain. Isse agents ko next time wahi issue aane par turant workaround mil jata hai.

- Admin chahe to **"Approve known errors before publishing"** on kar sakta hai — tab har known error ko reviewer approve karega.
- Knowledge Base ki list mein **KEDB** column dikhata hai kaun sa article known error se juda hai.

## Problem se Change

Agar permanent fix ke liye infrastructure mein badlav chahiye, to problem se ek **change request** link hoti hai (title mein `[Fix for PRB…]` jaisa reference dikhta hai). Dekhein: [Changes](/docs/product-documentation/hinglish/service-desk/changes/).
