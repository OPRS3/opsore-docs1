---
title: SLA & OLA
description: Response aur resolution targets, policy matching ka order aur escalation levels.
sidebar:
  order: 8
---

- **SLA (Service Level Agreement)** — users se kiya gaya vaada: kitni der mein **respond** aur kitni der mein **resolve** karenge.
- **OLA (Operational Level Agreement)** — internal teams ke beech ka agreement, taaki SLA poora ho sake.

**Kahan milega:** `Admin Center → Automation → SLA & OLA`

## SLA policy mein kya hota hai

Har policy mein:

- **Priority** — kis priority par lagegi (critical, high, medium, low).
- **Criteria** — extra conditions (jaise *Site is Head Office*).
- **Response target** — pehla response kitni der mein.
- **Resolution target** — poora solve kitni der mein.
- **Business hours** — kis [business calendar](/docs/product-documentation/hinglish/admin/instance-config/#business-calendar) par timer chalega.
- **Escalation levels** — time nikalne par kya ho.

### Example policies

| Policy | Lagti hai jab | Response | Resolution |
| --- | --- | --- | --- |
| Critical SLA | Priority = Critical | 15 min | 2 ghante |
| Medium SLA | Priority = Medium | 2 ghante | 8 ghante |
| Low SLA | Priority = Low | 8 ghante | 1 din |

*(Yeh sirf example hain — apne targets apni team ki capacity ke hisaab se rakhein.)*

## Policy kaise match hoti hai

Yeh sabse important rule hai:

1. Pehle ticket ki **site wali** SLAs try hoti hain, phir **all sites** wali.
2. Har group ke andar **upar se neeche**.
3. Ticket ko **pehli** aisi policy milti hai jiski priority aur criteria match karein.

Order badalne ke liye policy ke **arrows** use karein.

:::caution
Order matter karta hai. Agar ek general policy (*Priority = Medium*) upar hai aur specific policy (*Priority = Medium aur Site = Head Office*) neeche, to site-scope same hone par specific wali kabhi nahi lagegi. **Specific policies upar rakhein.**
:::

## Nayi SLA policy banana

1. **Add SLA Policy** par click karein.
2. Naam, priority aur (optional) criteria dein.
3. Response aur resolution targets bharein.
4. Business hours calendar chunein.
5. Save karke list mein sahi position par le jaayein.

## Escalation levels

Policy par **Add Level** se escalation add karein. Har level ek **percentage** par trigger hota hai (0% se 100% = due) aur ek action leta hai.

Examples:

- **75% par → Notify Assignee** — "SLA warning: resolution time ka 75% nikal gaya."
- **50% par → Escalate to Group** — ticket escalation group ko chala jaye.

Escalation levels reassign, priority change aur in-app alerts bhi kar sakte hain.

### SLA Escalation mails band karna

Upar **"Disable all SLA based mail escalations"** toggle hai. On karne par escalation levels **chalte rehte hain** (reassign, priority, in-app alerts) — sirf unke **emails** band hote hain. Testing ya migration ke time kaam aata hai.

## Clear policy cache

Policy badalne ke baad agar naye tickets par purani policy lag rahi ho, to **Clear policy cache** dabayein.

## SLA kab pause hota hai

- Timer sirf **business hours** mein chalta hai.
- Ticket **Pending / On Hold** hone par SLA pause ho sakta hai (jaise purchase ka wait karte waqt).

## Kahan dekhein SLA kaisa chal raha hai

- Har ticket ke detail page par **SLA block** aur **SLA tab**.
- Incidents list ka **SLA Compliance** column.
- [SLA Dashboard](/docs/product-documentation/hinglish/service-desk/sla-dashboard/) — poori team ka compliance.

## Common galtiyan

| Galti | Nateeja |
| --- | --- |
| Bahut chhote targets | Lagbhag har ticket breach — dashboard bekaar. |
| Galat business calendar/timezone | Target galat time par due. |
| Koi escalation level nahi | Breach hone tak kisi ko pata nahi chalta. |
| Policies ka galat order | Specific policy kabhi lagti hi nahi. |
