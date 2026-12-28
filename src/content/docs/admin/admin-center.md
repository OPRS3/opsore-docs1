---
title: Admin Center overview
description: A map of the Admin Center — which setting lives in which group.
sidebar:
  order: 1
---

The **Admin Center** is where all Opsore configuration happens.

**Where to find it:** left navigation → **Admin**, or the **Setup** (gear) icon in the top bar.

## Cards at the top

- **Search in Setup** — type a setting's name to go straight to it.
- **Health & Governance** — how ready the setup is (a percentage).
- **Modules** — how many modules are on. ([Modules](/docs/product-documentation/admin/modules/))
- **Finish setting up your service desk** — [Guided Setup](/docs/product-documentation/getting-started/guided-setup/) progress and the **Continue setup** button.

## Settings groups

| Group | What is inside | Guide |
| --- | --- | --- |
| **Instance Configurations** | Tenant Identity & Branding, System Customization, Sites & Locations, Business Calendar, Departments, Categories, Organization Roles, Translations, Guided Setup | [Instance Configurations](/docs/product-documentation/admin/instance-config/) |
| **Users & Permissions** | Permission Profiles, User Management, Assignment Groups, Auth & Security, Privacy & Consent | [Users & Permissions](/docs/product-documentation/admin/users-permissions/) |
| **Mail Settings** | Email Sending, Mail Collectors, Mail Blacklists, Notification Rules | [Mail & Notifications](/docs/product-documentation/admin/mail-notifications/) |
| **Customization** | Incident Management, Problem Management, Change Management, Custom Fields, KB Access Control | [Customization](/docs/product-documentation/admin/customization/) |
| **Templates & Forms** | Service Category, Incident/Problem/Change/Solution/Task/Announcement/Asset templates, Form Rules | [Templates & Forms](/docs/product-documentation/admin/templates-forms/) |
| **Self-Service Portal** | Portal Branding, Announcements | [Templates & Forms](/docs/product-documentation/admin/templates-forms/#self-service-portal-settings) |
| **Automation** | Business Rules, SLA & OLA, Status Workflows, Scheduled Tasks, Recurring Tickets, Closure Rules, Delegation, Workflows, Conflict Detection | [Automation](/docs/product-documentation/admin/automation/) · [SLA & OLA](/docs/product-documentation/admin/sla-ola/) |
| **Assets & CMDB** | Asset Configuration, CI Classes, Relationship Types | [Customization](/docs/product-documentation/admin/customization/#assets--cmdb-settings) |
| **Probes & Discovery** | IP Networks, Discovery Rules, Agent Management, Opsore Desk settings | [Discovery & Agents](/docs/product-documentation/assets-cmdb/discovery-agents/) |
| **User Survey** | Survey Settings, Define Survey, Survey Preview, Survey Results | [Customization](/docs/product-documentation/admin/customization/#user-survey) |
| **Data Administration** | Data Retention, Audit Configuration, Export History, Import Data | [Data Administration](/docs/product-documentation/admin/data-admin/) |
| **Integrations** | Active Directory, AI Providers, Channels, Webhooks, Events | [Integrations & AI](/docs/product-documentation/admin/integrations-ai/) |
| **Logs & Diagnostics** | Dead-Letter Queue, Delivery Trace, Notification DLQ, Storm Breaker, Field-level Permissions | [Data Administration](/docs/product-documentation/admin/data-admin/#logs--diagnostics) |

## Layout of admin pages

On any settings page the same groups appear on the left in a collapsible menu. The group you are in stays open, and many pages show their own **sub-pages** there too (for example *Two-Factor Auth, Password Policies, Sessions…* under *Auth & Security*).

:::tip
Can't remember a setting's name? Type it into the global **Search** in the top bar — it finds modules, settings and actions.
:::

:::caution
Admin Center settings affect the **whole tenant**. Before changing something big (such as a status workflow or an SLA policy), think about the effect on tickets already in progress.
:::
