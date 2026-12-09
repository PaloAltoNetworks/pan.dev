---
id: introduction
title: Prisma Access Agent
sidebar_label: Overview
keywords:
  - API
  - Reference
---

# Prisma Access Agent

The Prisma Access Agent API lets you define and manage Prisma Access Agent services within Strata Cloud Manager. Use it to turn on Prisma Access Agent for your tenant, configure how users authenticate and connect, and push the resulting configuration.

## What you can do with this API

| Resource | What you manage |
|---|---|
| **Enablement** | Turn Prisma Access Agent on for the tenant. |
| **Settings** | Configure tenant settings such as the tenant domain. |
| **Global Settings** | Configure tenant-wide settings such as cookie lifetime and re-authentication. |
| **Token Lifetime** | Set how long a Prisma Access Agent sign-in token stays valid. |
| **Authentication Profiles** | Create and manage the authentication profiles that Prisma Access Agent uses. |
| **Client Authentications** | Define how Prisma Access Agent users authenticate, per operating system, and reorder the entries. |
| **App Settings** | Configure agent application settings such as connection behavior, gateways, and HIP collection. |
| **Infrastructure Settings** | Create, update, and delete Prisma Access Agent infrastructure settings. |
| **Mobile User Locations** | List the available locations and select a location for Prisma Access Agent. |
| **Config Versions** | Push the candidate configuration. |
| **Jobs** | List jobs and get the status of jobs created by configuration operations, such as a push. |

## Key workflows

**Set up Prisma Access Agent for a tenant:**
1. Enable Prisma Access Agent for the tenant.
2. Create the Prisma Access Agent settings and global settings.
3. Create an authentication profile, then create client authentications that use it.
4. Configure app settings, infrastructure settings, and locations.
5. Push the candidate configuration.

**Push and track a configuration change:**
Call `POST /config-versions/candidate:push` with the folders to push, for example `Mobile Users`. Then call `GET /jobs/{id}` with the job ID from the response to check the result.

## Folder

Most Prisma Access Agent resources are defined in the `Mobile Users` folder. Pass `folder=Mobile Users` as a query parameter on those requests.


