---
title: Admin Center overview
description: Admin Center ka naksha — kaun si setting kis group mein milti hai.
sidebar:
  order: 1
---

**Admin Center** woh jagah hai jahan se Opsore ki saari configuration hoti hai.

**Kahan milega:** left navigation → **Admin**, ya top bar ka **Setup** (gear) icon.

## Upar ke cards

- **Search in Setup** — setting ka naam type karke seedha wahan pahunchein.
- **Health & Governance** — setup kitna ready hai (percentage).
- **Modules** — kitne modules on hain. ([Modules](/docs/product-documentation/hinglish/admin/modules/))
- **Finish setting up your service desk** — [Guided Setup](/docs/product-documentation/hinglish/getting-started/guided-setup/) ka progress aur **Continue setup** button.

## Settings ke groups

| Group | Andar kya hai | Guide |
| --- | --- | --- |
| **Instance Configurations** | Tenant Identity & Branding, System Customization, Sites & Locations, Business Calendar, Departments, Categories, Organization Roles, Translations, Guided Setup | [Instance Configurations](/docs/product-documentation/hinglish/admin/instance-config/) |
| **Users & Permissions** | Permission Profiles, User Management, Assignment Groups, Auth & Security, Privacy & Consent | [Users & Permissions](/docs/product-documentation/hinglish/admin/users-permissions/) |
| **Mail Settings** | Email Sending, Mail Collectors, Mail Blacklists, Notification Rules | [Mail & Notifications](/docs/product-documentation/hinglish/admin/mail-notifications/) |
| **Customization** | Incident Management, Problem Management, Change Management, Custom Fields, KB Access Control | [Customization](/docs/product-documentation/hinglish/admin/customization/) |
| **Templates & Forms** | Service Category, Incident/Problem/Change/Solution/Task/Announcement/Asset templates, Form Rules | [Templates & Forms](/docs/product-documentation/hinglish/admin/templates-forms/) |
| **Self-Service Portal** | Portal Branding, Announcements | [Templates & Forms](/docs/product-documentation/hinglish/admin/templates-forms/#self-service-portal-settings) |
| **Automation** | Business Rules, SLA & OLA, Status Workflows, Scheduled Tasks, Recurring Tickets, Closure Rules, Delegation, Workflows, Conflict Detection | [Automation](/docs/product-documentation/hinglish/admin/automation/) · [SLA & OLA](/docs/product-documentation/hinglish/admin/sla-ola/) |
| **Assets & CMDB** | Asset Configuration, CI Classes, Relationship Types | [Customization](/docs/product-documentation/hinglish/admin/customization/#assets--cmdb-settings) |
| **Probes & Discovery** | IP Networks, Discovery Rules, Agent Management, Opsore Desk settings | [Discovery & Agents](/docs/product-documentation/hinglish/assets-cmdb/discovery-agents/) |
| **User Survey** | Survey Settings, Define Survey, Survey Preview, Survey Results | [Customization](/docs/product-documentation/hinglish/admin/customization/#user-survey) |
| **Data Administration** | Data Retention, Audit Configuration, Export History, Import Data | [Data Administration](/docs/product-documentation/hinglish/admin/data-admin/) |
| **Integrations** | Active Directory, AI Providers, Channels, Webhooks, Events | [Integrations & AI](/docs/product-documentation/hinglish/admin/integrations-ai/) |
| **Logs & Diagnostics** | Dead-Letter Queue, Delivery Trace, Notification DLQ, Storm Breaker, Field-level Permissions | [Data Administration](/docs/product-documentation/hinglish/admin/data-admin/#logs--diagnostics) |

## Admin pages ka layout

Kisi bhi setting page par left mein wahi groups ek collapsible menu mein dikhte hain. Jis group mein aap hain woh khula rehta hai, aur kai pages ke apne **sub-pages** bhi yahin dikhte hain (jaise *Auth & Security* ke neeche *Two-Factor Auth, Password Policies, Sessions…*).

:::tip
Setting ka naam yaad nahi? Top bar ke global **Search** mein type karein — woh modules, settings aur actions teeno dhundhta hai.
:::

:::caution
Admin Center ki settings **poore tenant** par asar karti hain. Koi badi cheez (jaise status workflow ya SLA policy) badalne se pehle soch lein ki chalte hue tickets par kya asar hoga.
:::
