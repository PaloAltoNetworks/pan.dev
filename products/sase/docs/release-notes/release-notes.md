---
id: release-notes
title: Release Notes
description: Prisma SASE API Release Notes
hide_title: true
slug: /sase/docs/release-notes/release-notes
hide_table_of_contents: false
keywords:
  - sase
---

# Prisma SASE API Release Notes

These release notes identify API changes made for the various SASE services.

- [Prisma Access Cloud Managed Release Notes](https://docs.paloaltonetworks.com/prisma/prisma-access/prisma-access-cloud-managed-release-notes/release-information)
- [Prisma Access Insights Release Updates](https://docs.paloaltonetworks.com/prisma/prisma-access/prisma-access-insights/insights/app-updates)

## December 2026

### Multitenant Monitoring — Multitenant Monitoring APIs v2.0 (New)

Retrieve monitoring data across your tenants, including threats, service connectivity, incidents, Prisma Access Browser activity, license usage, and tenant support information.

<details><summary>View all endpoints (30)</summary>

| Method | Endpoint | Description |
| ------ | -------- | ----------- |
| POST | `/api/mt/monitoring/v2/threats/threats_by_category` | Get Threats by Category |
| POST | `/api/mt/monitoring/v2/threats/threats_by_severity` | Get Threats by Severity |
| POST | `/api/mt/monitoring/v2/threats/threat_count` | Get Threat Count |
| POST | `/api/mt/monitoring/v2/threats/threat_count_histogram` | Get Threat Count Histogram |
| POST | `/api/mt/monitoring/v2/threats/threat_count_ai_security_addon` | Get AI Security Threat Count |
| POST | `/api/mt/monitoring/v2/threats/add-on/{requestType}` | Get Add-On Threat Metrics |
| POST | `/api/mt/monitoring/v2/service-connectivity/status` | Get Service Connectivity Status |
| POST | `/api/mt/monitoring/v2/incidents` | Get Incidents |
| POST | `/api/mt/monitoring/v2/incidents/tenants` | Get Top Tenants by Incidents |
| POST | `/api/mt/monitoring/v2/incidents/count` | Get Incident Count by Severity |
| POST | `/api/mt/monitoring/v2/incidents/trend/open` | Get Open Incident Trend |
| POST | `/api/mt/monitoring/v2/incidents/trend/cleared` | Get Cleared Incident Trend |
| POST | `/api/mt/monitoring/v2/incidents/impactedList` | Get Impacted Objects List |
| POST | `/api/mt/monitoring/v2/prisma-browser/blocked-events` | Get Prisma Browser Blocked Events |
| POST | `/api/mt/monitoring/v2/prisma-browser/metrics-analyzed` | Get Prisma Browser Metrics Analyzed |
| POST | `/api/mt/monitoring/v2/prisma-browser/threat-summary` | Get Prisma Browser Threat Summary by Tenant |
| GET | `/api/mt/monitoring/v2/prisma-browser/idp` | Get IdP Information |
| POST | `/api/mt/monitoring/v2/prisma-browser/active-count` | Get Active User and Device Count |
| POST | `/api/mt/monitoring/v2/prisma-browser/incident` | Get Incident Count by Category |
| POST | `/api/mt/monitoring/v2/prisma-browser/incident-summary` | Get Incident Summary |
| POST | `/api/mt/monitoring/v2/prisma-browser/total-count` | Get Total Event and Tenant Count |
| GET | `/api/mt/monitoring/v2/license/{product}/summary` | Get License Summary |
| GET | `/api/mt/monitoring/v2/license/services/summary` | Get Services Summary |
| GET | `/api/mt/monitoring/v2/license/{product}/details` | Get License Details |
| GET | `/api/mt/monitoring/v2/license/subscription-status` | Get Subscription Status |
| GET | `/api/mt/monitoring/v2/license/addons/summary` | Get Add-ons Summary |
| GET | `/api/mt/monitoring/v2/license/security-addons/summary` | Get Security Add-ons Summary |
| GET | `/api/mt/monitoring/v2/license/trend/services` | Get License Trend By Services |
| GET | `/api/mt/monitoring/v2/license/trend/services/add-ons` | Get License Trend By Add-Ons |
| GET | `/api/mt/monitoring/v2/tenant/support-info` | Get Tenant Support Info |

</details>

See [Multitenant Monitoring APIs](/sase/api/mt-monitoring/) for full details.

---

### Prisma SASE — SD-WAN Legacy (New)

These APIs are used for managing Prisma SD-WAN configuration.

<details><summary>View endpoints (1564)</summary>

| Method | Endpoint | Description |
| ------ | -------- | ----------- |
| POST | `/v2.0/api/accounts/password/reset` | Rest operator password (v2 |
| POST | `/v2.0/api/accounts/verify` | Verify email after signup (v2 |
| GET | `/v2.0/api/api_versions` | Get basic set of available API versions (v2 |
| GET | `/v2.0/api/permissions` | Get list of permitted APIs that the current operator can invoke (v2 |
| GET | `/v2.0/api/profile` | Get current user profile (v2 |
| POST | `/v2.0/api/tenants/{client_id}/logout` | Logout api for esp client |
| POST | `/v2.0/api/tenants/{esp_tenant_id}/monitor/aggregates/healthscore` | Aggregate HealthScore (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/accounts/password/change` | Allows one to change password (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/activeuserips/query` | Query active user mappings of tenant (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/api_versions` | Get API versions for given apiVersions (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/api_versions` | Update Api Versions (v2 |
| PATCH | `/v2.0/api/tenants/{tenant_id}/api_versions` | Patch api versions (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/apnprofiles` | Get all APN Profiles (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/apnprofiles` | Create an APN Profile (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/apnprofiles/query` | Queries db for limit number of apn profiles that match query params |
| GET | `/v2.0/api/tenants/{tenant_id}/apnprofiles/{apnprofile_id}` | Get APN Profile (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/apnprofiles/{apnprofile_id}` | Update an APN Profile (v2 |
| DELETE | `/v2.0/api/tenants/{tenant_id}/apnprofiles/{apnprofile_id}` | Delete an APN Profile (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/appdefs_version/{vid}` | Get system application definitions (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/appdefs_version/{vid}` | Change standard apps version (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/auditlog` | Get audit logs for given tenant (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/auditlog/query` | Get audit logs for given tenant as per specified query filters (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/auditlog/{auditlog_id}` | Get audit logs for given tenant and audit log id (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/base_permissions` | Get a list of tenant base permissions (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/base_roles` | Get a list of tenant base roles (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/bgppeers/status/query` | Queries the BGP Peers Status (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/bulkconfigurations/sitetemplates` | Create site profile (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/bulkconfigurations/sitetemplates/deployments/query` | Get all site profile (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/bulkconfigurations/sitetemplates/query` | Get all site profile (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/bulkconfigurations/sitetemplates/{site_template_id}` | Get site profile (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/bulkconfigurations/sitetemplates/{site_template_id}` | update site profile (v2 |
| DELETE | `/v2.0/api/tenants/{tenant_id}/bulkconfigurations/sitetemplates/{site_template_id}` | delete site profile (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/bulkconfigurations/sitetemplates/{site_template_id}/clone` | Clone Site Profile (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/bulkconfigurations/sitetemplates/{site_template_id}/deployments` | Deploy site (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/bulkconfigurations/sitetemplates/{site_template_id}/deployments/{deployment_id}` | Deployment detail of a site (v2 |
| DELETE | `/v2.0/api/tenants/{tenant_id}/bulkconfigurations/sitetemplates/{site_template_id}/deployments/{deployment_id}` | Delete a deployment (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/bulkconfigurations/sitetemplates/{site_template_id}/deployments/{deployment_id}/status` | Deployment Status of a site (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/bulkconfigurations/sitetemplates/{site_template_id}/status` | Status of profile (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/cellular_module_firmware/status/query` | Query the cellular module firmware upgrade status of all tenant elements (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/cellular_module_images` | Get existing element cellular module images (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/cellular_module_images/{image_id}` | Get information about a element cellular module image (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/cellular_module_revoked_images` | Create a Revoked Cellular Image (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/cellular_modules/query` | Queries db for limit number of cellular modules that match query params |
| GET | `/v2.0/api/tenants/{tenant_id}/certificates` | Get all tenant certificates V2 |
| POST | `/v2.0/api/tenants/{tenant_id}/certificates` | Create or import new certificate v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/certificates/revoked` | Retrieve all revoked CICs for a tenant (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/certificates/{certificate_id}` | Get a specific certificate of tenant v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/certificates/{certificate_id}` | Update certificate v2 |
| DELETE | `/v2.0/api/tenants/{tenant_id}/certificates/{certificate_id}` | Delete a certificate of tenant v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/clients` | Get esp tenant clients details for tenant id (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/clients/query` | Get esp tenant clients details for tenant id (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/clients/{client_id}/base_roles` | Get a list of client base roles (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/clients/{client_id}/login` | Login api for esp client (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/clients/{client_id}/roles` | Get a list of client custom roles (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/clients/{client_id}/roles/{role_id}` | Get a client custom role (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/cuid/status` | Get Cuid Status |
| POST | `/v2.0/api/tenants/{tenant_id}/demsiteconfigs/query` | Queries db for Dem site config that match query params |
| POST | `/v2.0/api/tenants/{tenant_id}/demstatus/query` | Query ADEM status (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/deviceidconfigs/query` | Get device id profiles (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/deviceidprofiles` | Get device id profiles (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/deviceidprofiles` | Create device id profile (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/deviceidprofiles/{deviceid_profile_id}/operations` | Associate device id profile in bulk (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/deviceidprofiles/{profile_id}` | Get device id profile (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/deviceidprofiles/{profile_id}` | Update device Id profile configurations (v2 |
| DELETE | `/v2.0/api/tenants/{tenant_id}/deviceidprofiles/{profile_id}` | Delete device Id profile configuration (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/directoryservices` | Get directory service details of tenant (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/directoryservices` | Create Directory Service (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/directoryservices/deltasync` | Force delta sync |
| GET | `/v2.0/api/tenants/{tenant_id}/directoryservices/status` | Get Domain Status |
| POST | `/v2.0/api/tenants/{tenant_id}/directoryservices/sync` | Force full sync |
| PUT | `/v2.0/api/tenants/{tenant_id}/directoryservices/{directory_service_id}` | Update Directory Service (v2 |
| DELETE | `/v2.0/api/tenants/{tenant_id}/directoryservices/{directory_service_id}` | Delete Directory Service (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/directoryservices/{directory_service_id}/domainstatus/{domain_status_id}` | Get DomainStatus By Domain And Type |
| GET | `/v2.0/api/tenants/{tenant_id}/directoryusergroups` | Get users or groups of tenant (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/directoryusergroups/query` | Query users or groups |
| GET | `/v2.0/api/tenants/{tenant_id}/directoryusergroups/{user_group_id}` | Get a specific user or group of tenant (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/directoryusers` | Get users of tenant (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/directoryusers/query` | Query users |
| GET | `/v2.0/api/tenants/{tenant_id}/directoryusers/{user_id}` | Get a specific user or of tenant (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/dnssecuritycategories` | Get all the DNSCategories that are supported, this is a global resource (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/dnssecuritycategories/{dns_category_id}` | Get specific DNSCategory that are supported, this is a global resource (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/dnssecurityprofiles` | Get all DNSSec profiles for a tenant (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/dnssecurityprofiles/{profile_id}` | Get specific DNSSec profile for a tenant based on ID (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/dnsserviceprofiles` | Read all DNS service profiles (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/dnsserviceprofiles` | Create a new DNS service profile (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/dnsserviceprofiles/query` | Query DNS service profile based on parameters (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/dnsserviceprofiles/{dnsservice_role_id}` | Get a DNS service profile (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/dnsserviceprofiles/{dnsservice_role_id}` | Update a DNS service profile (v2 |
| DELETE | `/v2.0/api/tenants/{tenant_id}/dnsserviceprofiles/{dnsservice_role_id}` | Delete a DNS service profile (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/dnsserviceroles` | Read all DNS service roles (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/dnsserviceroles` | Create a new DNS service role (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/dnsserviceroles/query` | Query DNS service role based on parameters (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/dnsserviceroles/{dnsservice_role_id}` | Get a DNS service role (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/dnsserviceroles/{dnsservice_role_id}` | Update a DNS service role (v2 |
| DELETE | `/v2.0/api/tenants/{tenant_id}/dnsserviceroles/{dnsservice_role_id}` | Delete a DNS service role (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/dnsservices/query` | Query DNS service config based on parameters (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/elementpassageconfigs` | Get all element passage config from NB (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/elements/bulk_config_state/query` | Get element config/state info for queried elements from NB (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/elements/correlationevents/query` | Query element correlation events |
| POST | `/v2.0/api/tenants/{tenant_id}/elements/software/state/query` | Query software state for all tenants elements (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/elements/{element_id}/cellular_modules` | Get all cellular modules (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/elements/{element_id}/cellular_modules/{cellular_module_id}` | Get cellular module (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/elements/{element_id}/cellular_modules/{cellular_module_id}` | Update cellular module (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/elements/{element_id}/cellular_modules/{cellular_module_id}/firmware` | Get cellular module firmware configuration (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/elements/{element_id}/cellular_modules/{cellular_module_id}/firmware` | Update cellular module firmware configuration (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/elements/{element_id}/cellular_modules/{cellular_module_id}/firmware/status` | Get cellular module firmware configuration status (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/elements/{element_id}/cellular_modules/{cellular_module_id}/sim_security` | Get all cellular modules sim security info (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/elements/{element_id}/cellular_modules/{cellular_module_id}/sim_security/{sim_security_id}` | Get cellular module sim security info (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/elements/{element_id}/cellular_modules/{cellular_module_id}/sim_security/{sim_security_id}` | Update cellular module (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/elements/{element_id}/cellular_modules/{cellular_module_id}/status` | Get cellular module status (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/elements/{element_id}/certificate_operations` | Start CIC renewal process for an element device (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/elements/{element_id}/diagnostic_operations` | Execute a diagnostic operation on an element (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/elements/{element_id}/elementaccessstates` | Get specific element's Access State (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/elements/{element_id}/elementpassageconfigs` | Get element passage configuration from NB (v2 |
| DELETE | `/v2.0/api/tenants/{tenant_id}/elements/{element_id}/elementpassageconfigs/{passage_config_id}` | Deletes element passage configuration from NB (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/elements/{element_id}/hardwarebypass` | Get a list of all the hardware bypasses in element (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/elements/{element_id}/interface_authentication/status` | Get all interface authentication status for an element (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/elements/{element_id}/lldp_neighbors/status` | Get all lldp neighbors status for an element (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/elements/{element_id}/mac_addresses/status` | Get mac addresses status for a tenant (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/elements/{element_id}/ntp` | Get all element NTP (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/elements/{element_id}/ntp/{ntp_id}` | Get specific element NTP (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/elements/{element_id}/ntp/{ntp_id}` | Update an existing element NTP |
| GET | `/v2.0/api/tenants/{tenant_id}/elements/{element_id}/ntp/{ntp_id}/status` | Get specific element NTP (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/elements/{element_id}/operations` | Handle operations on element |
| POST | `/v2.0/api/tenants/{tenant_id}/elements/{element_id}/otpaccess` | Verify Challenge phrase and generate response phrase (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/elements/{element_id}/passages` | Get element passages from NB (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/elements/{element_id}/passages/{passage_id}` | Get passage from NB (v2 |
| DELETE | `/v2.0/api/tenants/{tenant_id}/elements/{element_id}/passages/{passage_id}` | Delete passage from NB (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/elements/{element_id}/radii` | Get all radius configuration of an element in a tenant (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/elements/{element_id}/radii` | Used to create element radius (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/elements/{element_id}/radii/{radius_id}` | Get radius configuration of a element (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/elements/{element_id}/radii/{radius_id}` | Used for element radius configuration updates (v2 |
| DELETE | `/v2.0/api/tenants/{tenant_id}/elements/{element_id}/radii/{radius_id}` | Delete radius configuration in an element (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/elements/{element_id}/radii/{radius_id}/status` | Get specific radius configuration status for a radius config corresponding to a tenant and element (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/elements/{element_id}/software/state` | Get the software upgrade configuration of an element (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/elements/{element_id}/software/state` | Upgrade an element (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/elements/{element_id}/software/status` | Get image status (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/elements/{element_id}/state` | Get element state (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/elements/{element_id}/state` | Update element state (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/elements/{element_id}/support_operations` | Create a new System report using support_operations API (v2 |
| DELETE | `/v2.0/api/tenants/{tenant_id}/elements/{element_id}/toolkitsessions/{session_id}` | Delete Active Passage (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/elements/{element_id}/ws/toolkitsessions` | Open an interactive WebSocket terminal session to an ION element (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/elementsecurityzones/query` | Query element security zones |
| POST | `/v2.0/api/tenants/{tenant_id}/elementshells/query` | Queries db for limit number of element shells that match query params |
| GET | `/v2.0/api/tenants/{tenant_id}/elementsystemlimitprofiles` | Get All Element System Limit Profiles (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/elementsystemlimitprofiles` | Create a new Element System Limit Profile (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/elementsystemlimitprofiles/query` | Query Element System Limit Profiles (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/elementsystemlimitprofiles/{element_system_limit_profile_id}` | Get Element System Limit Profile (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/elementsystemlimitprofiles/{element_system_limit_profile_id}` | Update Element System Limit Profile (v2 |
| DELETE | `/v2.0/api/tenants/{tenant_id}/elementsystemlimitprofiles/{element_system_limit_profile_id}` | Delete Element System Limit Profile (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/elementusers` | Get all element User (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/elementusers` | Create Element User (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/elementusers/{user_id}` | Get specific element User (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/elementusers/{user_id}` | Update an existing element user |
| DELETE | `/v2.0/api/tenants/{tenant_id}/elementusers/{user_id}` | Delete element user (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/elementusers/{user_id}/access` | Get all accesses for a particular user (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/elementusers/{user_id}/access` | Grant Specific role to Element user on specific element (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/elementusers/{user_id}/access/{access_id}` | Get specific element User access (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/elementusers/{user_id}/access/{access_id}` | Update an existing element user access |
| DELETE | `/v2.0/api/tenants/{tenant_id}/elementusers/{user_id}/access/{access_id}` | Delete element user Access (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/elementusers/{user_id}/password` | Get element user password (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/enterpriseprefixset` | GET the tenant enterprise prefix set (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/enterpriseprefixset` | Update the tenant enterprise prefix set (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/entities/{element_id}/certificates` | Retrieve all CICs for a particular element (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/esp` | Get esp tenant details for tenant id (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/eventcodes` | EventCodesAPI (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/eventcorrelationpolicyrules/query` | Queries db for limit number of event correlation policyrules that match query params |
| GET | `/v2.0/api/tenants/{tenant_id}/eventcorrelationpolicysets` | Get all event correlation policysets (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/eventcorrelationpolicysets` | Queries db for limit number of event correlation policysets that match query params |
| POST | `/v2.0/api/tenants/{tenant_id}/eventcorrelationpolicysets/query` | Queries db for limit number of event correlation policysets that match query params |
| GET | `/v2.0/api/tenants/{tenant_id}/eventcorrelationpolicysets/{policy_set_id}` | Get event correlation policyset (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/eventcorrelationpolicysets/{policy_set_id}` | Update event correlation policyset configuration (v2 |
| DELETE | `/v2.0/api/tenants/{tenant_id}/eventcorrelationpolicysets/{policy_set_id}` | Delete specific event correlation policyset (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/eventcorrelationpolicysets/{policy_set_id}/eventcorrelationpolicyrules` | Get all event correlation policyrules (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/eventcorrelationpolicysets/{policy_set_id}/eventcorrelationpolicyrules` | Create event correlation policyrule configuration (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/eventcorrelationpolicysets/{policy_set_id}/eventcorrelationpolicyrules/{policy_rule_id}` | Get event correlation policy rule (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/eventcorrelationpolicysets/{policy_set_id}/eventcorrelationpolicyrules/{policy_rule_id}` | Update event correlation policyrule configuration (v2 |
| DELETE | `/v2.0/api/tenants/{tenant_id}/eventcorrelationpolicysets/{policy_set_id}/eventcorrelationpolicyrules/{policy_rule_id}` | Delete specific event correlation policy rule (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/events/operations` | EventsOperationsAPI (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/events/summary` | EventsSummaryAPI (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/extensions` | Get all extensions from NB (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/extensions/query` | Queries db for limit number of tenant extensions that match the query params |
| GET | `/v2.0/api/tenants/{tenant_id}/extensions/{extension_id}` | Get extension from NB (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/externalcaconfigs` | Retrieve an existing CertificateAuthorityConfigDO object by tenant ID only (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/externalcaconfigs` | Create a new certificate authority configuration (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/externalcaconfigs/{externalcaconfig_id}` | Retrieve an existing CertificateAuthorityConfigDO object by tenant ID and ID (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/externalcaconfigs/{externalcaconfig_id}` | Update an existing certificate authority configuration (v2 |
| DELETE | `/v2.0/api/tenants/{tenant_id}/externalcaconfigs/{externalcaconfig_id}` | Delete a existing CertificateAuthorityConfigDO object by tenant ID and ID (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/globalprefixfilters` | Get global prefix filters |
| POST | `/v2.0/api/tenants/{tenant_id}/globalprefixfilters` | Create a new global prefix filter |
| POST | `/v2.0/api/tenants/{tenant_id}/globalprefixfilters/query` | Query DB for the list of params |
| GET | `/v2.0/api/tenants/{tenant_id}/globalprefixfilters/{filter_id}` | Get a specific global prefix filter |
| PUT | `/v2.0/api/tenants/{tenant_id}/globalprefixfilters/{filter_id}` | Update a new global prefix filter |
| DELETE | `/v2.0/api/tenants/{tenant_id}/globalprefixfilters/{filter_id}` | Delete a global prefix filter |
| GET | `/v2.0/api/tenants/{tenant_id}/hubserviceendpoints` | Get HubServiceEndpoints of a tenant (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/incidentresources/pquery` | Query incident objects additional data |
| POST | `/v2.0/api/tenants/{tenant_id}/incidentsettings/pquery` | Query incident objects additional data |
| POST | `/v2.0/api/tenants/{tenant_id}/interfaces/correlationevents/query` | Query Interface correlation events |
| POST | `/v2.0/api/tenants/{tenant_id}/interfaces/status/query` | Query interface status (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/iotdevicemappings/query` | Query the Active Device Profiles (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/iotdevicemappings/{mapping_id}` | Get the active ip mappings (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/iotdictionary` | Get all the XML Ingested data (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/iotdictionary/query` | Query the Device Dictionary (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/iotdictionary/{device_dictionary_id}` | Get specific device dictionary (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/iotservices` | Get the confidence score of the mappings stored in the IOT portal (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/iotservices` | POST the confidence score of the mappings stored in the IOT portal (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/iotservices/{iot_service_id}` | PUT the confidence score of the mappings stored in the IOT portal (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/ipfix/query` | Queries db for limit number of ipfix configs that match query params |
| GET | `/v2.0/api/tenants/{tenant_id}/ipfixcollectorcontexts` | Get all IPFix collector context (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/ipfixcollectorcontexts` | Create a IPFix Collector context (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/ipfixcollectorcontexts/query` | Queries db for limit number of ipfix collector context that match query params |
| GET | `/v2.0/api/tenants/{tenant_id}/ipfixcollectorcontexts/{context_id}` | Get IPFix collector context (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/ipfixcollectorcontexts/{context_id}` | Update a IPFix Collector context (v2 |
| DELETE | `/v2.0/api/tenants/{tenant_id}/ipfixcollectorcontexts/{context_id}` | Delete a IPFix collector context (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/ipfixfiltercontexts` | Get all IPFix filter context (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/ipfixfiltercontexts` | Create a IPFix Filter context (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/ipfixfiltercontexts/query` | Queries db for limit number of ipfix filter context that match query params |
| GET | `/v2.0/api/tenants/{tenant_id}/ipfixfiltercontexts/{context_id}` | Get IPFix filter context (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/ipfixfiltercontexts/{context_id}` | Update a IPFix Filter context (v2 |
| DELETE | `/v2.0/api/tenants/{tenant_id}/ipfixfiltercontexts/{context_id}` | Delete a IPFix filter context (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/ipfixglobalprefixes` | Get all IPFix global prefix (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/ipfixglobalprefixes` | Create a IPFix Global prefix (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/ipfixglobalprefixes/{prefix_id}` | Get IPFix global prefix (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/ipfixglobalprefixes/{prefix_id}` | Update a IPFix Global prefix (v2 |
| DELETE | `/v2.0/api/tenants/{tenant_id}/ipfixglobalprefixes/{prefix_id}` | Delete a IPFix global prefix (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/ipfixlocalprefixes` | Get all IPFix local prefix (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/ipfixlocalprefixes` | Create a IPFix local prefix (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/ipfixlocalprefixes/query` | Queries db for limit number of ipfix site prefix association that match query (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/ipfixlocalprefixes/{prefix_id}` | Get IPFix local prefix (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/ipfixlocalprefixes/{prefix_id}` | Update a IPFix local prefix (v2 |
| DELETE | `/v2.0/api/tenants/{tenant_id}/ipfixlocalprefixes/{prefix_id}` | Delete a IPFix local prefix (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/ipfixprofiles` | Get all IPFix Profiles (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/ipfixprofiles` | Create a IPFix Profile (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/ipfixprofiles/query` | Queries db for limit number of ipfix profiles that match query params |
| GET | `/v2.0/api/tenants/{tenant_id}/ipfixprofiles/{profile_id}` | Get IPFix Profile (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/ipfixprofiles/{profile_id}` | Update a IPFix Profile (v2 |
| DELETE | `/v2.0/api/tenants/{tenant_id}/ipfixprofiles/{profile_id}` | Delete IPFix Profile (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/ipfixtemplates` | Get all IPFix templates (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/ipfixtemplates` | Create a IPFix template (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/ipfixtemplates/query` | Queries db for limit number of ipfix templates that match query params |
| GET | `/v2.0/api/tenants/{tenant_id}/ipfixtemplates/{template_id}` | Get IPFix template (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/ipfixtemplates/{template_id}` | Update a IPFix template (v2 |
| DELETE | `/v2.0/api/tenants/{tenant_id}/ipfixtemplates/{template_id}` | Delete a IPFix template (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/licenses` | Get all licenses for a tenant (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/licenses_purchase/rquery` | Query license PURCHASE data only across client tenants for MSP (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/licenses_usage/rquery` | Query license USAGE data only across client tenants for MSP (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/localprefixfilters` | Get local prefix filters |
| POST | `/v2.0/api/tenants/{tenant_id}/localprefixfilters` | Create a new local prefix filter |
| POST | `/v2.0/api/tenants/{tenant_id}/localprefixfilters/query` | Query DB for the list of params |
| GET | `/v2.0/api/tenants/{tenant_id}/localprefixfilters/{localprefixfilter_id}` | Get a specific local prefix filter |
| PUT | `/v2.0/api/tenants/{tenant_id}/localprefixfilters/{localprefixfilter_id}` | Update a new local prefix filter |
| DELETE | `/v2.0/api/tenants/{tenant_id}/localprefixfilters/{localprefixfilter_id}` | Delete a local prefix filter |
| POST | `/v2.0/api/tenants/{tenant_id}/login/password/forgot` | Forgot password API (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/machine_upgrade/query` | Query Machine Upgrade Config (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/machines/{machine_id}/allocate_to_shell` | Allocate Element Shell to Machine (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/machines/{machine_id}/cellular_modules` | Get all cellular modules (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/machines/{machine_id}/cellular_modules/{cellular_module_id}` | Get cellular module (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/machines/{machine_id}/cellular_modules/{cellular_module_id}/firmware` | Get cellular module firmware configuration (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/machines/{machine_id}/cellular_modules/{cellular_module_id}/firmware` | Update cellular module firmware configuration (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/machines/{machine_id}/cellular_modules/{cellular_module_id}/firmware/status` | Get cellular module firmware configuration status (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/machines/{machine_id}/cellular_modules/{cellular_module_id}/status` | Get cellular module status (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/machines/{machine_id}/software` | Get all Machine Software (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/machines/{machine_id}/software/{software_id}` | Get Machine Software (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/machines/{machine_id}/software/{software_id}` | Update Machine Software (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/machines/{machine_id}/software/{software_id}/status` | Get all Machine Software Statuses (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/machines/{machine_id}/software/{software_id}/status/{status_id}` | Get Machine Software Status (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/machines/{machine_id}/state` | Allocate Element Shell to Machine (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/microsegments/query` | Query all microsegments for tenant (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/migratecbtoezb` | Get migration API status (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/migratecbtoezb` | Trigger migration API (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/monitor/aaa_client_metrics` | Radius client metrics (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/monitor/aaa_metrics` | Returns radius metrics schema for Version 2 |
| POST | `/v2.0/api/tenants/{tenant_id}/monitor/aaa_metrics` | Radius metrics (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/monitor/aaa_metrics/topn` | Radius metrics Top N (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/monitor/agg_bw_stats` | Get Bandwidth Schema (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/monitor/agg_bw_stats` | Query Bandwidth Stats (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/monitor/aggregatebandwidth/query` | Get aggregate bandwidth statistics (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/monitor/aggregates/application/qos` | Query Application QOS Aggregates (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/monitor/aggregates/bandwidth` | Aggregate Bandwidth API (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/monitor/aggregates/multicast/mroute` | Query Multicast statistics (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/monitor/aggregates/multicast/wan_neighbor` | Query WAN Neighbor statistics (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/monitor/aiops/aggregates` | Get site or path level aggregated statistics (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/monitor/aiops/aggregates` | Query and get site or path level aggregated statistics (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/monitor/aiops/health` | Get Healthscore parameters (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/monitor/aiops/health` | Healthscore metrics (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/monitor/aiops/object_stats` | Get App object statistics (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/monitor/aiops/object_stats` | Query and get App object statistics (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/monitor/app_acceleration` | Query App Acceleration details (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/monitor/application/qos_metrics` | Query Time series Application QOS metrics (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/monitor/application/qos_metrics/{application_name}` | Get details of Application Qos metrics (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/monitor/application/users` | Query Application users (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/monitor/applicationstats/query` | Get application statistics (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/monitor/applicationsummary/query` | Get application summary statistics (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/monitor/cellular_metrics` | Returns cellular metrics schema for Version 2 |
| POST | `/v2.0/api/tenants/{tenant_id}/monitor/cellular_metrics` | Cellular metrics for Version 2 |
| POST | `/v2.0/api/tenants/{tenant_id}/monitor/cellular_metrics/topn` | Cellular metrics Top N (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/monitor/insights` | Insights API (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/monitor/insightslist` | Insights List API (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/monitor/lqm_point_metrics` | LQM Point metrics (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/monitor/metrics/probes` | Query and get probe monitor metrics (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/monitor/metrics/probes/{mtype}` | Get details of probe monitor metrics (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/monitor/network_point_metrics` | Network Point Metrics BandwidthUsage (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/monitor/network_point_metrics_bw` | Network Point Metrics BandwidthUsage (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/monitor/network_point_metrics_hs` | Network Point Metrics HealthScore (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/monitor/probe_point_metrics` | Probe Point metrics (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/monitor/qos_metrics` | Get details of Qos metrics (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/monitor/qos_metrics` | Query Qos metrics (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/monitor/sys_metrics/topn` | Sysmetrics Top N (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/monitor/sys_point_metrics` | Sys Point metrics (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/monitor/topn_traffic_vol/query` | Top N Traffic Volume Stats (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/monitor/traffic_risk_exposure` | Traffic Risk Exposure API (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/mstp_instances/query` | Queries db for limit number of MSTP Instances that match query params |
| POST | `/v2.0/api/tenants/{tenant_id}/multicastdynamicrps/query` | Query Multicast Dynamic RPs (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/multicastigmpmemberships/query` | Query Multicast IGMP group membership information (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/multicastpeergroups` | Get multicast peer groups (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/multicastpeergroups` | Create multicast peer group (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/multicastpeergroups/{peer_group_id}` | Get multicast peer group (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/multicastpeergroups/{peer_group_id}` | Update multicast peer group (v2 |
| DELETE | `/v2.0/api/tenants/{tenant_id}/multicastpeergroups/{peer_group_id}` | Delete multicast peer group (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/multicastroutes/query` | Query Multicast route table (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/multicastrps/query` | Query Multicast RP config (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/multicaststatus/query` | Query Multicast status information (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/multicastwanstatus/query` | Query Multicast WAN status (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/natglobalprefixes` | Get all Global NAT prefixes |
| POST | `/v2.0/api/tenants/{tenant_id}/natglobalprefixes` | Create a new NAT global prefix |
| POST | `/v2.0/api/tenants/{tenant_id}/natglobalprefixes/query` | Query Global Prefixes |
| GET | `/v2.0/api/tenants/{tenant_id}/natglobalprefixes/{prefix_id}` | Get a specific NAT global prefix |
| PUT | `/v2.0/api/tenants/{tenant_id}/natglobalprefixes/{prefix_id}` | Update an existing NAT prefix |
| DELETE | `/v2.0/api/tenants/{tenant_id}/natglobalprefixes/{prefix_id}` | Delete a NAT Global Prefix |
| GET | `/v2.0/api/tenants/{tenant_id}/natlocalprefixes` | Get NAT local prefixes |
| POST | `/v2.0/api/tenants/{tenant_id}/natlocalprefixes` | Create a new NAT local prefix |
| POST | `/v2.0/api/tenants/{tenant_id}/natlocalprefixes/query` | Query site local prefixes |
| GET | `/v2.0/api/tenants/{tenant_id}/natlocalprefixes/{prefix_id}` | Get a specific NAT local prefix |
| PUT | `/v2.0/api/tenants/{tenant_id}/natlocalprefixes/{prefix_id}` | Update a  NAT local prefix |
| DELETE | `/v2.0/api/tenants/{tenant_id}/natlocalprefixes/{prefix_id}` | Delete a NAT local prefix |
| GET | `/v2.0/api/tenants/{tenant_id}/natpolicypools` | Get NAT Policy Pools |
| POST | `/v2.0/api/tenants/{tenant_id}/natpolicypools` | Create a new NATPolicy Pool |
| POST | `/v2.0/api/tenants/{tenant_id}/natpolicypools/query` | Query NAT policy pools |
| GET | `/v2.0/api/tenants/{tenant_id}/natpolicypools/{natpolicy_pool_id}` | Get a specific NAT Policy pool |
| PUT | `/v2.0/api/tenants/{tenant_id}/natpolicypools/{natpolicy_pool_id}` | Update a  NAT Policy Pool |
| DELETE | `/v2.0/api/tenants/{tenant_id}/natpolicypools/{natpolicy_pool_id}` | Delete a NAT Policy Pool |
| POST | `/v2.0/api/tenants/{tenant_id}/natpolicyrules/query` | Query NAT policy rules |
| GET | `/v2.0/api/tenants/{tenant_id}/natpolicysets` | Get all NAT policy sets of tenant |
| POST | `/v2.0/api/tenants/{tenant_id}/natpolicysets` | Create a new NAT Policy Set (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/natpolicysets/query` | Query policy sets |
| GET | `/v2.0/api/tenants/{tenant_id}/natpolicysets/{nat_policy_set_id}` | Get a specific NAT policy set of tenant |
| PUT | `/v2.0/api/tenants/{tenant_id}/natpolicysets/{nat_policy_set_id}` | Update NAT policy set |
| DELETE | `/v2.0/api/tenants/{tenant_id}/natpolicysets/{nat_policy_set_id}` | Delete NAT policy set |
| GET | `/v2.0/api/tenants/{tenant_id}/natpolicysets/{nat_policy_set_id}/natpolicyrules` | Get policy rules of policy set (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/natpolicysets/{nat_policy_set_id}/natpolicyrules` | Create a new NAT Policy Rule (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/natpolicysets/{nat_policy_set_id}/natpolicyrules/{nat_policy_rule_id}` | Get a specific NAT policy rule of tenant (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/natpolicysets/{nat_policy_set_id}/natpolicyrules/{nat_policy_rule_id}` | Update policy rule of tenant |
| DELETE | `/v2.0/api/tenants/{tenant_id}/natpolicysets/{nat_policy_set_id}/natpolicyrules/{nat_policy_rule_id}` | Delete NAT policy rule of tenant |
| GET | `/v2.0/api/tenants/{tenant_id}/natpolicysets/{nat_policy_set_id}/status` | Get a specific NAT policy set status of tenant |
| GET | `/v2.0/api/tenants/{tenant_id}/natpolicysetstacks` | Get all NAT policy Set stacks of tenant |
| POST | `/v2.0/api/tenants/{tenant_id}/natpolicysetstacks` | Create a new NATPolicySet Stack (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/natpolicysetstacks/query` | Query policyset stacks |
| GET | `/v2.0/api/tenants/{tenant_id}/natpolicysetstacks/{natpolicy_set_stack_id}` | Get a specific NAT policy set stack of tenant |
| PUT | `/v2.0/api/tenants/{tenant_id}/natpolicysetstacks/{natpolicy_set_stack_id}` | Update NAT Policy Set Stack |
| DELETE | `/v2.0/api/tenants/{tenant_id}/natpolicysetstacks/{natpolicy_set_stack_id}` | Delete NAT Policy Set Stack |
| GET | `/v2.0/api/tenants/{tenant_id}/natzones` | Get Nat Policy Zones |
| POST | `/v2.0/api/tenants/{tenant_id}/natzones` | Create a Nat Policy Zone |
| POST | `/v2.0/api/tenants/{tenant_id}/natzones/query` | Query NAT policy zones |
| GET | `/v2.0/api/tenants/{tenant_id}/natzones/{nat_policy_zone_id}` | Get a specific Nat Policy Zone |
| PUT | `/v2.0/api/tenants/{tenant_id}/natzones/{nat_policy_zone_id}` | Update a Nat Policy Zone |
| DELETE | `/v2.0/api/tenants/{tenant_id}/natzones/{nat_policy_zone_id}` | Delete a Nat Policy Zone |
| GET | `/v2.0/api/tenants/{tenant_id}/networkcontexts` | Get LAN segments (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/networkcontexts` | Create a new LAN segment (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/networkcontexts/query` | Queries db for limit number of network contexts that match query params |
| GET | `/v2.0/api/tenants/{tenant_id}/networkcontexts/{network_context_id}` | Get LAN segment (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/networkcontexts/{network_context_id}` | Update LAN segment (v2 |
| DELETE | `/v2.0/api/tenants/{tenant_id}/networkcontexts/{network_context_id}` | Delete LAN segment (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/networkpolicyglobalprefixes` | Get all Network policy global prefixes |
| POST | `/v2.0/api/tenants/{tenant_id}/networkpolicyglobalprefixes` | Create a new global prefix |
| POST | `/v2.0/api/tenants/{tenant_id}/networkpolicyglobalprefixes/query` | Query Network Global Prefixes |
| GET | `/v2.0/api/tenants/{tenant_id}/networkpolicyglobalprefixes/{prefix_id}` | Get a specific Network Policy global prefix |
| PUT | `/v2.0/api/tenants/{tenant_id}/networkpolicyglobalprefixes/{prefix_id}` | Update a Network global prefix |
| DELETE | `/v2.0/api/tenants/{tenant_id}/networkpolicyglobalprefixes/{prefix_id}` | Delete a Network Policy Global Prefix |
| GET | `/v2.0/api/tenants/{tenant_id}/networkpolicylocalprefixes` | Get Network Policy local prefixes |
| POST | `/v2.0/api/tenants/{tenant_id}/networkpolicylocalprefixes` | Create a new Network Policy local prefix |
| POST | `/v2.0/api/tenants/{tenant_id}/networkpolicylocalprefixes/query` | Query site network prefix association |
| GET | `/v2.0/api/tenants/{tenant_id}/networkpolicylocalprefixes/{prefix_id}` | Get a specific Network Policy local prefix |
| PUT | `/v2.0/api/tenants/{tenant_id}/networkpolicylocalprefixes/{prefix_id}` | Update a  Network Policy local prefix |
| DELETE | `/v2.0/api/tenants/{tenant_id}/networkpolicylocalprefixes/{prefix_id}` | Delete a Network Policy local prefix |
| GET | `/v2.0/api/tenants/{tenant_id}/networkpolicysets` | Get all network policy sets of tenant |
| POST | `/v2.0/api/tenants/{tenant_id}/networkpolicysets` | Create a new NetworkPolicySet (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/networkpolicysets/query` | Query Network policy sets |
| GET | `/v2.0/api/tenants/{tenant_id}/networkpolicysets/{policy_set_id}` | Get a specific network policy set of tenant |
| PUT | `/v2.0/api/tenants/{tenant_id}/networkpolicysets/{policy_set_id}` | Update Network Policy Set |
| DELETE | `/v2.0/api/tenants/{tenant_id}/networkpolicysets/{policy_set_id}` | Delete Network Policy Set |
| GET | `/v2.0/api/tenants/{tenant_id}/networkpolicysets/{policy_set_id}/status` | Get a specific network policy set status of tenant |
| GET | `/v2.0/api/tenants/{tenant_id}/networkpolicysetstacks` | Get all network policy set stacks of tenant |
| POST | `/v2.0/api/tenants/{tenant_id}/networkpolicysetstacks` | Create a new NetworkPolicySetStack (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/networkpolicysetstacks/query` | Query network policyset stacks |
| GET | `/v2.0/api/tenants/{tenant_id}/networkpolicysetstacks/{policy_set_id}` | Get a specific network policy set stack of tenant |
| PUT | `/v2.0/api/tenants/{tenant_id}/networkpolicysetstacks/{policy_set_id}` | Update a NetworkPolicySetStack (v2 |
| DELETE | `/v2.0/api/tenants/{tenant_id}/networkpolicysetstacks/{policy_set_id}` | Delete a NetworkPolicySetStack (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/networks/bulk_config_state/query` | Get all config/state info for given network from NB (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/ngfwsecuritypolicyglobalprefixes` | Get all Security Policy V2 Global Prefixes for a tenant (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/ngfwsecuritypolicyglobalprefixes` | Create an Security Policy V2 Global Prefix (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/ngfwsecuritypolicyglobalprefixes/query` | Query Security Policy V2 Global Prefixes of a tenant (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/ngfwsecuritypolicyglobalprefixes/{prefix_id}` | Get a Security Policy V2 Global Prefix by tenant ID and its ID (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/ngfwsecuritypolicyglobalprefixes/{prefix_id}` | Update an existing Security Policy V2 Global Prefix (v2 |
| DELETE | `/v2.0/api/tenants/{tenant_id}/ngfwsecuritypolicyglobalprefixes/{prefix_id}` | Delete a Security Policy V2 Local Prefix by tenant ID and its ID (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/ngfwsecuritypolicylocalprefixes` | Get all Security Policy V2 Local Prefixes for a tenant (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/ngfwsecuritypolicylocalprefixes` | Create an Security Policy V2 Local Prefix (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/ngfwsecuritypolicylocalprefixes/query` | Query security policy v2 local prefix site associations of a tenant (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/ngfwsecuritypolicylocalprefixes/{prefix_id}` | Get a Security Policy V2 Local Prefix by tenant ID and its ID (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/ngfwsecuritypolicylocalprefixes/{prefix_id}` | Update an existing Security Policy V2 Local Prefix (v2 |
| DELETE | `/v2.0/api/tenants/{tenant_id}/ngfwsecuritypolicylocalprefixes/{prefix_id}` | Delete a Security Policy V2 Local Prefix by tenant ID and its ID (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/ngfwsecuritypolicysets` | Get all Security Policy V2 Sets by tenant ID (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/ngfwsecuritypolicysets` | Create a Security Policy V2 Set (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/ngfwsecuritypolicysets/query` | Query security policy v2 sets of a tenant (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/ngfwsecuritypolicysets/{policy_set_id}` | Get an existing Security Policy V2 Set by tenant ID and its ID (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/ngfwsecuritypolicysets/{policy_set_id}` | Update an existing Security Policy V2 Set (v2 |
| DELETE | `/v2.0/api/tenants/{tenant_id}/ngfwsecuritypolicysets/{policy_set_id}` | Delete an existing Security Policy V2 Set by tenant ID and its ID (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/ngfwsecuritypolicysetstacks` | Get all Security Policy V2 Set Stacks by tenant ID (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/ngfwsecuritypolicysetstacks` | Create a Security Policy V2 Set Stack (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/ngfwsecuritypolicysetstacks/query` | Query Security Policy V2 Set stacks of a tenant (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/ngfwsecuritypolicysetstacks/{policyset_stack_id}` | Get an existing Security Policy V2 Set Stack by tenant ID and its ID (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/ngfwsecuritypolicysetstacks/{policyset_stack_id}` | Update an existing Security Policy V2 Set Stack (v2 |
| DELETE | `/v2.0/api/tenants/{tenant_id}/ngfwsecuritypolicysetstacks/{policyset_stack_id}` | Delete an existing Security Policy V2 Set Stack by tenant ID and its ID (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/ntp/templates/{template_id}/operations` | Sync NTP Templates (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/operators/{operator_id}/authtokens` | Get a list of auth tokens (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/operators/{operator_id}/authtokens` | Create an auth token (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/operators/{operator_id}/authtokens/{authtoken_id}` | Get an auth token (v2 |
| DELETE | `/v2.0/api/tenants/{tenant_id}/operators/{operator_id}/authtokens/{authtoken_id}` | Delete an auth token (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/operators/{operator_id}/clients/permissions` | Get esp operator permissions assigned under all clients (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/operators/{operator_id}/clients/{client_id}/permissions` | Get client permissions (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/operators/{operator_id}/clients/{client_id}/permissions` | Create or update esp operator permissions assigned under a client (v2 |
| DELETE | `/v2.0/api/tenants/{tenant_id}/operators/{operator_id}/clients/{client_id}/permissions` | Delete esp operator permissions assigned under a client (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/operators/{operator_id}/sessions` | Get all sessions for operator id belonging to a tenant id (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/operators/{operator_id}/sessions/{session_id}` | Get session for tenant_id, operator id, and sessoin id (v2 |
| DELETE | `/v2.0/api/tenants/{tenant_id}/operators/{operator_id}/sessions/{session_id}` | Delete session for tenant_id, operator id, and session id (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/ospfconfigs/query` | Query OSPF config (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/ospfdiscoveredneighbors/query` | Queries the OSPF discovered neighbors (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/ospfreachableprefixes/query` | Queries the OSPF reachable prefixes (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/otpaccessconfigs` | Get all otp access configs |
| PUT | `/v2.0/api/tenants/{tenant_id}/otpaccessconfigs/{otpaccess_config_id}` | Update an OTP Access for all elements under an Tenant |
| GET | `/v2.0/api/tenants/{tenant_id}/panetworks` | Get PA network contexts (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/panetworks/query` | Query db for PA networks that match query parameters (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/panetworks/{pa_network_id}` | Get PA network context (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/pasdwan_integration_status` | Get Native PA SDWAN Integration Tenant Provision Status (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/passages` | Get Tenant passages from NB (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/pathprefixdistributionfilterassociation/query` | Queries the Path Prefix Distribution Filter Association (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/pathprefixdistributionfilters/query` | Queries the Path Prefix Distribution Filter List (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/perfmgmtpolicysets` | Get PERFMGMT Policy Sets (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/perfmgmtpolicysets` | Create a new PERFMGMT Policy Set (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/perfmgmtpolicysets/query` | Query PERFMGMT Policy Set (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/perfmgmtpolicysets/{perfmgmtpolicyset_id}` | Get a PERFMGMT Policy Set (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/perfmgmtpolicysets/{perfmgmtpolicyset_id}` | Update a PERFMGMT Policy Set (v2 |
| DELETE | `/v2.0/api/tenants/{tenant_id}/perfmgmtpolicysets/{perfmgmtpolicyset_id}` | Delete a PERFMGMT Policy Set (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/perfmgmtpolicysets/{perfmgmtpolicyset_id}/status` | Get PERFMGMT Policy Set status (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/perfmgmtpolicysetstacks` | Get PERFMGMT Policy Set Stacks (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/perfmgmtpolicysetstacks` | Create a new PERFMGMT Policy Set Stack (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/perfmgmtpolicysetstacks/query` | Query PERFMGMT Policy Set Stack (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/perfmgmtpolicysetstacks/{perfmgmtpolicysetstack_id}` | Get a PERFMGMT Policy Set Stack (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/perfmgmtpolicysetstacks/{perfmgmtpolicysetstack_id}` | Update a PERFMGMT Policy Set Stack (v2 |
| DELETE | `/v2.0/api/tenants/{tenant_id}/perfmgmtpolicysetstacks/{perfmgmtpolicysetstack_id}` | Delete a PERFMGMT Policy Set Stack (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/perfmgmtthresholdprofiles` | Get ThreholdProfileList (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/perfmgmtthresholdprofiles` | Create a new Threshold Profile (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/perfmgmtthresholdprofiles/query` | Queries db for limit number of tenant level threshold profiles that match query params |
| GET | `/v2.0/api/tenants/{tenant_id}/perfmgmtthresholdprofiles/{profile_id}` | Get a ThresholdProfile (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/perfmgmtthresholdprofiles/{profile_id}` | Update a Threshold Profile (v2 |
| DELETE | `/v2.0/api/tenants/{tenant_id}/perfmgmtthresholdprofiles/{profile_id}` | Delete a Threshold Profile (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/permissions` | Get a list of custom permissions (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/permissions` | Add a custom permission (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/permissions/{permission_id}` | Get a tenant custom permission (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/permissions/{permission_id}` | Update a custom permission (v2 |
| DELETE | `/v2.0/api/tenants/{tenant_id}/permissions/{permission_id}` | Delete a tenant custom permission (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/policysets/bulk_config_state/query` | Get all config/state info across all policysets from NB (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/prefixfilters/query` | Query security prefix filter for NB API |
| GET | `/v2.0/api/tenants/{tenant_id}/prioritypolicyglobalprefixes` | Get all Priority policy prefixes |
| POST | `/v2.0/api/tenants/{tenant_id}/prioritypolicyglobalprefixes` | Create a new global prefix |
| POST | `/v2.0/api/tenants/{tenant_id}/prioritypolicyglobalprefixes/query` | Query Priority Global Prefixes |
| GET | `/v2.0/api/tenants/{tenant_id}/prioritypolicyglobalprefixes/{priority_policy_id}` | Get a specific Netwok Policy global prefix |
| PUT | `/v2.0/api/tenants/{tenant_id}/prioritypolicyglobalprefixes/{priority_policy_id}` | Update a  Priority global prefix |
| DELETE | `/v2.0/api/tenants/{tenant_id}/prioritypolicyglobalprefixes/{priority_policy_id}` | Delete a Priority Policy Global Prefix |
| GET | `/v2.0/api/tenants/{tenant_id}/prioritypolicylocalprefixes` | Get Priority Policy local prefixes |
| POST | `/v2.0/api/tenants/{tenant_id}/prioritypolicylocalprefixes` | Create a new Priority Policy local prefix |
| POST | `/v2.0/api/tenants/{tenant_id}/prioritypolicylocalprefixes/query` | Query site priority prefix association |
| GET | `/v2.0/api/tenants/{tenant_id}/prioritypolicylocalprefixes/{priority_policy_id}` | Get a specific Priority Policy local prefix |
| PUT | `/v2.0/api/tenants/{tenant_id}/prioritypolicylocalprefixes/{priority_policy_id}` | Update a  Priority Policy local prefix |
| DELETE | `/v2.0/api/tenants/{tenant_id}/prioritypolicylocalprefixes/{priority_policy_id}` | Delete a Priority Policy local prefix |
| GET | `/v2.0/api/tenants/{tenant_id}/prioritypolicysets` | Get all priority policy sets of tenant |
| POST | `/v2.0/api/tenants/{tenant_id}/prioritypolicysets` | Create a new PriorityPolicySet (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/prioritypolicysets/query` | Query Priority policy sets |
| GET | `/v2.0/api/tenants/{tenant_id}/prioritypolicysets/{policy_set_id}` | Get a specific priority policy set of tenant |
| PUT | `/v2.0/api/tenants/{tenant_id}/prioritypolicysets/{policy_set_id}` | Update Priority Policy Set |
| DELETE | `/v2.0/api/tenants/{tenant_id}/prioritypolicysets/{policy_set_id}` | Delete Priority Policy Set |
| GET | `/v2.0/api/tenants/{tenant_id}/prioritypolicysets/{policy_set_id}/status` | Get a specific priority policy set status of tenant |
| GET | `/v2.0/api/tenants/{tenant_id}/prioritypolicysetstacks` | Get all Priority policy set stacks of tenant |
| POST | `/v2.0/api/tenants/{tenant_id}/prioritypolicysetstacks` | Create a new PriorityPolicySetStack (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/prioritypolicysetstacks/query` | Query priority policyset stacks |
| GET | `/v2.0/api/tenants/{tenant_id}/prioritypolicysetstacks/{policy_set_id}` | Get a specific Priority policy set stack of tenant |
| PUT | `/v2.0/api/tenants/{tenant_id}/prioritypolicysetstacks/{policy_set_id}` | Update a PriorityPolicySetStack (v2 |
| DELETE | `/v2.0/api/tenants/{tenant_id}/prioritypolicysetstacks/{policy_set_id}` | Delete a PriorityPolicySetStack (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/prismaaccess_configs/query` | Query Prisma Access config (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/prismasase_connections/query` | Get a list of SASE connections (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/prismasase_connections/status/query` | Get a list of SASE connection statuses (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/probeconfigs` | Get ProbeConfigList (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/probeconfigs` | Create a new Probe Config (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/probeconfigs/query` | Queries db for limit number of tenant level probe profiles that match query params |
| GET | `/v2.0/api/tenants/{tenant_id}/probeconfigs/{config_id}` | Get a ProbeConfig (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/probeconfigs/{config_id}` | Update a ProbeConfig (v2 |
| DELETE | `/v2.0/api/tenants/{tenant_id}/probeconfigs/{config_id}` | Delete a Probe Config (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/probeprofiles` | Get ProbeProfileList (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/probeprofiles` | Create a new PROBE Profile (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/probeprofiles/query` | Queries db for limit number of tenant level probe profiles that match query params |
| GET | `/v2.0/api/tenants/{tenant_id}/probeprofiles/{profile_id}` | Get a ProbeProfile (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/probeprofiles/{profile_id}` | Update a ProbeProfile (v2 |
| DELETE | `/v2.0/api/tenants/{tenant_id}/probeprofiles/{profile_id}` | Delete a PROBE Profile (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/reports` | Get report file (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/reports/query` | Get report file (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/reportsdir` | Get files and folders in specified folder (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/reportsdir/query` | Get files and folders in specified folder (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/reportsurl` | Get download URL for report file (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/roles` | Get a list of custom roles (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/roles` | Add a custom role (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/roles/{role_id}` | Get a custom role (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/roles/{role_id}` | Update a custom role (v2 |
| DELETE | `/v2.0/api/tenants/{tenant_id}/roles/{role_id}` | Delete a custom role (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/saml` | Create sso session (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/saml_idp` | Process SAMLRequest from SP (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sdwanapps/{app_id}/configs` | Get all SD-WAN application configurations (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/sdwanapps/{app_id}/configs` | Create SD-WAN application configuration (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sdwanapps/{app_id}/configs/{cid}` | Get SD-WAN application configuration (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/sdwanapps/{app_id}/configs/{cid}` | Update SD-WAN application configuration (v2 |
| DELETE | `/v2.0/api/tenants/{tenant_id}/sdwanapps/{app_id}/configs/{cid}` | Delete SD-WAN application configuration (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sdwanapps/{app_id}/status` | GET existing tenant SD-WAN application status |
| POST | `/v2.0/api/tenants/{tenant_id}/securitypolicyrules/query` | Queries db for limit number of LAN networks that match query params |
| GET | `/v2.0/api/tenants/{tenant_id}/securitypolicysets` | Get tenant security policy sets |
| POST | `/v2.0/api/tenants/{tenant_id}/securitypolicysets` | Create a new tenant security policy set |
| POST | `/v2.0/api/tenants/{tenant_id}/securitypolicysets/query` | Queries db for limit number of security policysets that match query params |
| GET | `/v2.0/api/tenants/{tenant_id}/securitypolicysets/{policy_set_id}` | Get tenant security policy set |
| PUT | `/v2.0/api/tenants/{tenant_id}/securitypolicysets/{policy_set_id}` | Update a tenant security policy set |
| DELETE | `/v2.0/api/tenants/{tenant_id}/securitypolicysets/{policy_set_id}` | Delete a security policyset |
| POST | `/v2.0/api/tenants/{tenant_id}/securitypolicysets/{policy_set_id}/firewallpolicyruleorder` | Update a tenant security policy set |
| GET | `/v2.0/api/tenants/{tenant_id}/securitypolicysets/{policy_set_id}/securitypolicyrules` | Get tenant security policy rules |
| POST | `/v2.0/api/tenants/{tenant_id}/securitypolicysets/{policy_set_id}/securitypolicyrules` | Create a new tenant security policy rule |
| GET | `/v2.0/api/tenants/{tenant_id}/securitypolicysets/{policy_set_id}/securitypolicyrules/{policy_rule_id}` | Get tenant security policy rule |
| PUT | `/v2.0/api/tenants/{tenant_id}/securitypolicysets/{policy_set_id}/securitypolicyrules/{policy_rule_id}` | Update a tenant security policy rule |
| DELETE | `/v2.0/api/tenants/{tenant_id}/securitypolicysets/{policy_set_id}/securitypolicyrules/{policy_rule_id}` | Delete a security policyrule |
| GET | `/v2.0/api/tenants/{tenant_id}/securityprofilegroups` | Get all Security Profile Groups by tenant ID (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/securityprofilegroups` | Create a Security Profile Group (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/securityprofilegroups/query` | Query Security profile groups of a tenant (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/securityprofilegroups/{profile_group_id}` | Get an existing Security Profile group by tenant ID and its ID (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/securityprofilegroups/{profile_group_id}` | Update an existing Security Profile Group (v2 |
| DELETE | `/v2.0/api/tenants/{tenant_id}/securityprofilegroups/{profile_group_id}` | Delete an existing Security Profile Group by tenant ID and its ID (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/servicebindingmaps` | Get getServiceBindingMapList (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/servicebindingmaps` | Create a new Service Binding Map (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/servicebindingmaps/query` | Queries db for limit number of service bindings that match query params |
| GET | `/v2.0/api/tenants/{tenant_id}/servicebindingmaps/{map_id}` | Get a ServiceBindingMap (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/servicebindingmaps/{map_id}` | Update a ServiceBindingMap (v2 |
| DELETE | `/v2.0/api/tenants/{tenant_id}/servicebindingmaps/{map_id}` | Delete a Service Binding Map (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/serviceconnections` | Get All ServiceConnections for a given tenant (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/servicelabels` | Get getServiceLabelList (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/servicelabels` | Create a new Service Label (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/servicelabels/query` | Queries db for limit number of service labels that match query params |
| GET | `/v2.0/api/tenants/{tenant_id}/servicelabels/{service_label_id}` | Get a GetServiceLabel (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/servicelabels/{service_label_id}` | Update a ServiceLabel (v2 |
| DELETE | `/v2.0/api/tenants/{tenant_id}/servicelabels/{service_label_id}` | Delete a Service Label (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/signup` | Signup new operators (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/sites/appacceleration/query` | Query App Acceleration status V2 |
| POST | `/v2.0/api/tenants/{tenant_id}/sites/bulk_config_state/query` | Get site config/state info for queried site from NB (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/sites/bulkoperations` | Bulk site update API (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/sites/correlationevents/query` | Query site correlation events |
| POST | `/v2.0/api/tenants/{tenant_id}/sites/rquery` | Query sites across client tenants for MSP (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/sites/snapshots/query` | Query export jobs (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/anynetlinks/{anynet_id}` | GET anynet link (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/appaccelerationstatus` | Get site App Acceleration status for a tenant (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/correlationevents` | Get site correlation events |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/demsiteconfigs` | Get all ADEM status for a site (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/demsiteconfigs` | Create dem site config (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/demsiteconfigs/{config_id}` | Get dem site config (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/demsiteconfigs/{config_id}` | Update dem site config (v2 |
| DELETE | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/demsiteconfigs/{config_id}` | Delete Start Network Node config (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/demstatus` | Get all ADEM status for a site (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/demstatus/{dem_status_id}` | Get ADEM status for a site (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/deviceidconfigs` | Get device id site configs (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/deviceidconfigs` | Create device id site config (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/deviceidconfigs/{config_id}` | Get device id site config (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/deviceidconfigs/{config_id}` | Update device Id site config (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/deviceidconfigs/{deviceid_config_id}/bulkdelete_snmpdiscoverystartnodes` | Bulk delete Start Network Node config (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/deviceidconfigs/{deviceid_config_id}/snmpdiscoverystartnodes` | Get all Start Network Node config (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/deviceidconfigs/{deviceid_config_id}/snmpdiscoverystartnodes` | Create Start Network Node config (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/deviceidconfigs/{deviceid_config_id}/snmpdiscoverystartnodes/{deviceid_start_node_id}` | Get Start Network Node config (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/deviceidconfigs/{deviceid_config_id}/snmpdiscoverystartnodes/{deviceid_start_node_id}` | Update Start Network Node config (v2 |
| DELETE | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/deviceidconfigs/{deviceid_config_id}/snmpdiscoverystartnodes/{deviceid_start_node_id}` | Delete Start Network Node config (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/admin_state` | Update admin state Northbound (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/application_probe` | Get application probe configuration of element (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/application_probe` | Update application probe configuration (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/bgppeers/{bgp_peer_id}/operations` | Reset BGP peer config (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/bgppeers/{config_id}/advertisedprefixes` | Get BGP Peer advertised prefixes (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/bgppeers/{config_id}/discoveredprefixes` | Get BGP discovered prefix information (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/bgppeers/{config_id}/reachableprefixes` | Get BGP reachable prefix information (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/correlationevents` | Get element correlation events |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/deviceidconfigs` | Get device id element level configs (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/deviceidconfigs` | Create device id element level (source interface) config (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/deviceidconfigs/{deviceid_config_id}` | Get device id element level config (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/deviceidconfigs/{deviceid_config_id}` | Update device id element level (source interface) config (v2 |
| DELETE | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/deviceidconfigs/{deviceid_config_id}` | Delete device id element level (source interface) config (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/dnsservices` | Read all DNS service configs (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/dnsservices` | Create a new DNS service config (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/dnsservices/{dnsservice_role_id}` | Get a DNS service config (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/dnsservices/{dnsservice_role_id}` | Update a DNS service config (v2 |
| DELETE | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/dnsservices/{dnsservice_role_id}` | Delete a DNS service config (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/extensions` | Get all element level extensions (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/extensions` | Create element level extension configuration (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/extensions/query` | Query element level extensions that match query params (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/extensions/{extension_id}` | Get an element level extension (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/extensions/{extension_id}` | Update element level extension configuration (v2 |
| DELETE | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/extensions/{extension_id}` | Delete a specific extension associated with an element (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/interfaces/{interface_id}/correlationevents` | Get Interface correlation events |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/interfaces/{interface_id}/multicastigmpmemberships` | Get all Multicast IGMP group membership info (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/interfaces/{interface_id}/multicastigmpmemberships/{membership_id}` | Get Multicast IGMP group membership info (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/interfaces/{interface_id}/multicaststatus` | Get all Multicast status info (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/interfaces/{interface_id}/operations` | Reset action on interface (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/ipfix` | Get all IPFix config (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/ipfix` | Create a IPFix Config (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/ipfix/{ipfix_id}` | Get IPFix config (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/ipfix/{ipfix_id}` | Update a IPFix Config (v2 |
| DELETE | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/ipfix/{ipfix_id}` | Delete IPFix config (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/mstp_instances` | Get all MSTP Instances (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/mstp_instances` | Create a MSTP Instance (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/mstp_instances/{mstp_instance_id}` | Get MSTP Instance (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/mstp_instances/{mstp_instance_id}` | Update a MSTP Instance (v2 |
| DELETE | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/mstp_instances/{mstp_instance_id}` | Delete MSTP instance for an element (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/mstp_instances/{mstp_instance_id}/status` | Get MSTP Instance status for a specific id (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/multicastdynamicrps` | Get all Multicast dynamic RPs (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/multicastdynamicrps/{multicastdynamicrp_id}` | Get Multicast dynamic RP (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/multicastglobalconfigs` | Get all Multicast configs (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/multicastglobalconfigs/{config_id}` | Get Multicast config (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/multicastglobalconfigs/{config_id}` | Updates Multicast config (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/multicastprotocolparameters` | Get all Multicast Protocol Parameters (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/multicastroutes` | Get all Multicast routes (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/multicastrps` | Get all Multicast RP configs (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/multicastrps` | Creates Multicast RP config (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/multicastrps/{config_id}` | Get Multicast RP config (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/multicastrps/{config_id}` | Updates Multicast RP config (v2 |
| DELETE | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/multicastrps/{config_id}` | Deletes Multicast RP config (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/multicastwanstatus` | Get all Multicast WAN status (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/multicastwanstatus/{wan_status_id}` | Get Multicast WAN status (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/ospfconfigs` | Get all OSPF configs (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/ospfconfigs` | Creates OSPF config (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/ospfconfigs/{ospf_config_id}` | Get OSPF config (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/ospfconfigs/{ospf_config_id}` | Updates OSPF config (v2 |
| DELETE | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/ospfconfigs/{ospf_config_id}` | Deletes OSPF config (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/ospfconfigs/{ospf_config_id}/ospfdiscoveredneighbors` | Get all OSPF Discovered Neighbors (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/ospfconfigs/{ospf_config_id}/ospfreachableprefixes` | Get all OSPF Reachable Prefixes (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/ospfglobalconfigs` | Get all OSPF configs from NB (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/ospfglobalconfigs/{ospf_config_id}` | Get OSPF config from NB (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/ospfglobalconfigs/{ospf_config_id}` | Updates OSPF config (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/pa_advertisedprefixes` | Get Prisma Access BGP Peer advertised prefixes (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/pa_reachableprefixes` | Get Prisma Access BGP reachable prefix information (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/port_vlan_members` | Get switch port to VLAN port mapping information for an element (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/routing_aspathaccesslists` | Get all Access List for Element (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/routing_aspathaccesslists` | Create AS-Path Access List (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/routing_aspathaccesslists/query` | Queries db for limit number of access lists that match query params |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/routing_aspathaccesslists/{config_id}` | Get Specific Access List (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/routing_aspathaccesslists/{config_id}` | Updates Access List (v2 |
| DELETE | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/routing_aspathaccesslists/{config_id}` | Delete Access List (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/routing_ipcommunitylists` | Get all Community List for Element (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/routing_ipcommunitylists` | Create IP Community List (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/routing_ipcommunitylists/query` | Queries db for limit number of community lists that match query params |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/routing_ipcommunitylists/{config_id}` | Get Specific Community List (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/routing_ipcommunitylists/{config_id}` | Updates Community List (v2 |
| DELETE | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/routing_ipcommunitylists/{config_id}` | Delete Community List (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/routing_prefixlists` | Get all Prefix List for Element (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/routing_prefixlists` | Create IP Prefix List (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/routing_prefixlists/query` | Queries db for limit number of prefix lists that match query params |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/routing_prefixlists/{config_id}` | Get Specific Prefix List (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/routing_prefixlists/{config_id}` | Updates Prefix List (v2 |
| DELETE | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/routing_prefixlists/{config_id}` | Delete Prefix List (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/securityzones` | Get element security zones (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/securityzones` | Create an association between element and security zone |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/securityzones/{security_zone_id}` | Get element security zone (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/securityzones/{security_zone_id}` | Update an existing element security zone (v2 |
| DELETE | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/securityzones/{security_zone_id}` | Delete an existing security zone (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/snmpagents` | Get SNMP Agent on an element (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/snmpagents` | Create SNMP Agent (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/snmpagents/{snmpagent_id}` | get SNMP Agent (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/snmpagents/{snmpagent_id}` | Update SNMP Agent (v2 |
| DELETE | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/snmpagents/{snmpagent_id}` | delete SNMP Agent (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/snmptraps` | Get All SNMP Trap on an element (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/snmptraps` | Create SNMP Trap (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/snmptraps/{snmptrap_id}` | Get SNMP trap on an element (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/snmptraps/{snmptrap_id}` | Update SNMP Trap (v2 |
| DELETE | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/snmptraps/{snmptrap_id}` | delete SNMP Trap (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/tacacs_plus_servers` | Get TACACS+ Servers (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/tacacs_plus_servers` | Create TACACS+ Servers (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/tacacs_plus_servers/{tacacs_plus_server_id}` | Get TACACS+ Server (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/tacacs_plus_servers/{tacacs_plus_server_id}` | Update TACACS+ Server (v2 |
| DELETE | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/tacacs_plus_servers/{tacacs_plus_server_id}` | Delete TACACS+ Server (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/vlan_port_members` | Get VLAN to switch port mapping information for an element (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elementshells` | Get All Element Shells (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elementshells` | Create an element shell (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elementshells/{element_shell_id}` | Get Element Shell (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elementshells/{element_shell_id}` | Used for associations and element shell updates (v2 |
| DELETE | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elementshells/{element_shell_id}` | Delete an element shell (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elementshells/{shell_id}/copy_element_configurations` | Asynchronization call to Copy Interface Configurations from element to element shell (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/elementshells/{shell_id}/copy_element_configurations/status` | Get Status of Copy Configurations process (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/extensions` | Get all site level extensions (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/extensions` | Create site level extension configuration (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/extensions/query` | Query site level extensions that match query params (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/extensions/{extension_id}` | Get a site level extension (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/extensions/{extension_id}` | Update site level extension configuration (v2 |
| DELETE | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/extensions/{extension_id}` | Delete a specific extension associated with a site (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/flowexport_status` | Get flow logging status for a site (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/hubserviceendpoints` | Get HubServiceEndpoint for a Site of a given tenant by tenant ID and site ID (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/ipfixlocalprefixes` | Get all IPFix site prefix association (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/ipfixlocalprefixes` | Create a IPFix site prefix association (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/ipfixlocalprefixes/{prefix_id}` | Get IPFix site prefix association (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/ipfixlocalprefixes/{prefix_id}` | Update a IPFix site prefix association (v2 |
| DELETE | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/ipfixlocalprefixes/{prefix_id}` | Delete a IPFix site prefix association (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/localprefixset` | GET the site local prefix set (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/microsegments` | Create microsegment (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/microsegments/{microsegment_id}` | Get microsegment by ID (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/microsegments/{microsegment_id}` | Update microsegment (v2 |
| DELETE | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/microsegments/{microsegment_id}` | Delete microsegment (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/multicastsourcesiderps` | Get multicast source side RPs (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/multicastsourcesiderps/query` | Query multicast source side RPs (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/multicastsourcesiderps/{rp_id}` | Get multicast source side RP (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/multicastsourcesiteconfigs` | Get multicast source site configs (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/multicastsourcesiteconfigs` | Create multicast source site config (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/multicastsourcesiteconfigs/{config_id}` | Get multicast source site config (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/multicastsourcesiteconfigs/{config_id}` | Update multicast source site config (v2 |
| DELETE | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/multicastsourcesiteconfigs/{config_id}` | Delete multicast source site config (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/natlocalprefixes` | Get site NAT prefixes (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/natlocalprefixes` | Create an association between site and NAT Prefix |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/natlocalprefixes/{prefix_id}` | Get site NAT prefix (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/natlocalprefixes/{prefix_id}` | Update an existing Site NAT Local prefix Association (v2 |
| DELETE | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/natlocalprefixes/{prefix_id}` | Delete an existing Site NAT prefix (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/networkpolicylocalprefixes` | Get site Network policy prefix associations (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/networkpolicylocalprefixes` | Create an association between site and Network local Prefix |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/networkpolicylocalprefixes/{prefix_id}` | Get site Network policy local prefix association (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/networkpolicylocalprefixes/{prefix_id}` | Update an existing Site Network policy local prefix (v2 |
| DELETE | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/networkpolicylocalprefixes/{prefix_id}` | Delete an existing Site Network Policy local prefix association (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/ngfwsecuritypolicylocalprefixes` | Get all security policy v2 local prefix site association for a site (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/ngfwsecuritypolicylocalprefixes` | Create a security policy V2 local prefix site association (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/ngfwsecuritypolicylocalprefixes/{prefix_id}` | Get an existing security policy v2 local prefix assocation by its ID (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/ngfwsecuritypolicylocalprefixes/{prefix_id}` | Update an existing security policy V2 local prefix site association (v2 |
| DELETE | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/ngfwsecuritypolicylocalprefixes/{prefix_id}` | Delete an existing security policy v2 local prefix site association (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/operations` | Handle operations on site |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/pathprefixdistributionfilterassociation` | GET Path Prefix Distribution Filter Association (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/pathprefixdistributionfilterassociation` | Create Path Prefix Distribution Filter Association  List (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/pathprefixdistributionfilterassociation/{pathprefixdistributionfilterassociation_id}` | Get Path Prefix Distribution Filter Association (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/pathprefixdistributionfilterassociation/{pathprefixdistributionfilterassociation_id}` | Update Path Prefix Distribution Filter Association (v2 |
| DELETE | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/pathprefixdistributionfilterassociation/{pathprefixdistributionfilterassociation_id}` | Delete Path Prefix Distribution Filter Association (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/pathprefixdistributionfilters` | GET Path Prefix Distribution Filter List (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/pathprefixdistributionfilters` | Create Path Prefix Distribution Filters List (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/pathprefixdistributionfilters/{pathprefixdistributionfilter_id}` | Get Path Prefix Distribution filters List (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/pathprefixdistributionfilters/{pathprefixdistributionfilter_id}` | Update Path Prefix Distribution Filters List (v2 |
| DELETE | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/pathprefixdistributionfilters/{pathprefixdistributionfilter_id}` | Delete Path Prefix Distribution Filters List (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/peersites/{peer_site_id}/pathprefixes` | Get Path Prefixes (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/prefixdistributionspokelists` | GET Prefix Distribution Spoke List (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/prefixdistributionspokelists` | Create Prefix Distribution Spoke List (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/prefixdistributionspokelists/{prefixdistributionspokelist_id}` | Get Prefix Distribution Spoke List (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/prefixdistributionspokelists/{prefixdistributionspokelist_id}` | Update Prefix Distribution Spoke List (v2 |
| DELETE | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/prefixdistributionspokelists/{prefixdistributionspokelist_id}` | Delete Prefix Distribution Spoke List (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/prefixfilters` | Get site security filters (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/prefixfilters` | Create an association between site and security prefix filter |
| POST | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/prefixfilters/query` | Query security prefix filter for NB API |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/prefixfilters/{filter_id}` | Get site security prefix filter (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/prefixfilters/{filter_id}` | Update an existing security prefix filter (v2 |
| DELETE | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/prefixfilters/{filter_id}` | Delete an existing security prefix filter (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/prioritypolicylocalprefixes` | Get site Priority policy prefix associations (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/prioritypolicylocalprefixes` | Create an association between site and Priority local Prefix |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/prioritypolicylocalprefixes/{prefix_id}` | Get site Priority policy local prefix association (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/prioritypolicylocalprefixes/{prefix_id}` | Update an existing Site Priority policy local prefix (v2 |
| DELETE | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/prioritypolicylocalprefixes/{prefix_id}` | Delete an existing Site Priority Policy local prefix association (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/prismaaccess_configs` | Get all Prisma Access Configs for a site (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/prismaaccess_configs` | Create a Prisma Access Config with remote networks and security processing node (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/prismaaccess_configs/{config_id}` | Get A Prisma Access Configs for a site (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/prismaaccess_configs/{config_id}` | Update a Prisma Access Config with remote networks and security processing node (v2 |
| DELETE | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/prismaaccess_configs/{config_id}` | Delete a Prisma Access Config with remote networks and security processing node (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/prismasase_connections/{prismasase_connection_id}/status` | Get a specific SASE connection status (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/serviceconnections` | Get ServiceConnections for a given tenant and hub site (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/siteciphers` | Get site ciphers (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/siteciphers` | Update site cipher (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/sitesecurityzones` | Get site security zones (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/sitesecurityzones` | Create an association between site and security zone |
| POST | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/sitesecurityzones/query` | Query security zone for NB API |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/sitesecurityzones/{zone_id}` | Get site security zone (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/sitesecurityzones/{zone_id}` | Update an existing security zone (v2 |
| DELETE | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/sitesecurityzones/{zone_id}` | Delete an existing security zone (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/snapshots` | Generate a snapshot of a particular site (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/snapshots/{snapshot_id}` | Retrieve yaml configuration by ID (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/snapshots/{snapshot_id}/status` | Status of the job (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/spokeclusters` | Get all spokeclusters (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/spokeclusters` | Create Spoke Cluster (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/spokeclusters/query` | Query Spoke Clusters |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/spokeclusters/{spoke_cluster_id}` | Get spoke cluster details (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/spokeclusters/{spoke_cluster_id}` | Update Spoke Cluster (v2 |
| DELETE | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/spokeclusters/{spoke_cluster_id}` | Delete spoke cluster |
| POST | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/spokeclusters/{spoke_cluster_id}/operations` | Handle operations on spokecluster |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/spokeclusters/{spoke_cluster_id}/status` | Get Spoke Cluster Status |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/status` | Get site status (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/waninterfaces/{wan_interface_id}/correlationevents` | Get WAN Interface correlation events |
| GET | `/v2.0/api/tenants/{tenant_id}/sites/{site_id}/wanpaths` | GET anynet link (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/sitesecurityzones/query` | Query security zone |
| POST | `/v2.0/api/tenants/{tenant_id}/sitesnapshots` | Create or retry a site deployment (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/sitesnapshots/query` | Query import jobs with filters (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/sitesnapshots/{sitesnapshot_id}` | Retrieve deployment status by ID (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/skus` | Get all licenses skus for a tenant (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/skus/{sku_id}` | Get all licenses skus for a tenant (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/snmpdiscoverystartnodes/query` | Query Start Network Node based on parameters (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/softwarehistory/query` | Queries db for all software download done by a tenant (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/spnnpnsitemigration/remotenetworks` | Get all easy onboarding created remote networks for a tenant (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/spnnpnsitemigration/remotenetworks/query` | Get all easy onboarding created remote networks for a tenant (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/spokeclusters/query` | Query Spoke Clusters |
| POST | `/v2.0/api/tenants/{tenant_id}/spokeclusters/status/query` | Query Spoke Clusters Status (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/spywareprofiles` | Get all Spyware Security Profiles by tenant ID (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/spywareprofiles/{profile_id}` | Get an existing Spyware Security Profile by tenant ID and its ID (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/syslogserverprofiles` | Get Syslog Server Profiles (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/syslogserverprofiles` | Create Syslog Server Profile (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/syslogserverprofiles/{profile_id}` | Get Syslog Server Profile (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/syslogserverprofiles/{profile_id}` | Update Syslog Server Profile (v2 |
| DELETE | `/v2.0/api/tenants/{tenant_id}/syslogserverprofiles/{profile_id}` | Delete Syslog Server Profile (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/tacacs_plus_profiles` | Get TACACS+ Profiles (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/tacacs_plus_profiles` | Create TACACS+ Profile (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/tacacs_plus_profiles/{profile_id}` | Get TACACS+ Profile (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/tacacs_plus_profiles/{profile_id}` | Update TACACS+ Profile (v2 |
| DELETE | `/v2.0/api/tenants/{tenant_id}/tacacs_plus_profiles/{profile_id}` | Delete TACACS+ Profile (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/templates/ntp` | Get all existing NTP Template of tenant |
| POST | `/v2.0/api/tenants/{tenant_id}/templates/ntp` | Create a new NTP Template (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/templates/ntp/{ntp_id}` | Get an existing NTP Template (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/templates/ntp/{ntp_id}` | Update an existing NTP Template (v2 |
| DELETE | `/v2.0/api/tenants/{tenant_id}/templates/ntp/{ntp_id}` | Delete an existing NTP Template (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/tenantpassageconfigs` | Get tenant passage configuration from NB (v2 |
| DELETE | `/v2.0/api/tenants/{tenant_id}/tenantpassageconfigs/{passage_config_id}` | Deletes tenant passage configuration from NB (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/threatmetadata/query` | Query Threat Metadata |
| GET | `/v2.0/api/tenants/{tenant_id}/toolkitsessions` | Get All Active/closed Sessions details (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/toolkitsessions/query` | Query db for sessions that match query parameters (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/topology/links/query` | Query topology links (paginated) (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/topology/nodes/query` | Query topology nodes (paginated) (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/upgrade_status/query` | Query Machine Upgrade Status (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/urlcategories/query` | Query URL Categories |
| GET | `/v2.0/api/tenants/{tenant_id}/urlcustomcategories` | Get all custom URL categories for a tenant (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/urlcustomcategories/{url_id}` | Get a custom URL category for a tenant (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/urlfilteringconfigs` | Get the URL filtering config for a tenant (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/urlfilteringprofiles` | Get all URL Filtering Profiles by tenant ID (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/urlfilteringprofiles/{profile_id}` | Get an existing URL Filtering Profile by tenant ID and its ID (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/useridagents` | Get All User ID Agents (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/useridagents` | Create User ID Agent (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/useridagents/query` | Query User ID Agents |
| GET | `/v2.0/api/tenants/{tenant_id}/useridagents/{useridagent_id}` | Get User ID Agent (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/useridagents/{useridagent_id}` | Update User ID Agent (v2 |
| DELETE | `/v2.0/api/tenants/{tenant_id}/useridagents/{useridagent_id}` | Delete User ID Agent (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/users` | Get Users |
| POST | `/v2.0/api/tenants/{tenant_id}/users` | Create an user identity |
| GET | `/v2.0/api/tenants/{tenant_id}/users/{user_id}` | Get an user identity |
| PUT | `/v2.0/api/tenants/{tenant_id}/users/{user_id}` | Put an user identity |
| DELETE | `/v2.0/api/tenants/{tenant_id}/users/{user_id}` | Delete an user identity |
| GET | `/v2.0/api/tenants/{tenant_id}/vfflicenses` | Get all Vff Licenses for Tenant (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/vfflicenses/rquery` | Query and get Vff License (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/vfflicenses/tokens/query` | Query Tenant Vff License Tokens (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/vfflicenses/{license_id}` | Get specific Vff Licenses for Tenant (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/vfflicenses/{license_id}/operations` | Vff operation (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/vfflicenses/{license_id}/status` | Get status for Vff License (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/vfflicenses/{license_id}/tokens` | Get all Tenant Vff License Tokens (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/vfflicenses/{license_id}/tokens` | Create Tenant Vff License Token (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/vfflicenses/{license_id}/tokens/{token_id}` | Get specific Tenant Vff License Token (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/vfflicenses/{license_id}/tokens/{token_id}` | Update Tenant Vff License Token (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/vfflicensesstatus/rquery` | Query and get Vff License State (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/vpnlinks/query` | Query db for VPNLinks that match query parameters (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/vpnlinks/{vpn_link_id}/operations` | Perform an operation on a VPN link (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/vpnlinks/{vpn_link_id}/state` | Get the VPNLink admin state (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/vpnlinks/{vpn_link_id}/state` | Change the VPNLink admin state (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/vrfcontextprofiles` | Get All VRF Context Profiles (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/vrfcontextprofiles` | Create a new VRF context profile (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/vrfcontextprofiles/query` | Query VRF Context Profiles (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/vrfcontextprofiles/{vrf_context_profile_id}` | Get VRF Context Profile (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/vrfcontextprofiles/{vrf_context_profile_id}` | Update VRF Context Profile (v2 |
| DELETE | `/v2.0/api/tenants/{tenant_id}/vrfcontextprofiles/{vrf_context_profile_id}` | Delete VRF Context Profile (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/vrfcontexts` | Get VRF segments (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/vrfcontexts` | Create a new VRF context (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/vrfcontexts/query` | Query VRF Contexts (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/vrfcontexts/{vrf_context_id}` | Get VRF segment (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/vrfcontexts/{vrf_context_id}` | Update VRF Context (v2 |
| DELETE | `/v2.0/api/tenants/{tenant_id}/vrfcontexts/{vrf_context_id}` | Delete VRF segment (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/vulnerabilityprofiles` | Get all Vulnerability Security Profiles by tenant ID (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/vulnerabilityprofiles/{profile_id}` | Get an existing Vulnerability Security Profile by tenant ID and its ID (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/waninterfaces/correlationevents/query` | Query WAN Interface correlation events |
| GET | `/v2.0/api/tenants/{tenant_id}/wannetworks` | Get all tenant WAN networks (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/wannetworks` | Create a new WAN (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/wannetworks/query` | Query db for WAN networks that match query parameters (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/wannetworks/{wan_network_id}` | Get an existing WAN (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/wannetworks/{wan_network_id}` | Update an existing WAN (v2 |
| DELETE | `/v2.0/api/tenants/{tenant_id}/wannetworks/{wan_network_id}` | Delete an existing WAN (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/wanoverlays` | Get app/wan contexts (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/wanoverlays` | Create a new app/wan context (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/wanoverlays/{wan_overlay_id}` | Get app/wan context (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/wanoverlays/{wan_overlay_id}` | Update app/wan context (v2 |
| DELETE | `/v2.0/api/tenants/{tenant_id}/wanoverlays/{wan_overlay_id}` | Delete app/wan context (v2 |
| GET | `/v2.0/api/tenants/{tenant_id}/ws/extensions` | Get all extensions from NB (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/ws/extensions` | Create extension configuration (v2 |
| POST | `/v2.0/api/tenants/{tenant_id}/ws/extensions/query` | Queries db for limit number of tenant extensions that match the query params |
| GET | `/v2.0/api/tenants/{tenant_id}/ws/extensions/{extension_id}` | Get extension from NB (v2 |
| PUT | `/v2.0/api/tenants/{tenant_id}/ws/extensions/{extension_id}` | Update extensions configuration (v2 |
| DELETE | `/v2.0/api/tenants/{tenant_id}/ws/extensions/{extension_id}` | Delete extension (v2 |
| GET | `/v2.1/api/profile` | Get current user profile (v2 |
| POST | `/v2.1/api/tenants/{tenant_id}/activeuserips/query` | Query active user mappings of tenant (v2 |
| POST | `/v2.1/api/tenants/{tenant_id}/anynetlinks/correlationevents/query` | Query AnynetLink correlation events |
| GET | `/v2.1/api/tenants/{tenant_id}/anynetlinks/{anynetlink_id}/correlationevents` | Get AnynetLink correlation events |
| GET | `/v2.1/api/tenants/{tenant_id}/appdefs_version` | Get application version for a tenant (v2 |
| GET | `/v2.1/api/tenants/{tenant_id}/appdefs_version/{vid}` | Get system application definitions (v2 |
| PUT | `/v2.1/api/tenants/{tenant_id}/appdefs_version/{vid}` | Change standard apps version (v2 |
| GET | `/v2.1/api/tenants/{tenant_id}/auditlog` | Get audit logs for given tenant (v2 |
| POST | `/v2.1/api/tenants/{tenant_id}/auditlog/query` | Get audit logs for given tenant as per specified query filters (v2 |
| GET | `/v2.1/api/tenants/{tenant_id}/auditlog/{auditlog_id}` | Get audit logs for given tenant and audit log id (v2 |
| POST | `/v2.1/api/tenants/{tenant_id}/bgppeers/status/query` | Queries the BGP Peers Status (v2 |
| GET | `/v2.1/api/tenants/{tenant_id}/cellular_module_images` | Get existing element cellular module images (v2 |
| GET | `/v2.1/api/tenants/{tenant_id}/cellular_module_images/{image_id}` | Get information about a element cellular module image (v2 |
| POST | `/v2.1/api/tenants/{tenant_id}/cellular_modules/status/query` | Queries db for limit number of cellular module status that match query params |
| GET | `/v2.1/api/tenants/{tenant_id}/clients` | Get esp tenant clients details for tenant id (v2 |
| GET | `/v2.1/api/tenants/{tenant_id}/clients/{client_id}/roles` | Get a list of client custom roles (v2 |
| GET | `/v2.1/api/tenants/{tenant_id}/clients/{client_id}/roles/{role_id}` | Get a client custom role (v2 |
| GET | `/v2.1/api/tenants/{tenant_id}/directoryservices` | Get directory service details of tenant (v2 |
| POST | `/v2.1/api/tenants/{tenant_id}/directoryservices` | Create Directory Service (v2 |
| PUT | `/v2.1/api/tenants/{tenant_id}/directoryservices/{directory_service_id}` | Update Directory Service (v2 |
| DELETE | `/v2.1/api/tenants/{tenant_id}/directoryservices/{directory_service_id}` | Delete Directory Service (v2 |
| GET | `/v2.1/api/tenants/{tenant_id}/directoryusers` | Get users of tenant (v2 |
| POST | `/v2.1/api/tenants/{tenant_id}/directoryusers/query` | Query users |
| GET | `/v2.1/api/tenants/{tenant_id}/directoryusers/{user_id}` | Get a specific user or of tenant (v2 |
| GET | `/v2.1/api/tenants/{tenant_id}/dnsserviceprofiles` | Read all DNS service profiles (v2 |
| POST | `/v2.1/api/tenants/{tenant_id}/dnsserviceprofiles` | Create a new DNS service profile (v2 |
| POST | `/v2.1/api/tenants/{tenant_id}/dnsserviceprofiles/query` | Query DNS service profile based on parameters (v2 |
| GET | `/v2.1/api/tenants/{tenant_id}/dnsserviceprofiles/{dnsservice_role_id}` | Get a DNS service profile (v2 |
| PUT | `/v2.1/api/tenants/{tenant_id}/dnsserviceprofiles/{dnsservice_role_id}` | Update a DNS service profile (v2 |
| DELETE | `/v2.1/api/tenants/{tenant_id}/dnsserviceprofiles/{dnsservice_role_id}` | Delete a DNS service profile (v2 |
| POST | `/v2.1/api/tenants/{tenant_id}/elements/correlationevents/query` | Query element correlation events |
| GET | `/v2.1/api/tenants/{tenant_id}/elements/{element_id}/cellular_modules/{cellular_module_id}/status` | Get cellular module status (v2 |
| GET | `/v2.1/api/tenants/{tenant_id}/elements/{element_id}/elementaccessconfigs` | Get all element ElementAccess Config (v2 |
| POST | `/v2.1/api/tenants/{tenant_id}/elements/{element_id}/elementaccessconfigs` | Post element access config (v2 |
| GET | `/v2.1/api/tenants/{tenant_id}/elements/{element_id}/elementaccessconfigs/{element_access_id}` | Get specific element's Access Config (v2 |
| PUT | `/v2.1/api/tenants/{tenant_id}/elements/{element_id}/elementaccessconfigs/{element_access_id}` | Update an Access Config on particular element |
| POST | `/v2.1/api/tenants/{tenant_id}/elements/{element_id}/fips_mode_change_operations` | Change Mode of an element from FIPS to Non-FIPS or vice-versa |
| GET | `/v2.1/api/tenants/{tenant_id}/elements/{element_id}/ntp` | Get all element NTP (v2 |
| GET | `/v2.1/api/tenants/{tenant_id}/elements/{element_id}/ntp/{ntp_id}` | Get specific element NTP (v2 |
| PUT | `/v2.1/api/tenants/{tenant_id}/elements/{element_id}/ntp/{ntp_id}` | Update an existing element NTP |
| GET | `/v2.1/api/tenants/{tenant_id}/elements/{element_id}/software/status` | Get all software upgrade status (up to 5) started by the tenant user (v2 |
| POST | `/v2.1/api/tenants/{tenant_id}/elementsecurityzones/query` | Query element security zones |
| POST | `/v2.1/api/tenants/{tenant_id}/elementshells/query` | Queries db for limit number of element shells that match query params |
| GET | `/v2.1/api/tenants/{tenant_id}/elementusers` | Get all element User (v2 |
| POST | `/v2.1/api/tenants/{tenant_id}/elementusers` | Create Element User (v2 |
| GET | `/v2.1/api/tenants/{tenant_id}/elementusers/{user_id}` | Get specific element User (v2 |
| PUT | `/v2.1/api/tenants/{tenant_id}/elementusers/{user_id}` | Update an existing element user |
| DELETE | `/v2.1/api/tenants/{tenant_id}/elementusers/{user_id}` | Delete element user (v2 |
| GET | `/v2.1/api/tenants/{tenant_id}/elementusers/{user_id}/access` | Get all accesses for a particular user (v2 |
| POST | `/v2.1/api/tenants/{tenant_id}/elementusers/{user_id}/access` | Grant Specific role to Element user on specific element (v2 |
| GET | `/v2.1/api/tenants/{tenant_id}/elementusers/{user_id}/access/{access_id}` | Get specific element User access (v2 |
| PUT | `/v2.1/api/tenants/{tenant_id}/elementusers/{user_id}/access/{access_id}` | Update an existing element user access |
| DELETE | `/v2.1/api/tenants/{tenant_id}/elementusers/{user_id}/access/{access_id}` | Delete element user Access (v2 |
| GET | `/v2.1/api/tenants/{tenant_id}/elementusers/{user_id}/password` | Get element user password (v2 |
| GET | `/v2.1/api/tenants/{tenant_id}/enterpriseprefixset` | GET the tenant enterprise prefix set (v2 |
| PUT | `/v2.1/api/tenants/{tenant_id}/enterpriseprefixset` | Update the tenant enterprise prefix set (v2 |
| POST | `/v2.1/api/tenants/{tenant_id}/eventcorrelationpolicyrules/query` | Queries db for limit number of event correlation policyrules that match query params |
| GET | `/v2.1/api/tenants/{tenant_id}/eventcorrelationpolicysets/{policy_set_id}/eventcorrelationpolicyrules` | Get all event correlation policyrules (v2 |
| POST | `/v2.1/api/tenants/{tenant_id}/eventcorrelationpolicysets/{policy_set_id}/eventcorrelationpolicyrules` | Create event correlation policyrule configuration (v2 |
| GET | `/v2.1/api/tenants/{tenant_id}/eventcorrelationpolicysets/{policy_set_id}/eventcorrelationpolicyrules/{policy_rule_id}` | Get event correlation policy rule (v2 |
| PUT | `/v2.1/api/tenants/{tenant_id}/eventcorrelationpolicysets/{policy_set_id}/eventcorrelationpolicyrules/{policy_rule_id}` | Update event correlation policyrule configuration (v2 |
| DELETE | `/v2.1/api/tenants/{tenant_id}/eventcorrelationpolicysets/{policy_set_id}/eventcorrelationpolicyrules/{policy_rule_id}` | Delete specific event correlation policy rule (v2 |
| POST | `/v2.1/api/tenants/{tenant_id}/events/summary` | EventsSummaryAPI (v2 |
| POST | `/v2.1/api/tenants/{tenant_id}/interfaces/correlationevents/query` | Query Interface correlation events |
| GET | `/v2.1/api/tenants/{tenant_id}/machines/{machine_id}/machinesystemstatus` | Get Machine system status for a tenant (v2 |
| GET | `/v2.1/api/tenants/{tenant_id}/machines/{machine_id}/recovery_tokens` | Get recovery token for a machine (v2 |
| POST | `/v2.1/api/tenants/{tenant_id}/machines/{machine_id}/recovery_tokens` | Create a Recovery Token for Fips change mode (v2 |
| PUT | `/v2.1/api/tenants/{tenant_id}/machines/{machine_id}/recovery_tokens/{token_id}` | Update Recovery Token for Fips change mode (v2 |
| GET | `/v2.1/api/tenants/{tenant_id}/machines/{machine_id}/state` | Get Machine state (v2 |
| POST | `/v2.1/api/tenants/{tenant_id}/monitor/aggregates/healthscore` | Aggregate HealthScore (v2 |
| GET | `/v2.1/api/tenants/{tenant_id}/monitor/aiops/aggregates` | Get site or path level aggregated statistics (v2 |
| POST | `/v2.1/api/tenants/{tenant_id}/monitor/aiops/aggregates` | Query and get site or path level aggregated statistics (v2 |
| GET | `/v2.1/api/tenants/{tenant_id}/monitor/aiops/object_stats` | Get App object statistics (v2 |
| POST | `/v2.1/api/tenants/{tenant_id}/monitor/aiops/object_stats` | Query and get App object statistics (v2 |
| POST | `/v2.1/api/tenants/{tenant_id}/monitor/cellular_metrics` | Cellular metrics for Version 2 |
| POST | `/v2.1/api/tenants/{tenant_id}/monitor/sys_metrics/topn` | Sysmetrics Top N V2 |
| GET | `/v2.1/api/tenants/{tenant_id}/multicastpeergroups` | Get multicast peer groups (v2 |
| POST | `/v2.1/api/tenants/{tenant_id}/multicastpeergroups` | Create multicast peer group (v2 |
| GET | `/v2.1/api/tenants/{tenant_id}/multicastpeergroups/{peer_group_id}` | Get multicast peer group (v2 |
| PUT | `/v2.1/api/tenants/{tenant_id}/multicastpeergroups/{peer_group_id}` | Update multicast peer group (v2 |
| DELETE | `/v2.1/api/tenants/{tenant_id}/multicastpeergroups/{peer_group_id}` | Delete multicast peer group (v2 |
| GET | `/v2.1/api/tenants/{tenant_id}/networkpolicyglobalprefixes` | Get all Network policy global prefixes |
| POST | `/v2.1/api/tenants/{tenant_id}/networkpolicyglobalprefixes` | Create a new global prefix |
| POST | `/v2.1/api/tenants/{tenant_id}/networkpolicyglobalprefixes/query` | Query Network Global Prefixes |
| GET | `/v2.1/api/tenants/{tenant_id}/networkpolicyglobalprefixes/{prefix_id}` | Get a specific Network Policy global prefix |
| PUT | `/v2.1/api/tenants/{tenant_id}/networkpolicyglobalprefixes/{prefix_id}` | Update a Network global prefix |
| DELETE | `/v2.1/api/tenants/{tenant_id}/networkpolicyglobalprefixes/{prefix_id}` | Delete a Network Policy Global Prefix |
| POST | `/v2.1/api/tenants/{tenant_id}/networkpolicylocalprefixes/query` | Query site network prefix association |
| GET | `/v2.1/api/tenants/{tenant_id}/ngfwsecuritypolicyglobalprefixes` | Get all Security Policy V2 Global Prefixes for a tenant (v2 |
| POST | `/v2.1/api/tenants/{tenant_id}/ngfwsecuritypolicyglobalprefixes` | Create an Security Policy V2 Global Prefix (v2 |
| POST | `/v2.1/api/tenants/{tenant_id}/ngfwsecuritypolicyglobalprefixes/query` | Query Security Policy V2 Global Prefixes of a tenant (v2 |
| GET | `/v2.1/api/tenants/{tenant_id}/ngfwsecuritypolicyglobalprefixes/{prefix_id}` | Get a Security Policy V2 Global Prefix by tenant ID and its ID (v2 |
| PUT | `/v2.1/api/tenants/{tenant_id}/ngfwsecuritypolicyglobalprefixes/{prefix_id}` | Update an existing Security Policy V2 Global Prefix (v2 |
| DELETE | `/v2.1/api/tenants/{tenant_id}/ngfwsecuritypolicyglobalprefixes/{prefix_id}` | Delete a Security Policy V2 Local Prefix by tenant ID and its ID (v2 |
| POST | `/v2.1/api/tenants/{tenant_id}/ngfwsecuritypolicylocalprefixes/query` | Query security policy v2 local prefix site associations of a tenant (v2 |
| GET | `/v2.1/api/tenants/{tenant_id}/operators` | Get a list of tenant operators (v2 |
| POST | `/v2.1/api/tenants/{tenant_id}/operators` | Create a tenant operator (v2 |
| GET | `/v2.1/api/tenants/{tenant_id}/operators/{operator_id}` | Get a tenant operator (v2 |
| PUT | `/v2.1/api/tenants/{tenant_id}/operators/{operator_id}` | Update a tenant operator (v2 |
| PATCH | `/v2.1/api/tenants/{tenant_id}/operators/{operator_id}` | Patch a tenant operator (v2 |
| DELETE | `/v2.1/api/tenants/{tenant_id}/operators/{operator_id}` | Delete a tenant operator (v2 |
| GET | `/v2.1/api/tenants/{tenant_id}/operators/{operator_id}/authtokens` | Get a list of auth tokens (v2 |
| POST | `/v2.1/api/tenants/{tenant_id}/operators/{operator_id}/authtokens` | Create an auth token (v2 |
| GET | `/v2.1/api/tenants/{tenant_id}/operators/{operator_id}/authtokens/{authtoken_id}` | Get an auth token (v2 |
| DELETE | `/v2.1/api/tenants/{tenant_id}/operators/{operator_id}/authtokens/{authtoken_id}` | Delete an auth token (v2 |
| GET | `/v2.1/api/tenants/{tenant_id}/operators/{operator_id}/clients/{client_id}/permissions` | Get esp operator permissions assigned under a client (v2 |
| PUT | `/v2.1/api/tenants/{tenant_id}/operators/{operator_id}/clients/{client_id}/permissions` | Create or update esp operator permissions assigned under a client (v2 |
| DELETE | `/v2.1/api/tenants/{tenant_id}/operators/{operator_id}/clients/{client_id}/permissions` | Delete esp operator permissions assigned under a client (v2 |
| POST | `/v2.1/api/tenants/{tenant_id}/ospfconfigs/query` | Query OSPF config (v2 |
| GET | `/v2.1/api/tenants/{tenant_id}/pathgroups` | get all Path Groups for a tenant |
| POST | `/v2.1/api/tenants/{tenant_id}/pathgroups` | Create a Path Group for a tenant |
| POST | `/v2.1/api/tenants/{tenant_id}/pathgroups/query` | Queries db for limit number of network contexts that match query params |
| GET | `/v2.1/api/tenants/{tenant_id}/pathgroups/{path_group_id}` | get A Path Group of a tenant |
| PUT | `/v2.1/api/tenants/{tenant_id}/pathgroups/{path_group_id}` | Update A Path Group of a tenant |
| DELETE | `/v2.1/api/tenants/{tenant_id}/pathgroups/{path_group_id}` | Delete A Path Group of a tenant |
| GET | `/v2.1/api/tenants/{tenant_id}/perfmgmtthresholdprofiles` | Get ThreholdProfileList (v2 |
| POST | `/v2.1/api/tenants/{tenant_id}/perfmgmtthresholdprofiles` | Create a new Threshold Profile (v2 |
| POST | `/v2.1/api/tenants/{tenant_id}/perfmgmtthresholdprofiles/query` | Queries db for limit number of tenant level threshold profiles that match query params |
| GET | `/v2.1/api/tenants/{tenant_id}/perfmgmtthresholdprofiles/{profile_id}` | Get a ThresholdProfile (v2 |
| PUT | `/v2.1/api/tenants/{tenant_id}/perfmgmtthresholdprofiles/{profile_id}` | Update a Threshold Profile (v2 |
| DELETE | `/v2.1/api/tenants/{tenant_id}/perfmgmtthresholdprofiles/{profile_id}` | Delete a Threshold Profile (v2 |
| GET | `/v2.1/api/tenants/{tenant_id}/prioritypolicyglobalprefixes` | Get all Priority policy prefixes |
| POST | `/v2.1/api/tenants/{tenant_id}/prioritypolicyglobalprefixes` | Create a new global prefix |
| POST | `/v2.1/api/tenants/{tenant_id}/prioritypolicyglobalprefixes/query` | Query Priority Global Prefixes |
| GET | `/v2.1/api/tenants/{tenant_id}/prioritypolicyglobalprefixes/{priority_policy_id}` | Get a specific Netwok Policy global prefix |
| PUT | `/v2.1/api/tenants/{tenant_id}/prioritypolicyglobalprefixes/{priority_policy_id}` | Update a  Priority global prefix |
| DELETE | `/v2.1/api/tenants/{tenant_id}/prioritypolicyglobalprefixes/{priority_policy_id}` | Delete a Priority Policy Global Prefix |
| POST | `/v2.1/api/tenants/{tenant_id}/prioritypolicylocalprefixes/query` | Query site priority prefix association |
| POST | `/v2.1/api/tenants/{tenant_id}/prioritypolicyrules/query` | Query Priority policy rules |
| GET | `/v2.1/api/tenants/{tenant_id}/prioritypolicysets/{policy_set_id}/prioritypolicyrules` | Get priority policy rules of tenant (v2 |
| POST | `/v2.1/api/tenants/{tenant_id}/prioritypolicysets/{policy_set_id}/prioritypolicyrules` | Create a new PriorityPolicyRule (v2 |
| GET | `/v2.1/api/tenants/{tenant_id}/prioritypolicysets/{policy_set_id}/prioritypolicyrules/{policy_rule_id}` | Get a specific priority policy rule of tenant (v2 |
| PUT | `/v2.1/api/tenants/{tenant_id}/prioritypolicysets/{policy_set_id}/prioritypolicyrules/{policy_rule_id}` | Update priority policy rule of tenant |
| DELETE | `/v2.1/api/tenants/{tenant_id}/prioritypolicysets/{policy_set_id}/prioritypolicyrules/{policy_rule_id}` | Delete priority policy rule of tenant |
| GET | `/v2.1/api/tenants/{tenant_id}/probeconfigs` | Get ProbeConfigList (v2 |
| POST | `/v2.1/api/tenants/{tenant_id}/probeconfigs` | Create a new Probe Config (v2 |
| POST | `/v2.1/api/tenants/{tenant_id}/probeconfigs/query` | Queries db for limit number of tenant level probe profiles that match query params |
| GET | `/v2.1/api/tenants/{tenant_id}/probeconfigs/{config_id}` | Get a ProbeConfig (v2 |
| PUT | `/v2.1/api/tenants/{tenant_id}/probeconfigs/{config_id}` | Update a ProbeConfig (v2 |
| DELETE | `/v2.1/api/tenants/{tenant_id}/probeconfigs/{config_id}` | Delete a Probe Config (v2 |
| GET | `/v2.1/api/tenants/{tenant_id}/roles` | Get a list of custom roles (v2 |
| POST | `/v2.1/api/tenants/{tenant_id}/roles` | Add a custom role (v2 |
| GET | `/v2.1/api/tenants/{tenant_id}/roles/{role_id}` | Get a custom role (v2 |
| PUT | `/v2.1/api/tenants/{tenant_id}/roles/{role_id}` | Update a custom role (v2 |
| DELETE | `/v2.1/api/tenants/{tenant_id}/roles/{role_id}` | Delete a custom role (v2 |
| GET | `/v2.1/api/tenants/{tenant_id}/sdwanapps` | GET existing tenant SD-WAN applications with release information |
| GET | `/v2.1/api/tenants/{tenant_id}/sdwanapps/{app_id}` | GET existing tenant SD-WAN application with release information |
| GET | `/v2.1/api/tenants/{tenant_id}/securityzones` | Get security zones (v2 |
| POST | `/v2.1/api/tenants/{tenant_id}/securityzones` | Create a new security zone (v2 |
| POST | `/v2.1/api/tenants/{tenant_id}/securityzones/query` | Queries db for limit number of security zones that match query params |
| GET | `/v2.1/api/tenants/{tenant_id}/securityzones/{zone_id}` | Get security zone (v2 |
| PUT | `/v2.1/api/tenants/{tenant_id}/securityzones/{zone_id}` | Update an existing security zone (v2 |
| DELETE | `/v2.1/api/tenants/{tenant_id}/securityzones/{zone_id}` | Delete an existing security zone (v2 |
| GET | `/v2.1/api/tenants/{tenant_id}/servicebindingmaps` | Get getServiceBindingMapList (v2 |
| POST | `/v2.1/api/tenants/{tenant_id}/servicebindingmaps` | Create a new Service Binding Map (v2 |
| POST | `/v2.1/api/tenants/{tenant_id}/servicebindingmaps/query` | Queries db for limit number of service bindings that match query params |
| GET | `/v2.1/api/tenants/{tenant_id}/servicebindingmaps/{map_id}` | Get a ServiceBindingMap (v2 |
| PUT | `/v2.1/api/tenants/{tenant_id}/servicebindingmaps/{map_id}` | Update a ServiceBindingMap (v2 |
| DELETE | `/v2.1/api/tenants/{tenant_id}/servicebindingmaps/{map_id}` | Delete a Service Binding Map (v2 |
| GET | `/v2.1/api/tenants/{tenant_id}/servicelabels` | Get getServiceLabelList (v2 |
| POST | `/v2.1/api/tenants/{tenant_id}/servicelabels` | Create a new Service Label (v2 |
| POST | `/v2.1/api/tenants/{tenant_id}/servicelabels/query` | Queries db for limit number of service labels that match query params |
| GET | `/v2.1/api/tenants/{tenant_id}/servicelabels/{service_label_id}` | Get a GetServiceLabel (v2 |
| PUT | `/v2.1/api/tenants/{tenant_id}/servicelabels/{service_label_id}` | Update a ServiceLabel (v2 |
| DELETE | `/v2.1/api/tenants/{tenant_id}/servicelabels/{service_label_id}` | Delete a Service Label (v2 |
| POST | `/v2.1/api/tenants/{tenant_id}/sites/bulkoperations` | Bulk site update API (v2 |
| POST | `/v2.1/api/tenants/{tenant_id}/sites/correlationevents/query` | Query site correlation events |
| GET | `/v2.1/api/tenants/{tenant_id}/sites/{site_id}/correlationevents` | Get site correlation events |
| GET | `/v2.1/api/tenants/{tenant_id}/sites/{site_id}/deviceidconfigs` | Get device id site configs (v2 |
| GET | `/v2.1/api/tenants/{tenant_id}/sites/{site_id}/deviceidconfigs/{config_id}` | Get device id site config (v2 |
| PUT | `/v2.1/api/tenants/{tenant_id}/sites/{site_id}/deviceidconfigs/{config_id}` | Update device Id site config (v2 |
| GET | `/v2.1/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/bgppeers/{bgp_peer_config_id}/advertisedprefixes` | Get BGP Peer advertised prefixes (v2 |
| GET | `/v2.1/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/bgppeers/{bgp_peer_config_id}/reachableprefixes` | Get BGP reachable prefix information (v2 |
| GET | `/v2.1/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/bgppeers/{config_id}/discoveredprefixes` | Get BGP discovered prefix information (v2 |
| GET | `/v2.1/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/correlationevents` | Get element correlation events |
| GET | `/v2.1/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/interfaces/{interface_id}/correlationevents` | Get Interface correlation events |
| GET | `/v2.1/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/multicastglobalconfigs` | Get all Multicast configs (v2 |
| GET | `/v2.1/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/multicastglobalconfigs/{config_id}` | Get Multicast config (v2 |
| PUT | `/v2.1/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/multicastglobalconfigs/{config_id}` | Update Multicast config (v2 |
| GET | `/v2.1/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/ospfconfigs` | Get all OSPF configs (v2 |
| POST | `/v2.1/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/ospfconfigs` | Creates OSPF config (v2 |
| GET | `/v2.1/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/ospfconfigs/{ospf_config_id}` | Get OSPF config (v2 |
| PUT | `/v2.1/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/ospfconfigs/{ospf_config_id}` | Updates OSPF config (v2 |
| DELETE | `/v2.1/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/ospfconfigs/{ospf_config_id}` | Deletes OSPF config (v2 |
| GET | `/v2.1/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/routing_aspathaccesslists` | Get all Access List for Element (v2 |
| POST | `/v2.1/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/routing_aspathaccesslists` | Create AS-Path Access List (v2 |
| POST | `/v2.1/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/routing_aspathaccesslists/query` | Queries db for limit number of access lists that match query params |
| GET | `/v2.1/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/routing_aspathaccesslists/{config_id}` | Get Specific Access List (v2 |
| PUT | `/v2.1/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/routing_aspathaccesslists/{config_id}` | Updates Access List (v2 |
| DELETE | `/v2.1/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/routing_aspathaccesslists/{config_id}` | Delete Access List (v2 |
| GET | `/v2.1/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/routing_prefixlists` | Get all Prefix List for Element (v2 |
| POST | `/v2.1/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/routing_prefixlists` | Create IP Prefix List (v2 |
| POST | `/v2.1/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/routing_prefixlists/query` | Queries db for limit number of prefix lists that match query params |
| GET | `/v2.1/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/routing_prefixlists/{routing_prefixlist_id}` | Get Specific Prefix List (v2 |
| PUT | `/v2.1/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/routing_prefixlists/{routing_prefixlist_id}` | Updates Prefix List (v2 |
| DELETE | `/v2.1/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/routing_prefixlists/{routing_prefixlist_id}` | Delete Prefix List (v2 |
| GET | `/v2.1/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/securityzones` | Get element security zones (v2 |
| POST | `/v2.1/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/securityzones` | Create an association between element and security zone |
| GET | `/v2.1/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/securityzones/{security_zone_id}` | Get element security zone (v2 |
| PUT | `/v2.1/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/securityzones/{security_zone_id}` | Update an existing element security zone (v2 |
| DELETE | `/v2.1/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/securityzones/{security_zone_id}` | Delete an existing security zone (v2 |
| GET | `/v2.1/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/snmpagents` | Get SNMP Agent on an element (v2 |
| POST | `/v2.1/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/snmpagents` | Create SNMP Agent (v2 |
| GET | `/v2.1/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/snmpagents/{snmpagent_id}` | get SNMP Agent (v2 |
| PUT | `/v2.1/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/snmpagents/{snmpagent_id}` | Update SNMP Agent (v2 |
| DELETE | `/v2.1/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/snmpagents/{snmpagent_id}` | delete SNMP Agent (v2 |
| GET | `/v2.1/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/staticroutes/{static_route_id}/status` | Get static route status (v2 |
| GET | `/v2.1/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/waninterfaces/{wan_interface_id}/state` | Get Element WAN interface status (v2 |
| GET | `/v2.1/api/tenants/{tenant_id}/sites/{site_id}/elementshells` | Get All Element Shells (v2 |
| POST | `/v2.1/api/tenants/{tenant_id}/sites/{site_id}/elementshells` | Create an element shell (v2 |
| GET | `/v2.1/api/tenants/{tenant_id}/sites/{site_id}/elementshells/{element_shell_id}` | Get Element Shell (v2 |
| PUT | `/v2.1/api/tenants/{tenant_id}/sites/{site_id}/elementshells/{element_shell_id}` | Used for associations and element shell updates (v2 |
| DELETE | `/v2.1/api/tenants/{tenant_id}/sites/{site_id}/elementshells/{element_shell_id}` | Delete an element shell (v2 |
| GET | `/v2.1/api/tenants/{tenant_id}/sites/{site_id}/networkpolicylocalprefixes` | Get site Network policy prefix associations (v2 |
| POST | `/v2.1/api/tenants/{tenant_id}/sites/{site_id}/networkpolicylocalprefixes` | Create an association between site and Network local Prefix |
| GET | `/v2.1/api/tenants/{tenant_id}/sites/{site_id}/networkpolicylocalprefixes/{prefix_id}` | Get site Network policy local prefix association (v2 |
| PUT | `/v2.1/api/tenants/{tenant_id}/sites/{site_id}/networkpolicylocalprefixes/{prefix_id}` | Update an existing Site Network policy local prefix (v2 |
| DELETE | `/v2.1/api/tenants/{tenant_id}/sites/{site_id}/networkpolicylocalprefixes/{prefix_id}` | Delete an existing Site Network Policy local prefix association (v2 |
| GET | `/v2.1/api/tenants/{tenant_id}/sites/{site_id}/ngfwsecuritypolicylocalprefixes` | Get all security policy v2 local prefix site association for a site (v2 |
| POST | `/v2.1/api/tenants/{tenant_id}/sites/{site_id}/ngfwsecuritypolicylocalprefixes` | Create a security policy V2 local prefix site association (v2 |
| GET | `/v2.1/api/tenants/{tenant_id}/sites/{site_id}/ngfwsecuritypolicylocalprefixes/{prefix_id}` | Get an existing security policy v2 local prefix assocation by its ID (v2 |
| PUT | `/v2.1/api/tenants/{tenant_id}/sites/{site_id}/ngfwsecuritypolicylocalprefixes/{prefix_id}` | Update an existing security policy V2 local prefix site association (v2 |
| DELETE | `/v2.1/api/tenants/{tenant_id}/sites/{site_id}/ngfwsecuritypolicylocalprefixes/{prefix_id}` | Delete an existing security policy v2 local prefix site association (v2 |
| GET | `/v2.1/api/tenants/{tenant_id}/sites/{site_id}/prioritypolicylocalprefixes` | Get site Priority policy prefix associations (v2 |
| POST | `/v2.1/api/tenants/{tenant_id}/sites/{site_id}/prioritypolicylocalprefixes` | Create an association between site and Priority local Prefix |
| GET | `/v2.1/api/tenants/{tenant_id}/sites/{site_id}/prioritypolicylocalprefixes/{prefix_id}` | Get site Priority policy local prefix association (v2 |
| PUT | `/v2.1/api/tenants/{tenant_id}/sites/{site_id}/prioritypolicylocalprefixes/{prefix_id}` | Update an existing Site Priority policy local prefix (v2 |
| DELETE | `/v2.1/api/tenants/{tenant_id}/sites/{site_id}/prioritypolicylocalprefixes/{prefix_id}` | Delete an existing Site Priority Policy local prefix association (v2 |
| GET | `/v2.1/api/tenants/{tenant_id}/sites/{site_id}/siteciphers` | Get site ciphers (v2 |
| PUT | `/v2.1/api/tenants/{tenant_id}/sites/{site_id}/siteciphers` | Update site cipher (v2 |
| GET | `/v2.1/api/tenants/{tenant_id}/sites/{site_id}/sitesecurityzones` | Get site security zones (v2 |
| POST | `/v2.1/api/tenants/{tenant_id}/sites/{site_id}/sitesecurityzones` | Create site security zone (v2 |
| POST | `/v2.1/api/tenants/{tenant_id}/sites/{site_id}/sitesecurityzones/query` | Query site security zones (v2 |
| GET | `/v2.1/api/tenants/{tenant_id}/sites/{site_id}/sitesecurityzones/{zone_id}` | Get site security zone (v2 |
| PUT | `/v2.1/api/tenants/{tenant_id}/sites/{site_id}/sitesecurityzones/{zone_id}` | Update site security zone (v2 |
| DELETE | `/v2.1/api/tenants/{tenant_id}/sites/{site_id}/sitesecurityzones/{zone_id}` | Delete site security zone (v2 |
| GET | `/v2.1/api/tenants/{tenant_id}/sites/{site_id}/waninterfaces/{wan_interface_id}/correlationevents` | Get WAN Interface correlation events |
| GET | `/v2.1/api/tenants/{tenant_id}/sites/{site_id}/waninterfaces/{wan_interface_id}/status` | Get a specific Site WAN interface status (v2 |
| POST | `/v2.1/api/tenants/{tenant_id}/sitesecurityzones/query` | Query all site security zone associations (v2 |
| GET | `/v2.1/api/tenants/{tenant_id}/skus` | Get all licenses skus for a tenant (v2 |
| GET | `/v2.1/api/tenants/{tenant_id}/skus/{sku_id}` | Get a license sku for a tenant (v2 |
| POST | `/v2.1/api/tenants/{tenant_id}/software/current_status/query` | Get the current image status of all the element (v2 |
| POST | `/v2.1/api/tenants/{tenant_id}/software/status/query` | Query the software upgrade status of all tenant elements (v2 |
| GET | `/v2.1/api/tenants/{tenant_id}/syslogserverprofiles` | Get Syslog Server Profiles (v2 |
| POST | `/v2.1/api/tenants/{tenant_id}/syslogserverprofiles` | Create Syslog Server Profile (v2 |
| GET | `/v2.1/api/tenants/{tenant_id}/syslogserverprofiles/{profile_id}` | Get Syslog Server Profile (v2 |
| PUT | `/v2.1/api/tenants/{tenant_id}/syslogserverprofiles/{profile_id}` | Update Syslog Server Profile (v2 |
| DELETE | `/v2.1/api/tenants/{tenant_id}/syslogserverprofiles/{profile_id}` | Delete Syslog Server Profile (v2 |
| GET | `/v2.1/api/tenants/{tenant_id}/vfflicenses` | Get all Vff Licenses for Tenant (v2 |
| GET | `/v2.1/api/tenants/{tenant_id}/vfflicenses/{license_id}` | Get specific Vff Licenses for Tenant (v2 |
| GET | `/v2.1/api/tenants/{tenant_id}/vfflicenses/{license_id}/status` | Get status for Vff License (v2 |
| GET | `/v2.1/api/tenants/{tenant_id}/vpnlinks/{vpn_link_id}/status` | Get the VPNLink status (v2 |
| POST | `/v2.1/api/tenants/{tenant_id}/waninterfaces/correlationevents/query` | Query WAN Interface correlation events |
| GET | `/v2.1/api/tenants/{tenant_id}/wannetworks` | Get all tenant WAN networks (v2 |
| POST | `/v2.1/api/tenants/{tenant_id}/wannetworks` | Create a new WAN (v2 |
| POST | `/v2.1/api/tenants/{tenant_id}/wannetworks/query` | Query db for WAN networks that match query parameters (v2 |
| GET | `/v2.1/api/tenants/{tenant_id}/wannetworks/{wan_network_id}` | Get an existing WAN (v2 |
| PUT | `/v2.1/api/tenants/{tenant_id}/wannetworks/{wan_network_id}` | Update an existing WAN (v2 |
| DELETE | `/v2.1/api/tenants/{tenant_id}/wannetworks/{wan_network_id}` | Delete an existing WAN (v2 |
| GET | `/v2.10/api/tenants/{tenant_id}/sites/{site_id}/waninterfaces` | Get all Site WAN interfaces (v2 |
| POST | `/v2.10/api/tenants/{tenant_id}/sites/{site_id}/waninterfaces` | Create a new Site WAN interface (v2 |
| GET | `/v2.10/api/tenants/{tenant_id}/sites/{site_id}/waninterfaces/{wan_interface_id}` | Get a specific Site WAN interface (v2 |
| PUT | `/v2.10/api/tenants/{tenant_id}/sites/{site_id}/waninterfaces/{wan_interface_id}` | Update the Site WAN interface (v2 |
| DELETE | `/v2.10/api/tenants/{tenant_id}/sites/{site_id}/waninterfaces/{wan_interface_id}` | Delete existing WAN interface (v2 |
| POST | `/v2.10/api/tenants/{tenant_id}/waninterfaces/query` | Query db for Site WAN interfaces that match query parameters (v2 |
| GET | `/v2.12/api/tenants/{tenant_id}` | Get tenant details for tenant id (v2 |
| PUT | `/v2.12/api/tenants/{tenant_id}` | Update tenant (v2 |
| PATCH | `/v2.12/api/tenants/{tenant_id}` | Patch tenant (v2 |
| GET | `/v2.13/api/tenants/{tenant_id}` | Get tenant details for tenant id (v2 |
| PUT | `/v2.13/api/tenants/{tenant_id}` | Update tenant (v2 |
| PATCH | `/v2.13/api/tenants/{tenant_id}` | Patch tenant (v2 |
| POST | `/v2.2/api/tenants/{tenant_id}/anynetlinks/correlationevents/query` | Query AnynetLink correlation events |
| GET | `/v2.2/api/tenants/{tenant_id}/anynetlinks/{anynetlink_id}/correlationevents` | Get AnynetLink correlation events |
| GET | `/v2.2/api/tenants/{tenant_id}/appdefs/{appdef_id}/overrides` | Get application definition overrides for system appdef (v2 |
| POST | `/v2.2/api/tenants/{tenant_id}/appdefs/{appdef_id}/overrides` | Create a application definition overrides for system appdef (v2 |
| GET | `/v2.2/api/tenants/{tenant_id}/appdefs/{appdef_id}/overrides/{override_id}` | Get application definition overrides for system appdef (v2 |
| PUT | `/v2.2/api/tenants/{tenant_id}/appdefs/{appdef_id}/overrides/{override_id}` | Update a application definition overrides for system appdef (v2 |
| DELETE | `/v2.2/api/tenants/{tenant_id}/appdefs/{appdef_id}/overrides/{override_id}` | Delete application definition overrides for system appdef (v2 |
| GET | `/v2.2/api/tenants/{tenant_id}/appdefs_version` | Get application version for a tenant (v2 |
| PUT | `/v2.2/api/tenants/{tenant_id}/appdefs_version` | Change standard apps version (v2 |
| POST | `/v2.2/api/tenants/{tenant_id}/elementaccessconfigs/query` | Query Element Access Config based on parameters (v2 |
| GET | `/v2.2/api/tenants/{tenant_id}/elements/{element_id}/elementaccessconfigs` | Get all Element Access Configs (v2 |
| GET | `/v2.2/api/tenants/{tenant_id}/elements/{element_id}/elementaccessconfigs/{element_access_id}` | Get specific element's Access Config (v2 |
| PUT | `/v2.2/api/tenants/{tenant_id}/elements/{element_id}/elementaccessconfigs/{element_access_id}` | Update an Access Config on particular element |
| GET | `/v2.2/api/tenants/{tenant_id}/ipsecprofiles` | Get IPSECProfileList (v2 |
| POST | `/v2.2/api/tenants/{tenant_id}/ipsecprofiles` | Create a new IPSEC Profile (v2 |
| POST | `/v2.2/api/tenants/{tenant_id}/ipsecprofiles/query` | Queries db for limit number of tenant level ipsec profiles that match query params |
| GET | `/v2.2/api/tenants/{tenant_id}/ipsecprofiles/{profile_id}` | Get a IPSECProfile (v2 |
| PUT | `/v2.2/api/tenants/{tenant_id}/ipsecprofiles/{profile_id}` | Update a IPSECProfile (v2 |
| DELETE | `/v2.2/api/tenants/{tenant_id}/ipsecprofiles/{profile_id}` | Delete a IPSEC Profile (v2 |
| POST | `/v2.2/api/tenants/{tenant_id}/ngfwsecuritypolicyrules/query` | Query security policy v2 rules of a tenant (v2 |
| GET | `/v2.2/api/tenants/{tenant_id}/ngfwsecuritypolicysets/{policy_set_id}/ngfwsecuritypolicyrules` | Get all Security Policy V2 Rules under a policy set (v2 |
| POST | `/v2.2/api/tenants/{tenant_id}/ngfwsecuritypolicysets/{policy_set_id}/ngfwsecuritypolicyrules` | Create a Security Policy V2 Rule under a policy set (v2 |
| GET | `/v2.2/api/tenants/{tenant_id}/ngfwsecuritypolicysets/{policy_set_id}/ngfwsecuritypolicyrules/{policy_rule_id}` | Get an existing Security Policy V2 Rule under a policy set (v2 |
| PUT | `/v2.2/api/tenants/{tenant_id}/ngfwsecuritypolicysets/{policy_set_id}/ngfwsecuritypolicyrules/{policy_rule_id}` | Update an existing Security Policy V2 Rule under a policy set (v2 |
| DELETE | `/v2.2/api/tenants/{tenant_id}/ngfwsecuritypolicysets/{policy_set_id}/ngfwsecuritypolicyrules/{policy_rule_id}` | Delete an existing Security Policy V2 Rule under a policy set (v2 |
| GET | `/v2.2/api/tenants/{tenant_id}/operators` | Get a list of tenant operators (v2 |
| POST | `/v2.2/api/tenants/{tenant_id}/operators` | Create a tenant operator (v2 |
| GET | `/v2.2/api/tenants/{tenant_id}/operators/{operator_id}` | Get a tenant operator (v2 |
| PUT | `/v2.2/api/tenants/{tenant_id}/operators/{operator_id}` | Update a tenant operator (v2 |
| PATCH | `/v2.2/api/tenants/{tenant_id}/operators/{operator_id}` | Patch a tenant operator (v2 |
| DELETE | `/v2.2/api/tenants/{tenant_id}/operators/{operator_id}` | Delete a tenant operator (v2 |
| POST | `/v2.2/api/tenants/{tenant_id}/perfmgmtpolicyrules/query` | Query PERFMGMT policy rules V2 |
| GET | `/v2.2/api/tenants/{tenant_id}/perfmgmtpolicysets/{perfmgmtpolicyset_id}/perfmgmtpolicyrules` | Get policy rules of policy set V2 |
| POST | `/v2.2/api/tenants/{tenant_id}/perfmgmtpolicysets/{perfmgmtpolicyset_id}/perfmgmtpolicyrules` | Create a new PERFMGMT Policy Rule V2 |
| GET | `/v2.2/api/tenants/{tenant_id}/perfmgmtpolicysets/{perfmgmtpolicyset_id}/perfmgmtpolicyrules/{perfmgmtpolicyrule_id}` | Get a specific PERFMGMT policy rule of tenant V2 |
| PUT | `/v2.2/api/tenants/{tenant_id}/perfmgmtpolicysets/{perfmgmtpolicyset_id}/perfmgmtpolicyrules/{perfmgmtpolicyrule_id}` | Update policy rule of tenant V2 |
| DELETE | `/v2.2/api/tenants/{tenant_id}/perfmgmtpolicysets/{perfmgmtpolicyset_id}/perfmgmtpolicyrules/{perfmgmtpolicyrule_id}` | Delete PERFMGMT policy rule of tenant V2 |
| POST | `/v2.2/api/tenants/{tenant_id}/prioritypolicyrules/query` | Query Priority policy rules |
| GET | `/v2.2/api/tenants/{tenant_id}/prioritypolicysets/{policy_set_id}/prioritypolicyrules` | Get priority policy rules of tenant (v2 |
| POST | `/v2.2/api/tenants/{tenant_id}/prioritypolicysets/{policy_set_id}/prioritypolicyrules` | Create a new PriorityPolicyRule (v2 |
| GET | `/v2.2/api/tenants/{tenant_id}/prioritypolicysets/{policy_set_id}/prioritypolicyrules/{policy_rule_id}` | Get a specific priority policy rule of tenant (v2 |
| PUT | `/v2.2/api/tenants/{tenant_id}/prioritypolicysets/{policy_set_id}/prioritypolicyrules/{policy_rule_id}` | Update priority policy rule of tenant |
| DELETE | `/v2.2/api/tenants/{tenant_id}/prioritypolicysets/{policy_set_id}/prioritypolicyrules/{policy_rule_id}` | Delete priority policy rule of tenant |
| GET | `/v2.2/api/tenants/{tenant_id}/sdwanapps` | GET existing tenant SD-WAN applications with release information |
| GET | `/v2.2/api/tenants/{tenant_id}/sdwanapps/{app_id}` | GET existing tenant SD-WAN application with release information |
| GET | `/v2.2/api/tenants/{tenant_id}/securityzones` | Get security zones (v2 |
| POST | `/v2.2/api/tenants/{tenant_id}/securityzones` | Create a new security zone (v2 |
| POST | `/v2.2/api/tenants/{tenant_id}/securityzones/query` | Query security zones (v2 |
| GET | `/v2.2/api/tenants/{tenant_id}/securityzones/{zone_id}` | Get security zone (v2 |
| PUT | `/v2.2/api/tenants/{tenant_id}/securityzones/{zone_id}` | Update security zone (v2 |
| DELETE | `/v2.2/api/tenants/{tenant_id}/securityzones/{zone_id}` | Delete security zone (v2 |
| GET | `/v2.2/api/tenants/{tenant_id}/sites/{site_id}/dhcpservers` | Get all DHCPServers for a Tenant on a site (v2 |
| POST | `/v2.2/api/tenants/{tenant_id}/sites/{site_id}/dhcpservers` | Create a new dhcp server configuration for a subnet (v2 |
| GET | `/v2.2/api/tenants/{tenant_id}/sites/{site_id}/dhcpservers/{dhcp_server_id}` | Get DHCPServer for a Tenant on a site (v2 |
| PUT | `/v2.2/api/tenants/{tenant_id}/sites/{site_id}/dhcpservers/{dhcp_server_id}` | Update an existing dhcp server configuration for a subnet (v2 |
| DELETE | `/v2.2/api/tenants/{tenant_id}/sites/{site_id}/dhcpservers/{dhcp_server_id}` | Delete DHCPServer for a Tenant on a site (v2 |
| GET | `/v2.2/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/bgppeers/status` | Get all BGP Peer status info from NB (v2 |
| GET | `/v2.2/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/bgppeers/{bgp_peer_config_id}/discoveredprefixes` | Get BGP discovered prefix information (v2 |
| GET | `/v2.2/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/bgppeers/{config_id}/status` | Get BGP Peer status info from NB (v2 |
| GET | `/v2.2/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/routing_routemaps/{config_id}` | Get Specific Route Map (v2 |
| PUT | `/v2.2/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/routing_routemaps/{config_id}` | Updates Route Map (v2 |
| DELETE | `/v2.2/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/routing_routemaps/{config_id}` | Delete Route Map (v2 |
| GET | `/v2.2/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/staticroutes` | Get static routes (v2 |
| POST | `/v2.2/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/staticroutes` | Create static route (v2 |
| GET | `/v2.2/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/staticroutes/{static_route_id}` | Get static route (v2 |
| PUT | `/v2.2/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/staticroutes/{static_route_id}` | Update static route (v2 |
| DELETE | `/v2.2/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/staticroutes/{static_route_id}` | Delete static route (v2 |
| GET | `/v2.2/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/staticroutes/{static_route_id}/status` | Get static route status (v2 |
| GET | `/v2.2/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/syslogservers` | Get Syslog Servers on an element (v2 |
| POST | `/v2.2/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/syslogservers` | Create Syslog Server (v2 |
| GET | `/v2.2/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/syslogservers/{syslogserver_id}` | Get Syslog Server (v2 |
| PUT | `/v2.2/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/syslogservers/{syslogserver_id}` | Update Syslog Server (v2 |
| DELETE | `/v2.2/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/syslogservers/{syslogserver_id}` | Delete Syslog Server (v2 |
| GET | `/v2.2/api/tenants/{tenant_id}/vpnlinks/{vpn_link_id}/status` | Get the VPNLink status (v2 |
| GET | `/v2.3/api/tenants/{tenant_id}/appdefs/{appdef_id}/overrides` | Get application definition overrides for system appdef (v2 |
| POST | `/v2.3/api/tenants/{tenant_id}/appdefs/{appdef_id}/overrides` | Create a application definition overrides for system appdef (v2 |
| GET | `/v2.3/api/tenants/{tenant_id}/appdefs/{appdef_id}/overrides/{override_id}` | Get application definition overrides for system appdef (v2 |
| PUT | `/v2.3/api/tenants/{tenant_id}/appdefs/{appdef_id}/overrides/{override_id}` | Update a application definition overrides for system appdef (v2 |
| DELETE | `/v2.3/api/tenants/{tenant_id}/appdefs/{appdef_id}/overrides/{override_id}` | Delete application definition overrides for system appdef (v2 |
| GET | `/v2.3/api/tenants/{tenant_id}/clients/{client_id}/machines` | Get all machines allocated by ESP to a client tenant (v2 |
| POST | `/v2.3/api/tenants/{tenant_id}/clients/{client_id}/machines/query` | Query and get all machines allocated by ESP to a client tenant (v2 |
| GET | `/v2.3/api/tenants/{tenant_id}/clients/{client_id}/machines/{machine_id}` | Get a specific machine allocated by ESP to a client tenant (v2 |
| POST | `/v2.3/api/tenants/{tenant_id}/clients/{client_id}/machines/{machine_id}/reallocate` | Reallocate a specific machine from one client tenant to another, both client tenants are clients of the same ESP |
| GET | `/v2.3/api/tenants/{tenant_id}/element_images` | Get existing machine images (v2 |
| GET | `/v2.3/api/tenants/{tenant_id}/element_images/{machine_image_id}` | Get information about a machine image (v2 |
| POST | `/v2.3/api/tenants/{tenant_id}/elementaccessconfigs/query` | Query Element Access Config v2 |
| GET | `/v2.3/api/tenants/{tenant_id}/ipsecprofiles` | Get IPSECProfileList (v2 |
| POST | `/v2.3/api/tenants/{tenant_id}/ipsecprofiles` | Create IPSEC Profile (v2 |
| POST | `/v2.3/api/tenants/{tenant_id}/ipsecprofiles/ppksecret` | Generate PPK Secret (v2 |
| POST | `/v2.3/api/tenants/{tenant_id}/ipsecprofiles/query` | Queries db for limit number of tenant level ipsec profiles that match query params |
| GET | `/v2.3/api/tenants/{tenant_id}/ipsecprofiles/{profile_id}` | Get a IPSECProfile (v2 |
| PUT | `/v2.3/api/tenants/{tenant_id}/ipsecprofiles/{profile_id}` | Update a IPSECProfile (v2 |
| DELETE | `/v2.3/api/tenants/{tenant_id}/ipsecprofiles/{profile_id}` | deleteIPSECProfile (v2 |
| GET | `/v2.3/api/tenants/{tenant_id}/machines` | Get all machines of a tenant (v2 |
| POST | `/v2.3/api/tenants/{tenant_id}/machines/query` | Query and get machines of a tenant (v2 |
| GET | `/v2.3/api/tenants/{tenant_id}/machines/{machine_id}` | Get a specific machine of a tenant (v2 |
| POST | `/v2.3/api/tenants/{tenant_id}/machines/{machine_id}/operations` | Update a specific machine of a tenant using operations (v2 |
| POST | `/v2.3/api/tenants/{tenant_id}/ngfwsecuritypolicyrules/query` | Query security policy v2 rules of a tenant (v2 |
| GET | `/v2.3/api/tenants/{tenant_id}/ngfwsecuritypolicysets/{policy_set_id}/ngfwsecuritypolicyrules` | Get all Security Policy V2 Rules under a policy set (v2 |
| POST | `/v2.3/api/tenants/{tenant_id}/ngfwsecuritypolicysets/{policy_set_id}/ngfwsecuritypolicyrules` | Create a Security Policy V2 Rule under a policy set (v2 |
| GET | `/v2.3/api/tenants/{tenant_id}/ngfwsecuritypolicysets/{policy_set_id}/ngfwsecuritypolicyrules/{policy_rule_id}` | Get an existing Security Policy V2 Rule under a policy set (v2 |
| PUT | `/v2.3/api/tenants/{tenant_id}/ngfwsecuritypolicysets/{policy_set_id}/ngfwsecuritypolicyrules/{policy_rule_id}` | Update an existing Security Policy V2 Rule under a policy set (v2 |
| DELETE | `/v2.3/api/tenants/{tenant_id}/ngfwsecuritypolicysets/{policy_set_id}/ngfwsecuritypolicyrules/{policy_rule_id}` | Delete an existing Security Policy V2 Rule under a policy set (v2 |
| POST | `/v2.3/api/tenants/{tenant_id}/perfmgmtpolicyrules/query` | Query PERFMGMT policy rules V2 |
| GET | `/v2.3/api/tenants/{tenant_id}/perfmgmtpolicysets/{perfmgmtpolicyset_id}/perfmgmtpolicyrules` | Get policy rules of policy set V2 |
| POST | `/v2.3/api/tenants/{tenant_id}/perfmgmtpolicysets/{perfmgmtpolicyset_id}/perfmgmtpolicyrules` | Create a new PERFMGMT Policy Rule V2 |
| GET | `/v2.3/api/tenants/{tenant_id}/perfmgmtpolicysets/{perfmgmtpolicyset_id}/perfmgmtpolicyrules/{perfmgmtpolicyrule_id}` | Get a specific PERFMGMT policy rule of tenant V2 |
| PUT | `/v2.3/api/tenants/{tenant_id}/perfmgmtpolicysets/{perfmgmtpolicyset_id}/perfmgmtpolicyrules/{perfmgmtpolicyrule_id}` | Update policy rule of tenant V2 |
| DELETE | `/v2.3/api/tenants/{tenant_id}/perfmgmtpolicysets/{perfmgmtpolicyset_id}/perfmgmtpolicyrules/{perfmgmtpolicyrule_id}` | Delete PERFMGMT policy rule of tenant V2 |
| GET | `/v2.3/api/tenants/{tenant_id}/sites/{site_id}/dhcpservers` | Get all DHCPServers for a Tenant on a site (v2 |
| POST | `/v2.3/api/tenants/{tenant_id}/sites/{site_id}/dhcpservers` | Create a new dhcp server configuration for a subnet (v2 |
| GET | `/v2.3/api/tenants/{tenant_id}/sites/{site_id}/dhcpservers/{dhcp_server_id}` | Get DHCPServer for a Tenant on a site (v2 |
| PUT | `/v2.3/api/tenants/{tenant_id}/sites/{site_id}/dhcpservers/{dhcp_server_id}` | Update an existing dhcp server configuration for a subnet (v2 |
| DELETE | `/v2.3/api/tenants/{tenant_id}/sites/{site_id}/dhcpservers/{dhcp_server_id}` | Delete DHCPServer for a Tenant on a site (v2 |
| GET | `/v2.3/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/bgppeers/status` | Get all BGP Peer status info from NB (v2 |
| GET | `/v2.3/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/bgppeers/{config_id}/status` | Get BGP Peer status info from NB (v2 |
| GET | `/v2.3/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/routing_routemaps` | Get all Route Map for Element (v2 |
| POST | `/v2.3/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/routing_routemaps` | Create Route Map (v2 |
| POST | `/v2.3/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/routing_routemaps/query` | Queries db for limit number of route maps that match query params |
| GET | `/v2.3/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/routing_routemaps/{config_id}` | Get Specific Route Map (v2 |
| PUT | `/v2.3/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/routing_routemaps/{config_id}` | Updates Route Map (v2 |
| DELETE | `/v2.3/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/routing_routemaps/{config_id}` | Delete Route Map (v2 |
| GET | `/v2.3/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/staticroutes` | Get static routes (v2 |
| POST | `/v2.3/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/staticroutes` | Create static route (v2 |
| GET | `/v2.3/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/staticroutes/{static_route_id}` | Get static route (v2 |
| PUT | `/v2.3/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/staticroutes/{static_route_id}` | Update static route (v2 |
| DELETE | `/v2.3/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/staticroutes/{static_route_id}` | Delete static route (v2 |
| GET | `/v2.3/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/syslogservers` | Get Syslog Servers on an element (v2 |
| POST | `/v2.3/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/syslogservers` | Create Syslog Server (v2 |
| GET | `/v2.3/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/syslogservers/{syslogserver_id}` | Get Syslog Server (v2 |
| PUT | `/v2.3/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/syslogservers/{syslogserver_id}` | Update Syslog Server (v2 |
| DELETE | `/v2.3/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/syslogservers/{syslogserver_id}` | Delete Syslog Server (v2 |
| GET | `/v2.3/api/tenants/{tenant_id}/sites/{site_id}/elementshells/{element_shell_id}/interfaces` | Get all Element Shell Interfaces (v2 |
| POST | `/v2.3/api/tenants/{tenant_id}/sites/{site_id}/elementshells/{element_shell_id}/interfaces` | Create a Interface (v2 |
| GET | `/v2.3/api/tenants/{tenant_id}/sites/{site_id}/elementshells/{element_shell_id}/interfaces/{interface_id}` | Get Element Shell Interface (v2 |
| PUT | `/v2.3/api/tenants/{tenant_id}/sites/{site_id}/elementshells/{element_shell_id}/interfaces/{interface_id}` | Update a Element Shell Interface (v2 |
| DELETE | `/v2.3/api/tenants/{tenant_id}/sites/{site_id}/elementshells/{element_shell_id}/interfaces/{interface_id}` | Delete an element shell interface (v2 |
| GET | `/v2.4/api/tenants/{tenant_id}/element_images` | Get existing machine images (v2 |
| GET | `/v2.4/api/tenants/{tenant_id}/element_images/{machine_image_id}` | Get information about a machine image (v2 |
| GET | `/v2.4/api/tenants/{tenant_id}/events/{event_id}` | Get event by ID |
| PUT | `/v2.4/api/tenants/{tenant_id}/events/{event_id}` | Update event |
| GET | `/v2.4/api/tenants/{tenant_id}/monitor/sys_metrics` | Returns sysmetrics schema for Version 2 |
| POST | `/v2.4/api/tenants/{tenant_id}/monitor/sys_metrics` | System metrics for Version 2 |
| POST | `/v2.4/api/tenants/{tenant_id}/networkpolicyrules/query` | Query Network policy rules |
| GET | `/v2.4/api/tenants/{tenant_id}/networkpolicysets/{policy_set_id}/networkpolicyrules` | Get network policy rules of tenant (v2 |
| POST | `/v2.4/api/tenants/{tenant_id}/networkpolicysets/{policy_set_id}/networkpolicyrules` | Create a new NetworkPolicyRule (v2 |
| GET | `/v2.4/api/tenants/{tenant_id}/networkpolicysets/{policy_set_id}/networkpolicyrules/{policy_rule_id}` | Get a specific network policy rule of tenant (v2 |
| PUT | `/v2.4/api/tenants/{tenant_id}/networkpolicysets/{policy_set_id}/networkpolicyrules/{policy_rule_id}` | Update network policy rule of tenant |
| DELETE | `/v2.4/api/tenants/{tenant_id}/networkpolicysets/{policy_set_id}/networkpolicyrules/{policy_rule_id}` | Delete network policy rule of tenant |
| GET | `/v2.4/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/bgpconfigs` | Get all BGP configs (v2 |
| GET | `/v2.4/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/bgpconfigs/{bgp_config_id}` | Get BGP config (v2 |
| PUT | `/v2.4/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/bgpconfigs/{bgp_config_id}` | Updates BGP config (v2 |
| GET | `/v2.4/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/routing_routemaps` | Get all Route Map for Element (v2 |
| POST | `/v2.4/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/routing_routemaps` | Create Route Map (v2 |
| POST | `/v2.4/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/routing_routemaps/query` | Queries db for limit number of route maps that match query params |
| GET | `/v2.4/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/routing_routemaps/{routing_routemap_id}` | Get Specific Route Map (v2 |
| PUT | `/v2.4/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/routing_routemaps/{routing_routemap_id}` | Updates Route Map (v2 |
| DELETE | `/v2.4/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/routing_routemaps/{routing_routemap_id}` | Delete Route Map (v2 |
| GET | `/v2.4/api/tenants/{tenant_id}/sites/{site_id}/elementshells/{element_shell_id}/interfaces` | Get all Element Shell Interfaces (v2 |
| POST | `/v2.4/api/tenants/{tenant_id}/sites/{site_id}/elementshells/{element_shell_id}/interfaces` | Create a Interface (v2 |
| GET | `/v2.4/api/tenants/{tenant_id}/sites/{site_id}/elementshells/{element_shell_id}/interfaces/{interface_id}` | Get Element Shell Interface (v2 |
| PUT | `/v2.4/api/tenants/{tenant_id}/sites/{site_id}/elementshells/{element_shell_id}/interfaces/{interface_id}` | Update a Element Shell Interface (v2 |
| DELETE | `/v2.4/api/tenants/{tenant_id}/sites/{site_id}/elementshells/{element_shell_id}/interfaces/{interface_id}` | Delete an element shell interface (v2 |
| POST | `/v2.4/api/tenants/{tenant_id}/sites/{site_id}/waninterfaces/query` | Query db for Site WAN interfaces that match query parameters (v2 |
| GET | `/v2.5/api/tenants/{tenant_id}/appdefs` | Get all application definitions (v2 |
| POST | `/v2.5/api/tenants/{tenant_id}/appdefs` | Create an application definition (v2 |
| POST | `/v2.5/api/tenants/{tenant_id}/appdefs/query` | Queries db for limit number of app defs that match query params |
| GET | `/v2.5/api/tenants/{tenant_id}/appdefs/{appdef_id}` | Get application definition (v2 |
| PUT | `/v2.5/api/tenants/{tenant_id}/appdefs/{appdef_id}` | Update an application definition (v2 |
| DELETE | `/v2.5/api/tenants/{tenant_id}/appdefs/{appdef_id}` | Delete an application definition (v2 |
| GET | `/v2.5/api/tenants/{tenant_id}/clients/{client_id}/machines` | Get all machines allocated by ESP to a client tenant (v2 |
| POST | `/v2.5/api/tenants/{tenant_id}/clients/{client_id}/machines/query` | Query and get all machines allocated by ESP to a client tenant (v2 |
| GET | `/v2.5/api/tenants/{tenant_id}/clients/{client_id}/machines/{machine_id}` | Get a specific machine allocated by ESP to a client tenant (v2 |
| POST | `/v2.5/api/tenants/{tenant_id}/clients/{client_id}/machines/{machine_id}/reallocate` | Reallocate a specific machine from one client tenant to another, both client tenants are clients of the same ESP |
| POST | `/v2.5/api/tenants/{tenant_id}/elements/status/query` | Query and get element status objects for a tenant (v2 |
| GET | `/v2.5/api/tenants/{tenant_id}/elements/{element_id}/status` | Get specific element status for a tenant (v2 |
| GET | `/v2.5/api/tenants/{tenant_id}/machines` | Get machines of a tenant (v2 |
| POST | `/v2.5/api/tenants/{tenant_id}/machines/query` | Query and get machines of a tenant (v2 |
| GET | `/v2.5/api/tenants/{tenant_id}/machines/{machine_id}` | Get Tenant machine (v2 |
| POST | `/v2.5/api/tenants/{tenant_id}/machines/{machine_id}/operations` | Update a specific machine of a tenant using operations (v2 |
| GET | `/v2.5/api/tenants/{tenant_id}/monitor/metrics/{mtype}` | Get details of monitor metrics (v2 |
| POST | `/v2.5/api/tenants/{tenant_id}/networkpolicyrules/query` | Query Network policy rules |
| GET | `/v2.5/api/tenants/{tenant_id}/networkpolicysets/{policy_set_id}/networkpolicyrules` | Get network policy rules of tenant (v2 |
| POST | `/v2.5/api/tenants/{tenant_id}/networkpolicysets/{policy_set_id}/networkpolicyrules` | Create a new NetworkPolicyRule (v2 |
| GET | `/v2.5/api/tenants/{tenant_id}/networkpolicysets/{policy_set_id}/networkpolicyrules/{policy_rule_id}` | Get a specific network policy rule of tenant (v2 |
| PUT | `/v2.5/api/tenants/{tenant_id}/networkpolicysets/{policy_set_id}/networkpolicyrules/{policy_rule_id}` | Update network policy rule of tenant |
| DELETE | `/v2.5/api/tenants/{tenant_id}/networkpolicysets/{policy_set_id}/networkpolicyrules/{policy_rule_id}` | Delete network policy rule of tenant |
| GET | `/v2.5/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/bgpconfigs` | Get all BGP configs (v2 |
| GET | `/v2.5/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/bgpconfigs/{bgp_config_id}` | Get BGP config (v2 |
| PUT | `/v2.5/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/bgpconfigs/{bgp_config_id}` | Updates BGP config (v2 |
| POST | `/v2.5/api/tenants/{tenant_id}/sites/{site_id}/waninterfaces/query` | Query db for Site WAN interfaces that match query parameters (v2 |
| GET | `/v2.5/api/tenants/{tenant_id}/waninterfacelabels` | Get WAN interface labels for a tenant (v2 |
| POST | `/v2.5/api/tenants/{tenant_id}/waninterfacelabels/query` | Query db for site WAN interfaces that match query parameters (v2 |
| GET | `/v2.5/api/tenants/{tenant_id}/waninterfacelabels/{wantinterface_label_id}` | Get a specific WAN interface label (v2 |
| PUT | `/v2.5/api/tenants/{tenant_id}/waninterfacelabels/{wantinterface_label_id}` | Update specific WAN interface label (v2 |
| GET | `/v2.6/api/tenants/{tenant_id}/appdefs` | Get all application definitions (v2 |
| POST | `/v2.6/api/tenants/{tenant_id}/appdefs` | Create an application definition (v2 |
| POST | `/v2.6/api/tenants/{tenant_id}/appdefs/query` | Queries db for limit number of app defs that match query params |
| GET | `/v2.6/api/tenants/{tenant_id}/appdefs/{appdef_id}` | Get application definition (v2 |
| PUT | `/v2.6/api/tenants/{tenant_id}/appdefs/{appdef_id}` | Update an application definition (v2 |
| DELETE | `/v2.6/api/tenants/{tenant_id}/appdefs/{appdef_id}` | Delete an application definition (v2 |
| POST | `/v2.6/api/tenants/{tenant_id}/bgppeers/query` | Queries db for BGP peers that match query params |
| POST | `/v2.6/api/tenants/{tenant_id}/elements/status/query` | Query and get element status objects for a tenant (v2 |
| GET | `/v2.6/api/tenants/{tenant_id}/elements/{element_id}/status` | Get specific element status for a tenant (v2 |
| POST | `/v2.6/api/tenants/{tenant_id}/monitor/metrics` | Query and get monitor metrics (v2 |
| GET | `/v2.6/api/tenants/{tenant_id}/monitor/metrics/{mtype}` | Get details of monitor metrics (v2 |
| GET | `/v2.6/api/tenants/{tenant_id}/monitor/object_stats` | Get name and description of all object statistics (v2 |
| POST | `/v2.6/api/tenants/{tenant_id}/monitor/object_stats` | Query and get object statistics (v2 |
| GET | `/v2.6/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/bgppeers` | Get all BGP Peer configs (v2 |
| POST | `/v2.6/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/bgppeers` | Create BGP peer config (v2 |
| PATCH | `/v2.6/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/bgppeers` | Patch BGP Peers in Bulk (v2 |
| POST | `/v2.6/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/bgppeers/query` | Queries db for limit number of BGP peers that match query params |
| GET | `/v2.6/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/bgppeers/{bgp_peer_id}` | Get BGP Peer config (v2 |
| PUT | `/v2.6/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/bgppeers/{bgp_peer_id}` | Update BGP Peer config (v2 |
| DELETE | `/v2.6/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/bgppeers/{bgp_peer_id}` | Delete BGP Peer config (v2 |
| GET | `/v2.6/api/tenants/{tenant_id}/waninterfacelabels` | Get WAN interface labels for a tenant (v2 |
| POST | `/v2.6/api/tenants/{tenant_id}/waninterfacelabels/query` | Query db for site WAN interfaces that match query parameters (v2 |
| GET | `/v2.6/api/tenants/{tenant_id}/waninterfacelabels/{wantinterface_label_id}` | Get a specific WAN interface label (v2 |
| PUT | `/v2.6/api/tenants/{tenant_id}/waninterfacelabels/{wantinterface_label_id}` | Update specific WAN interface label (v2 |
| POST | `/v2.7/api/tenants/{tenant_id}/monitor/metrics` | Query and get monitor metrics (v2 |
| GET | `/v2.7/api/tenants/{tenant_id}/monitor/object_stats` | Get name and description of all object statistics (v2 |
| POST | `/v2.7/api/tenants/{tenant_id}/monitor/object_stats` | Query and get object statistics (v2 |
| GET | `/v2.9/api/tenants/{tenant_id}/sites/{site_id}/waninterfaces` | Get all Site WAN interfaces (v2 |
| POST | `/v2.9/api/tenants/{tenant_id}/sites/{site_id}/waninterfaces` | Create a new Site WAN interface (v2 |
| GET | `/v2.9/api/tenants/{tenant_id}/sites/{site_id}/waninterfaces/{wan_interface_id}` | Get a specific Site WAN interface (v2 |
| PUT | `/v2.9/api/tenants/{tenant_id}/sites/{site_id}/waninterfaces/{wan_interface_id}` | Update the Site WAN interface (v2 |
| DELETE | `/v2.9/api/tenants/{tenant_id}/sites/{site_id}/waninterfaces/{wan_interface_id}` | Delete existing WAN interface (v2 |
| POST | `/v2.9/api/tenants/{tenant_id}/waninterfaces/query` | Query db for Site WAN interfaces that match query parameters (v2 |
| POST | `/v3.0/api/tenants/{tenant_id}/bgppeers/query` | Queries db for BGP peers that match query params |
| POST | `/v3.0/api/tenants/{tenant_id}/elements/rquery` | Query and get client elements across regions (v3 |
| GET | `/v3.0/api/tenants/{tenant_id}/events/{event_id}` | Get event by ID |
| PUT | `/v3.0/api/tenants/{tenant_id}/events/{event_id}` | Update event |
| GET | `/v3.0/api/tenants/{tenant_id}/monitor/aggregates` | Supported App stats Aggregates (v3 |
| POST | `/v3.0/api/tenants/{tenant_id}/monitor/aggregates` | Aggregate App stats (v3 |
| POST | `/v3.0/api/tenants/{tenant_id}/monitor/distributions/{metric_name}` | LQM Point metrics distribution (v3 |
| GET | `/v3.0/api/tenants/{tenant_id}/monitor/sys_metrics` | Returns sysmetrics schema for Version 3 |
| POST | `/v3.0/api/tenants/{tenant_id}/monitor/sys_metrics` | System metrics for Version 3 |
| POST | `/v3.0/api/tenants/{tenant_id}/monitor/topn` | Top N (v3 |
| GET | `/v3.0/api/tenants/{tenant_id}/policysets` | Get all policy sets of tenant |
| POST | `/v3.0/api/tenants/{tenant_id}/policysets` | Create a new Policy Set (v3 |
| POST | `/v3.0/api/tenants/{tenant_id}/policysets/query` | Queries db for policysets that match query params |
| GET | `/v3.0/api/tenants/{tenant_id}/policysets/{policy_set_id}` | Get a specific policy set of tenant |
| PUT | `/v3.0/api/tenants/{tenant_id}/policysets/{policy_set_id}` | Update policy set |
| DELETE | `/v3.0/api/tenants/{tenant_id}/policysets/{policy_set_id}` | Delete policy set |
| GET | `/v3.0/api/tenants/{tenant_id}/policysets/{policy_set_id}/status` | Get a specific policy set status of tenant |
| POST | `/v3.0/api/tenants/{tenant_id}/prefixes/query` | Queries the prefix set |
| GET | `/v3.0/api/tenants/{tenant_id}/serviceendpoints` | Get ServiceEndpointList (v3 |
| POST | `/v3.0/api/tenants/{tenant_id}/serviceendpoints` | Create a new Service Endpoint (v3 |
| POST | `/v3.0/api/tenants/{tenant_id}/serviceendpoints/query` | Queries db for limit number of service bindings that match query params |
| GET | `/v3.0/api/tenants/{tenant_id}/serviceendpoints/{service_endpoint_id}` | Get a ServiceEndpoint (v3 |
| PUT | `/v3.0/api/tenants/{tenant_id}/serviceendpoints/{service_endpoint_id}` | Update a ServiceEndpoint (v3 |
| DELETE | `/v3.0/api/tenants/{tenant_id}/serviceendpoints/{service_endpoint_id}` | Delete a Service Endpoint (v3 |
| PUT | `/v3.0/api/tenants/{tenant_id}/sites/{site_id}/admin_state` | Update an existing site (v3 |
| GET | `/v3.0/api/tenants/{tenant_id}/sites/{site_id}/bfdpeers` | Get bfdpeers (v3 |
| GET | `/v3.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/bgppeers` | Get all BGP Peer configs (v3 |
| POST | `/v3.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/bgppeers` | Create BGP peer config (v3 |
| POST | `/v3.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/bgppeers/query` | Queries db for limit number of BGP peers that match query params |
| GET | `/v3.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/bgppeers/{bgp_peer_id}` | Get BGP Peer config (v3 |
| PUT | `/v3.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/bgppeers/{bgp_peer_id}` | Update BGP Peer config (v3 |
| DELETE | `/v3.0/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/bgppeers/{bgp_peer_id}` | Delete BGP Peer config (v3 |
| GET | `/v3.0/api/tenants/{tenant_id}/sites/{site_id}/hubclusters` | Get all hub clusters (v3 |
| POST | `/v3.0/api/tenants/{tenant_id}/sites/{site_id}/hubclusters` | Creates a new hub cluster (v3 |
| GET | `/v3.0/api/tenants/{tenant_id}/sites/{site_id}/hubclusters/{hub_cluster_id}` | Get specific hub cluster (v3 |
| PUT | `/v3.0/api/tenants/{tenant_id}/sites/{site_id}/hubclusters/{hub_cluster_id}` | Update hub cluster (v3 |
| DELETE | `/v3.0/api/tenants/{tenant_id}/sites/{site_id}/hubclusters/{hub_cluster_id}` | Delete hub cluster (v3 |
| GET | `/v3.0/api/tenants/{tenant_id}/sites/{site_id}/hubclusters/{hub_cluster_id}/hubclustermembers` | Get all hub cluster members (v3 |
| POST | `/v3.0/api/tenants/{tenant_id}/sites/{site_id}/hubclusters/{hub_cluster_id}/hubclustermembers` | Creates a new hub cluster member |
| GET | `/v3.0/api/tenants/{tenant_id}/sites/{site_id}/hubclusters/{hub_cluster_id}/hubclustermembers/{hub_cluster_member_id}` | Get specific hub cluster member |
| PUT | `/v3.0/api/tenants/{tenant_id}/sites/{site_id}/hubclusters/{hub_cluster_id}/hubclustermembers/{hub_cluster_member_id}` | Update specific hub cluster member |
| DELETE | `/v3.0/api/tenants/{tenant_id}/sites/{site_id}/hubclusters/{hub_cluster_id}/hubclustermembers/{hub_cluster_member_id}` | Deletes specific hub cluster member |
| GET | `/v3.0/api/tenants/{tenant_id}/sites/{site_id}/hubclusters/{hub_cluster_id}/hubclustermembers/{hub_cluster_member_id}/status` | Get specific hub cluster member state |
| GET | `/v3.0/api/tenants/{tenant_id}/sites/{site_id}/hubclusters/{hub_cluster_id}/status` | Get specific hub cluster state (v3 |
| GET | `/v3.0/api/tenants/{tenant_id}/sites/{site_id}/prismasase_connections` | Get SASE connections for sites (v3 |
| POST | `/v3.0/api/tenants/{tenant_id}/sites/{site_id}/prismasase_connections` | Create a new SASE connection (v3 |
| GET | `/v3.0/api/tenants/{tenant_id}/sites/{site_id}/prismasase_connections/{prismasase_connection_id}` | Get a specific SASE connection (v3 |
| PUT | `/v3.0/api/tenants/{tenant_id}/sites/{site_id}/prismasase_connections/{prismasase_connection_id}` | Update the SASE connection (v3 |
| DELETE | `/v3.0/api/tenants/{tenant_id}/sites/{site_id}/prismasase_connections/{prismasase_connection_id}` | Delete a SASE connection (V3 |
| GET | `/v3.0/api/tenants/{tenant_id}/sites/{site_id}/wanpaths` | GET anynet link (v3 |
| GET | `/v3.1/api/tenants/{tenant_id}/elements` | Get Elements of a tenant (v3 |
| POST | `/v3.1/api/tenants/{tenant_id}/elements/query` | Queries db for limit number of elements that match query params |
| POST | `/v3.1/api/tenants/{tenant_id}/elements/rquery` | Query elements across client tenants with region grouping and summary view (v3 |
| GET | `/v3.1/api/tenants/{tenant_id}/elements/{element_id}` | Get Element of a tenant (v3 |
| PUT | `/v3.1/api/tenants/{tenant_id}/elements/{element_id}` | Used for associations and element updates (v3 |
| POST | `/v3.1/api/tenants/{tenant_id}/machines/rquery` | Query and get ESP machines across regions (v3 |
| POST | `/v3.1/api/tenants/{tenant_id}/monitor/topn` | Top N (v3 |
| POST | `/v3.1/api/tenants/{tenant_id}/policyrules/query` | Queries db for policyrules that match query params |
| GET | `/v3.1/api/tenants/{tenant_id}/policysets/{policy_set_id}/policyrules` | Get policy rules of tenant (v3 |
| POST | `/v3.1/api/tenants/{tenant_id}/policysets/{policy_set_id}/policyrules` | Create a new Policy (v3 |
| GET | `/v3.1/api/tenants/{tenant_id}/policysets/{policy_set_id}/policyrules/{policy_rule_id}` | Get a specific policy rule of tenant (v3 |
| PUT | `/v3.1/api/tenants/{tenant_id}/policysets/{policy_set_id}/policyrules/{policy_rule_id}` | Update policy rule of tenant |
| DELETE | `/v3.1/api/tenants/{tenant_id}/policysets/{policy_set_id}/policyrules/{policy_rule_id}` | Delete policy rule of tenant |
| POST | `/v3.1/api/tenants/{tenant_id}/prefixes/query` | Queries the prefix set |
| GET | `/v3.1/api/tenants/{tenant_id}/prismasase_connections/configs` | Get a specific SASE connection config (v3 |
| POST | `/v3.1/api/tenants/{tenant_id}/prismasase_connections/configs` | Create a new SASE connection config (v3 |
| PUT | `/v3.1/api/tenants/{tenant_id}/prismasase_connections/configs` | Update the SASE connection config (v3 |
| DELETE | `/v3.1/api/tenants/{tenant_id}/prismasase_connections/configs` | Delete existing SASE connection config (v3 |
| GET | `/v3.1/api/tenants/{tenant_id}/serviceendpoints` | Get ServiceEndpointList (v3 |
| POST | `/v3.1/api/tenants/{tenant_id}/serviceendpoints` | Create a new Service Endpoint (v3 |
| POST | `/v3.1/api/tenants/{tenant_id}/serviceendpoints/query` | Queries db for limit number of service bindings that match query params |
| GET | `/v3.1/api/tenants/{tenant_id}/serviceendpoints/{service_endpoint_id}` | Get a ServiceEndpoint (v3 |
| PUT | `/v3.1/api/tenants/{tenant_id}/serviceendpoints/{service_endpoint_id}` | Update a ServiceEndpoint (v3 |
| DELETE | `/v3.1/api/tenants/{tenant_id}/serviceendpoints/{service_endpoint_id}` | Delete a Service Endpoint (v3 |
| GET | `/v3.1/api/tenants/{tenant_id}/sites/{site_id}/prismasase_connections` | List SASE Connections v3 |
| POST | `/v3.1/api/tenants/{tenant_id}/sites/{site_id}/prismasase_connections` | Create SASE Connection v3 |
| GET | `/v3.1/api/tenants/{tenant_id}/sites/{site_id}/prismasase_connections/{prismasase_connection_id}` | Get SASE Connection v3 |
| PUT | `/v3.1/api/tenants/{tenant_id}/sites/{site_id}/prismasase_connections/{prismasase_connection_id}` | Update SASE Connection v3 |
| DELETE | `/v3.1/api/tenants/{tenant_id}/sites/{site_id}/prismasase_connections/{prismasase_connection_id}` | Delete SASE Connection v3 |
| POST | `/v3.12/api/tenants/{tenant_id}/monitor/flows` | Flows (v3 |
| POST | `/v3.13/api/tenants/{tenant_id}/monitor/flows` | Flows (v3 |
| GET | `/v3.2/api/tenants/{tenant_id}/elements` | Get Elements of a tenant (v3 |
| POST | `/v3.2/api/tenants/{tenant_id}/elements/query` | Queries db for limit number of elements that match query params |
| GET | `/v3.2/api/tenants/{tenant_id}/elements/{element_id}` | Get Element of a tenant (v3 |
| PUT | `/v3.2/api/tenants/{tenant_id}/elements/{element_id}` | Used for associations and element updates (v3 |
| GET | `/v3.2/api/tenants/{tenant_id}/idps` | Get all idps (v3 |
| POST | `/v3.2/api/tenants/{tenant_id}/idps` | Create idp (v3 |
| GET | `/v3.2/api/tenants/{tenant_id}/idps/{idp_id}` | Get idp (v3 |
| PUT | `/v3.2/api/tenants/{tenant_id}/idps/{idp_id}` | Update sso (v3 |
| DELETE | `/v3.2/api/tenants/{tenant_id}/idps/{idp_id}` | Delete idp (v3 |
| POST | `/v3.2/api/tenants/{tenant_id}/lannetworks/query` | Query db for Site LAN networks that match query parameters (v3 |
| POST | `/v3.2/api/tenants/{tenant_id}/machines/rquery` | Query and get ESP machines across regions (v3 |
| GET | `/v3.2/api/tenants/{tenant_id}/prismasase_connections/configs` | Get a specific SASE connection config (v3 |
| POST | `/v3.2/api/tenants/{tenant_id}/prismasase_connections/configs` | Create a new SASE connection config (v3 |
| PUT | `/v3.2/api/tenants/{tenant_id}/prismasase_connections/configs` | Update the SASE connection config (v3 |
| DELETE | `/v3.2/api/tenants/{tenant_id}/prismasase_connections/configs` | Delete existing SASE connection config (v3 |
| GET | `/v3.2/api/tenants/{tenant_id}/sites/{site_id}/lannetworks` | Get LAN networks (v3 |
| POST | `/v3.2/api/tenants/{tenant_id}/sites/{site_id}/lannetworks` | Create a new LAN (v3 |
| POST | `/v3.2/api/tenants/{tenant_id}/sites/{site_id}/lannetworks/query` | Query LAN networks that match query params (v3 |
| GET | `/v3.2/api/tenants/{tenant_id}/sites/{site_id}/lannetworks/{lannetwork_id}` | Get LAN network (v3 |
| PUT | `/v3.2/api/tenants/{tenant_id}/sites/{site_id}/lannetworks/{lannetwork_id}` | Update an existing LAN (v3 |
| DELETE | `/v3.2/api/tenants/{tenant_id}/sites/{site_id}/lannetworks/{lannetwork_id}` | Delete an existing LAN (v3 |
| GET | `/v3.3/api/tenants/{tenant_id}/idps` | Get all idps (v3 |
| POST | `/v3.3/api/tenants/{tenant_id}/idps` | Create idp (v3 |
| GET | `/v3.3/api/tenants/{tenant_id}/idps/{idp_id}` | Get idp (v3 |
| PUT | `/v3.3/api/tenants/{tenant_id}/idps/{idp_id}` | Update sso (v3 |
| DELETE | `/v3.3/api/tenants/{tenant_id}/idps/{idp_id}` | Delete idp (v3 |
| POST | `/v3.3/api/tenants/{tenant_id}/lannetworks/query` | Query db for Site LAN networks that match query parameters (v3 |
| GET | `/v3.3/api/tenants/{tenant_id}/sites/{site_id}/lannetworks` | Get LAN networks (v3 |
| POST | `/v3.3/api/tenants/{tenant_id}/sites/{site_id}/lannetworks` | Create a new LAN (v3 |
| POST | `/v3.3/api/tenants/{tenant_id}/sites/{site_id}/lannetworks/query` | Query LAN networks that match query params (v3 |
| GET | `/v3.3/api/tenants/{tenant_id}/sites/{site_id}/lannetworks/{lannetwork_id}` | Get LAN network (v3 |
| PUT | `/v3.3/api/tenants/{tenant_id}/sites/{site_id}/lannetworks/{lannetwork_id}` | Update an existing LAN (v3 |
| DELETE | `/v3.3/api/tenants/{tenant_id}/sites/{site_id}/lannetworks/{lannetwork_id}` | Delete an existing LAN (v3 |
| POST | `/v3.4/api/tenants/{tenant_id}/anynetlinks` | Create anynet link (v3 |
| GET | `/v3.4/api/tenants/{tenant_id}/anynetlinks/{anynet_id}` | GET anynet link (v3 |
| PUT | `/v3.4/api/tenants/{tenant_id}/anynetlinks/{anynet_id}` | Update anynet link (v3 |
| DELETE | `/v3.4/api/tenants/{tenant_id}/anynetlinks/{anynet_id}` | Delete anynet link (v3 |
| POST | `/v3.5/api/tenants/{tenant_id}/topology` | Query topology (v3 |
| POST | `/v3.6/api/tenants/{tenant_id}/topology` | Query topology (v3 |
| POST | `/v3.7/api/tenants/{tenant_id}/events/query` | EventsQueryAPI (v3 |
| GET | `/v3.8/api/tenants/{tenant_id}/elementmodels` | Get all element models (v3 |
| GET | `/v3.8/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/interfaces/{interface_id}/status` | Get interface status (v3 |
| GET | `/v3.9/api/tenants/{tenant_id}/elementmodels` | Get all element models (v3 |
| GET | `/v3.9/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/interfaces/{interface_id}/status` | Get interface status (v3 |
| POST | `/v4.0/api/tenants/{tenant_id}/anynetlinks` | Create anynet link (v4 |
| POST | `/v4.0/api/tenants/{tenant_id}/anynetlinks/query` | Query Anynet Links (v4 |
| GET | `/v4.0/api/tenants/{tenant_id}/anynetlinks/{anynet_id}` | GET anynet link (v4 |
| PUT | `/v4.0/api/tenants/{tenant_id}/anynetlinks/{anynet_id}` | Update anynet link (v4 |
| DELETE | `/v4.0/api/tenants/{tenant_id}/anynetlinks/{anynet_id}` | Delete anynet link (v4 |
| POST | `/v4.0/api/tenants/{tenant_id}/events/query` | EventsQueryAPI (v4 |
| POST | `/v4.0/api/tenants/{tenant_id}/hubclusters/query` | Query hub clusters (v4 |
| POST | `/v4.0/api/tenants/{tenant_id}/sites/{ep1_site_id}/anynetlinks/bulkoperations` | Create anynet link in Bulk (v4 |
| GET | `/v4.0/api/tenants/{tenant_id}/sites/{site_id}/hubclusters` | Get all hub clusters (v4 |
| POST | `/v4.0/api/tenants/{tenant_id}/sites/{site_id}/hubclusters` | Creates a new hub cluster (v4 |
| GET | `/v4.0/api/tenants/{tenant_id}/sites/{site_id}/hubclusters/{hub_cluster_id}` | Get specific hub cluster (v4 |
| PUT | `/v4.0/api/tenants/{tenant_id}/sites/{site_id}/hubclusters/{hub_cluster_id}` | Update hub cluster (v4 |
| DELETE | `/v4.0/api/tenants/{tenant_id}/sites/{site_id}/hubclusters/{hub_cluster_id}` | Delete hub cluster (v4 |
| POST | `/v4.0/api/tenants/{tenant_id}/sites/{site_id}/hubclusters/{hub_cluster_id}/operations` | Operations hub cluster api (v4 |
| GET | `/v4.0/api/tenants/{tenant_id}/sites/{site_id}/hubclusters/{hubcluster_id}/status` | Get hub cluster status (v4 |
| GET | `/v4.12/api/tenants/{tenant_id}/sites` | Get all sites of a tenant (v4 |
| POST | `/v4.12/api/tenants/{tenant_id}/sites` | Create a site (v4 |
| POST | `/v4.12/api/tenants/{tenant_id}/sites/query` | Queries db for limit number of sites that match query params |
| GET | `/v4.12/api/tenants/{tenant_id}/sites/{site_id}` | Get Site of a tenant by tenant ID and site id (v4 |
| PUT | `/v4.12/api/tenants/{tenant_id}/sites/{site_id}` | Update an existing site (v4 |
| DELETE | `/v4.12/api/tenants/{tenant_id}/sites/{site_id}` | Delete a site (v4 |
| GET | `/v4.13/api/tenants/{tenant_id}/sites` | Get all sites of a tenant (v4 |
| POST | `/v4.13/api/tenants/{tenant_id}/sites` | Create a site (v4 |
| POST | `/v4.13/api/tenants/{tenant_id}/sites/query` | Queries db for limit number of sites that match query params |
| GET | `/v4.13/api/tenants/{tenant_id}/sites/{site_id}` | Get Site of a tenant by tenant ID and site id (v4 |
| PUT | `/v4.13/api/tenants/{tenant_id}/sites/{site_id}` | Update an existing site (v4 |
| DELETE | `/v4.13/api/tenants/{tenant_id}/sites/{site_id}` | Delete a site (v4 |
| POST | `/v4.20/api/tenants/{tenant_id}/interfaces/query` | Queries db for limit number of interfaces that match query params |
| GET | `/v4.20/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/interfaces` | Get all Interfaces (v4 |
| POST | `/v4.20/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/interfaces` | Create a Interface (v4 |
| GET | `/v4.20/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/interfaces/{interface_id}` | Get Interface (v4 |
| PUT | `/v4.20/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/interfaces/{interface_id}` | Update an Interface (v4 |
| DELETE | `/v4.20/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/interfaces/{interface_id}` | Delete a Interface (v4 |
| POST | `/v4.21/api/tenants/{tenant_id}/interfaces/query` | Queries db for limit number of interfaces that match query params |
| GET | `/v4.21/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/interfaces` | Get all Interfaces (v4 |
| POST | `/v4.21/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/interfaces` | Create a Interface (v4 |
| GET | `/v4.21/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/interfaces/{interface_id}` | Get Interface (v4 |
| PUT | `/v4.21/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/interfaces/{interface_id}` | Update an Interface (v4 |
| DELETE | `/v4.21/api/tenants/{tenant_id}/sites/{site_id}/elements/{element_id}/interfaces/{interface_id}` | Delete a Interface (v4 |

</details>

See [SD-WAN Legacy APIs](/sdwan/api/legacy/) for full details.

---

### Prisma SASE — SD-WAN Unified (New)

These APIs are used for managing Prisma SD-WAN configuration.

<details><summary>View endpoints (1559)</summary>

| Method | Endpoint | Description |
| ------ | -------- | ----------- |
| GET | `/sdwan/monitor/reports/v2.0/api/reports` | Get report file (v2 |
| POST | `/sdwan/monitor/reports/v2.0/api/reports/query` | Get report file (v2 |
| GET | `/sdwan/monitor/reports/v2.0/api/reportsdir` | Get files and folders in specified folder (v2 |
| POST | `/sdwan/monitor/reports/v2.0/api/reportsdir/query` | Get files and folders in specified folder (v2 |
| GET | `/sdwan/monitor/reports/v2.0/api/reportsurl` | Get download URL for report file (v2 |
| POST | `/sdwan/monitor/v2.0/api/monitor/aaa_client_metrics` | Radius client metrics (v2 |
| GET | `/sdwan/monitor/v2.0/api/monitor/aaa_metrics` | Returns radius metrics schema for Version 2 |
| POST | `/sdwan/monitor/v2.0/api/monitor/aaa_metrics` | Radius metrics (v2 |
| POST | `/sdwan/monitor/v2.0/api/monitor/aaa_metrics/topn` | Radius metrics Top N (v2 |
| GET | `/sdwan/monitor/v2.0/api/monitor/agg_bw_stats` | Get Bandwidth Schema (v2 |
| POST | `/sdwan/monitor/v2.0/api/monitor/agg_bw_stats` | Query Bandwidth Stats (v2 |
| POST | `/sdwan/monitor/v2.0/api/monitor/aggregatebandwidth/query` | Get aggregate bandwidth statistics (v2 |
| POST | `/sdwan/monitor/v2.0/api/monitor/aggregates/application/qos` | Query Application QOS Aggregates (v2 |
| POST | `/sdwan/monitor/v2.0/api/monitor/aggregates/bandwidth` | Aggregate Bandwidth API (v2 |
| POST | `/sdwan/monitor/v2.0/api/monitor/aggregates/multicast/mroute` | Query Multicast statistics (v2 |
| POST | `/sdwan/monitor/v2.0/api/monitor/aggregates/multicast/wan_neighbor` | Query WAN Neighbor statistics (v2 |
| GET | `/sdwan/monitor/v2.0/api/monitor/aiops/aggregates` | Get site or path level aggregated statistics (v2 |
| POST | `/sdwan/monitor/v2.0/api/monitor/aiops/aggregates` | Query and get site or path level aggregated statistics (v2 |
| GET | `/sdwan/monitor/v2.0/api/monitor/aiops/health` | Get Healthscore parameters (v2 |
| POST | `/sdwan/monitor/v2.0/api/monitor/aiops/health` | Healthscore metrics (v2 |
| GET | `/sdwan/monitor/v2.0/api/monitor/aiops/object_stats` | Get App object statistics (v2 |
| POST | `/sdwan/monitor/v2.0/api/monitor/aiops/object_stats` | Query and get App object statistics (v2 |
| POST | `/sdwan/monitor/v2.0/api/monitor/app_acceleration` | Query App Acceleration details (v2 |
| POST | `/sdwan/monitor/v2.0/api/monitor/application/qos_metrics` | Query Time series Application QOS metrics (v2 |
| GET | `/sdwan/monitor/v2.0/api/monitor/application/qos_metrics/{application_name}` | Get details of Application Qos metrics (v2 |
| POST | `/sdwan/monitor/v2.0/api/monitor/application/users` | Query Application users (v2 |
| POST | `/sdwan/monitor/v2.0/api/monitor/applicationstats/query` | Get application statistics (v2 |
| POST | `/sdwan/monitor/v2.0/api/monitor/applicationsummary/query` | Get application summary statistics (v2 |
| GET | `/sdwan/monitor/v2.0/api/monitor/cellular_metrics` | Returns cellular metrics schema for Version 2 |
| POST | `/sdwan/monitor/v2.0/api/monitor/cellular_metrics` | Cellular metrics for Version 2 |
| POST | `/sdwan/monitor/v2.0/api/monitor/cellular_metrics/topn` | Cellular metrics Top N (v2 |
| POST | `/sdwan/monitor/v2.0/api/monitor/insights` | Insights API (v2 |
| POST | `/sdwan/monitor/v2.0/api/monitor/insightslist` | Insights List API (v2 |
| POST | `/sdwan/monitor/v2.0/api/monitor/lqm_point_metrics` | LQM Point metrics (v2 |
| POST | `/sdwan/monitor/v2.0/api/monitor/metrics/probes` | Query and get probe monitor metrics (v2 |
| GET | `/sdwan/monitor/v2.0/api/monitor/metrics/probes/{mtype}` | Get details of probe monitor metrics (v2 |
| POST | `/sdwan/monitor/v2.0/api/monitor/network_point_metrics` | Network Point Metrics BandwidthUsage (v2 |
| POST | `/sdwan/monitor/v2.0/api/monitor/network_point_metrics_bw` | Network Point Metrics BandwidthUsage (v2 |
| POST | `/sdwan/monitor/v2.0/api/monitor/network_point_metrics_hs` | Network Point Metrics HealthScore (v2 |
| POST | `/sdwan/monitor/v2.0/api/monitor/probe_point_metrics` | Probe Point metrics (v2 |
| GET | `/sdwan/monitor/v2.0/api/monitor/qos_metrics` | Get details of Qos metrics (v2 |
| POST | `/sdwan/monitor/v2.0/api/monitor/qos_metrics` | Query Qos metrics (v2 |
| POST | `/sdwan/monitor/v2.0/api/monitor/sys_metrics/topn` | Sysmetrics Top N (v2 |
| POST | `/sdwan/monitor/v2.0/api/monitor/sys_point_metrics` | Sys Point metrics (v2 |
| POST | `/sdwan/monitor/v2.0/api/monitor/topn_traffic_vol/query` | Top N Traffic Volume Stats (v2 |
| POST | `/sdwan/monitor/v2.0/api/monitor/traffic_risk_exposure` | Traffic Risk Exposure API (v2 |
| POST | `/sdwan/monitor/v2.1/api/monitor/aggregates/healthscore` | Aggregate HealthScore (v2 |
| GET | `/sdwan/monitor/v2.1/api/monitor/aiops/aggregates` | Get site or path level aggregated statistics (v2 |
| POST | `/sdwan/monitor/v2.1/api/monitor/aiops/aggregates` | Query and get site or path level aggregated statistics (v2 |
| GET | `/sdwan/monitor/v2.1/api/monitor/aiops/object_stats` | Get App object statistics (v2 |
| POST | `/sdwan/monitor/v2.1/api/monitor/aiops/object_stats` | Query and get App object statistics (v2 |
| POST | `/sdwan/monitor/v2.1/api/monitor/cellular_metrics` | Cellular metrics for Version 2 |
| POST | `/sdwan/monitor/v2.1/api/monitor/sys_metrics/topn` | Sysmetrics Top N V2 |
| GET | `/sdwan/monitor/v2.4/api/monitor/sys_metrics` | Returns sysmetrics schema for Version 2 |
| POST | `/sdwan/monitor/v2.4/api/monitor/sys_metrics` | System metrics for Version 2 |
| GET | `/sdwan/monitor/v2.5/api/monitor/metrics/{mtype}` | Get details of monitor metrics (v2 |
| POST | `/sdwan/monitor/v2.6/api/monitor/metrics` | Query and get monitor metrics (v2 |
| GET | `/sdwan/monitor/v2.6/api/monitor/metrics/{mtype}` | Get details of monitor metrics (v2 |
| GET | `/sdwan/monitor/v2.6/api/monitor/object_stats` | Get name and description of all object statistics (v2 |
| POST | `/sdwan/monitor/v2.6/api/monitor/object_stats` | Query and get object statistics (v2 |
| POST | `/sdwan/monitor/v2.7/api/monitor/metrics` | Query and get monitor metrics (v2 |
| GET | `/sdwan/monitor/v2.7/api/monitor/object_stats` | Get name and description of all object statistics (v2 |
| POST | `/sdwan/monitor/v2.7/api/monitor/object_stats` | Query and get object statistics (v2 |
| GET | `/sdwan/monitor/v3.0/api/monitor/aggregates` | Supported App stats Aggregates (v3 |
| POST | `/sdwan/monitor/v3.0/api/monitor/aggregates` | Aggregate App stats (v3 |
| POST | `/sdwan/monitor/v3.0/api/monitor/distributions/{metric_name}` | LQM Point metrics distribution (v3 |
| GET | `/sdwan/monitor/v3.0/api/monitor/sys_metrics` | Returns sysmetrics schema for Version 3 |
| POST | `/sdwan/monitor/v3.0/api/monitor/sys_metrics` | System metrics for Version 3 |
| POST | `/sdwan/monitor/v3.0/api/monitor/topn` | Top N (v3 |
| POST | `/sdwan/monitor/v3.1/api/monitor/topn` | Top N (v3 |
| POST | `/sdwan/monitor/v3.12/api/monitor/flows` | Flows (v3 |
| POST | `/sdwan/monitor/v3.13/api/monitor/flows` | Flows (v3 |
| POST | `/sdwan/v2.0/api/accounts/password/change` | Allows one to change password (v2 |
| POST | `/sdwan/v2.0/api/accounts/password/reset` | Rest operator password (v2 |
| POST | `/sdwan/v2.0/api/accounts/verify` | Verify email after signup (v2 |
| POST | `/sdwan/v2.0/api/activeuserips/query` | Query active user mappings of tenant (v2 |
| GET | `/sdwan/v2.0/api/api_versions` | Get basic set of available API versions (v2 |
| GET | `/sdwan/v2.0/api/apnprofiles` | Get all APN Profiles (v2 |
| POST | `/sdwan/v2.0/api/apnprofiles` | Create an APN Profile (v2 |
| POST | `/sdwan/v2.0/api/apnprofiles/query` | Queries db for limit number of apn profiles that match query params |
| GET | `/sdwan/v2.0/api/apnprofiles/{apnprofile_id}` | Get APN Profile (v2 |
| PUT | `/sdwan/v2.0/api/apnprofiles/{apnprofile_id}` | Update an APN Profile (v2 |
| DELETE | `/sdwan/v2.0/api/apnprofiles/{apnprofile_id}` | Delete an APN Profile (v2 |
| GET | `/sdwan/v2.0/api/appdefs_version/{vid}` | Get system application definitions (v2 |
| PUT | `/sdwan/v2.0/api/appdefs_version/{vid}` | Change standard apps version (v2 |
| GET | `/sdwan/v2.0/api/auditlog` | Get audit logs for given tenant (v2 |
| POST | `/sdwan/v2.0/api/auditlog/query` | Get audit logs for given tenant as per specified query filters (v2 |
| GET | `/sdwan/v2.0/api/auditlog/{auditlog_id}` | Get audit logs for given tenant and audit log id (v2 |
| GET | `/sdwan/v2.0/api/base_permissions` | Get a list of tenant base permissions (v2 |
| GET | `/sdwan/v2.0/api/base_roles` | Get a list of tenant base roles (v2 |
| POST | `/sdwan/v2.0/api/bgppeers/status/query` | Queries the BGP Peers Status (v2 |
| POST | `/sdwan/v2.0/api/bulkconfigurations/sitetemplates` | Create site profile (v2 |
| POST | `/sdwan/v2.0/api/bulkconfigurations/sitetemplates/deployments/query` | Get all site profile (v2 |
| POST | `/sdwan/v2.0/api/bulkconfigurations/sitetemplates/query` | Get all site profile (v2 |
| GET | `/sdwan/v2.0/api/bulkconfigurations/sitetemplates/{site_template_id}` | Get site profile (v2 |
| PUT | `/sdwan/v2.0/api/bulkconfigurations/sitetemplates/{site_template_id}` | update site profile (v2 |
| DELETE | `/sdwan/v2.0/api/bulkconfigurations/sitetemplates/{site_template_id}` | delete site profile (v2 |
| POST | `/sdwan/v2.0/api/bulkconfigurations/sitetemplates/{site_template_id}/clone` | Clone Site Profile (v2 |
| POST | `/sdwan/v2.0/api/bulkconfigurations/sitetemplates/{site_template_id}/deployments` | Deploy site (v2 |
| GET | `/sdwan/v2.0/api/bulkconfigurations/sitetemplates/{site_template_id}/deployments/{deployment_id}` | Deployment detail of a site (v2 |
| DELETE | `/sdwan/v2.0/api/bulkconfigurations/sitetemplates/{site_template_id}/deployments/{deployment_id}` | Delete a deployment (v2 |
| GET | `/sdwan/v2.0/api/bulkconfigurations/sitetemplates/{site_template_id}/deployments/{deployment_id}/status` | Deployment Status of a site (v2 |
| GET | `/sdwan/v2.0/api/bulkconfigurations/sitetemplates/{site_template_id}/status` | Status of profile (v2 |
| POST | `/sdwan/v2.0/api/cellular_module_firmware/status/query` | Query the cellular module firmware upgrade status of all tenant elements (v2 |
| GET | `/sdwan/v2.0/api/cellular_module_images` | Get existing element cellular module images (v2 |
| GET | `/sdwan/v2.0/api/cellular_module_images/{image_id}` | Get information about a element cellular module image (v2 |
| POST | `/sdwan/v2.0/api/cellular_module_revoked_images` | Create a Revoked Cellular Image (v2 |
| POST | `/sdwan/v2.0/api/cellular_modules/query` | Queries db for limit number of cellular modules that match query params |
| GET | `/sdwan/v2.0/api/certificates` | Get all tenant certificates V2 |
| POST | `/sdwan/v2.0/api/certificates` | Create or import new certificate v2 |
| GET | `/sdwan/v2.0/api/certificates/revoked` | Retrieve all revoked CICs for a tenant (v2 |
| GET | `/sdwan/v2.0/api/certificates/{certificate_id}` | Get a specific certificate of tenant v2 |
| PUT | `/sdwan/v2.0/api/certificates/{certificate_id}` | Update certificate v2 |
| DELETE | `/sdwan/v2.0/api/certificates/{certificate_id}` | Delete a certificate of tenant v2 |
| GET | `/sdwan/v2.0/api/clients` | Get esp tenant clients details for tenant id (v2 |
| POST | `/sdwan/v2.0/api/clients/query` | Get esp tenant clients details for tenant id (v2 |
| GET | `/sdwan/v2.0/api/clients/{client_id}/base_roles` | Get a list of client base roles (v2 |
| POST | `/sdwan/v2.0/api/clients/{client_id}/login` | Login api for esp client (v2 |
| GET | `/sdwan/v2.0/api/clients/{client_id}/roles` | Get a list of client custom roles (v2 |
| GET | `/sdwan/v2.0/api/clients/{client_id}/roles/{role_id}` | Get a client custom role (v2 |
| GET | `/sdwan/v2.0/api/cuid/status` | Get Cuid Status |
| POST | `/sdwan/v2.0/api/demsiteconfigs/query` | Queries db for Dem site config that match query params |
| POST | `/sdwan/v2.0/api/demstatus/query` | Query ADEM status (v2 |
| POST | `/sdwan/v2.0/api/deviceidconfigs/query` | Get device id profiles (v2 |
| GET | `/sdwan/v2.0/api/deviceidprofiles` | Get device id profiles (v2 |
| POST | `/sdwan/v2.0/api/deviceidprofiles` | Create device id profile (v2 |
| POST | `/sdwan/v2.0/api/deviceidprofiles/{deviceid_profile_id}/operations` | Associate device id profile in bulk (v2 |
| GET | `/sdwan/v2.0/api/deviceidprofiles/{profile_id}` | Get device id profile (v2 |
| PUT | `/sdwan/v2.0/api/deviceidprofiles/{profile_id}` | Update device Id profile configurations (v2 |
| DELETE | `/sdwan/v2.0/api/deviceidprofiles/{profile_id}` | Delete device Id profile configuration (v2 |
| GET | `/sdwan/v2.0/api/directoryservices` | Get directory service details of tenant (v2 |
| POST | `/sdwan/v2.0/api/directoryservices` | Create Directory Service (v2 |
| POST | `/sdwan/v2.0/api/directoryservices/deltasync` | Force delta sync |
| GET | `/sdwan/v2.0/api/directoryservices/status` | Get Domain Status |
| POST | `/sdwan/v2.0/api/directoryservices/sync` | Force full sync |
| PUT | `/sdwan/v2.0/api/directoryservices/{directory_service_id}` | Update Directory Service (v2 |
| DELETE | `/sdwan/v2.0/api/directoryservices/{directory_service_id}` | Delete Directory Service (v2 |
| GET | `/sdwan/v2.0/api/directoryservices/{directory_service_id}/domainstatus/{domain_status_id}` | Get DomainStatus By Domain And Type |
| GET | `/sdwan/v2.0/api/directoryusergroups` | Get users or groups of tenant (v2 |
| POST | `/sdwan/v2.0/api/directoryusergroups/query` | Query users or groups |
| GET | `/sdwan/v2.0/api/directoryusergroups/{user_group_id}` | Get a specific user or group of tenant (v2 |
| GET | `/sdwan/v2.0/api/directoryusers` | Get users of tenant (v2 |
| POST | `/sdwan/v2.0/api/directoryusers/query` | Query users |
| GET | `/sdwan/v2.0/api/directoryusers/{user_id}` | Get a specific user or of tenant (v2 |
| GET | `/sdwan/v2.0/api/dnssecuritycategories` | Get all the DNSCategories that are supported, this is a global resource (v2 |
| GET | `/sdwan/v2.0/api/dnssecuritycategories/{dns_category_id}` | Get specific DNSCategory that are supported, this is a global resource (v2 |
| GET | `/sdwan/v2.0/api/dnssecurityprofiles` | Get all DNSSec profiles for a tenant (v2 |
| GET | `/sdwan/v2.0/api/dnssecurityprofiles/{profile_id}` | Get specific DNSSec profile for a tenant based on ID (v2 |
| GET | `/sdwan/v2.0/api/dnsserviceprofiles` | Read all DNS service profiles (v2 |
| POST | `/sdwan/v2.0/api/dnsserviceprofiles` | Create a new DNS service profile (v2 |
| POST | `/sdwan/v2.0/api/dnsserviceprofiles/query` | Query DNS service profile based on parameters (v2 |
| GET | `/sdwan/v2.0/api/dnsserviceprofiles/{dnsservice_role_id}` | Get a DNS service profile (v2 |
| PUT | `/sdwan/v2.0/api/dnsserviceprofiles/{dnsservice_role_id}` | Update a DNS service profile (v2 |
| DELETE | `/sdwan/v2.0/api/dnsserviceprofiles/{dnsservice_role_id}` | Delete a DNS service profile (v2 |
| GET | `/sdwan/v2.0/api/dnsserviceroles` | Read all DNS service roles (v2 |
| POST | `/sdwan/v2.0/api/dnsserviceroles` | Create a new DNS service role (v2 |
| POST | `/sdwan/v2.0/api/dnsserviceroles/query` | Query DNS service role based on parameters (v2 |
| GET | `/sdwan/v2.0/api/dnsserviceroles/{dnsservice_role_id}` | Get a DNS service role (v2 |
| PUT | `/sdwan/v2.0/api/dnsserviceroles/{dnsservice_role_id}` | Update a DNS service role (v2 |
| DELETE | `/sdwan/v2.0/api/dnsserviceroles/{dnsservice_role_id}` | Delete a DNS service role (v2 |
| POST | `/sdwan/v2.0/api/dnsservices/query` | Query DNS service config based on parameters (v2 |
| GET | `/sdwan/v2.0/api/elementpassageconfigs` | Get all element passage config from NB (v2 |
| POST | `/sdwan/v2.0/api/elements/bulk_config_state/query` | Get element config/state info for queried elements from NB (v2 |
| POST | `/sdwan/v2.0/api/elements/correlationevents/query` | Query element correlation events |
| POST | `/sdwan/v2.0/api/elements/software/state/query` | Query software state for all tenants elements (v2 |
| GET | `/sdwan/v2.0/api/elements/{element_id}/cellular_modules` | Get all cellular modules (v2 |
| GET | `/sdwan/v2.0/api/elements/{element_id}/cellular_modules/{cellular_module_id}` | Get cellular module (v2 |
| PUT | `/sdwan/v2.0/api/elements/{element_id}/cellular_modules/{cellular_module_id}` | Update cellular module (v2 |
| GET | `/sdwan/v2.0/api/elements/{element_id}/cellular_modules/{cellular_module_id}/firmware` | Get cellular module firmware configuration (v2 |
| PUT | `/sdwan/v2.0/api/elements/{element_id}/cellular_modules/{cellular_module_id}/firmware` | Update cellular module firmware configuration (v2 |
| GET | `/sdwan/v2.0/api/elements/{element_id}/cellular_modules/{cellular_module_id}/firmware/status` | Get cellular module firmware configuration status (v2 |
| GET | `/sdwan/v2.0/api/elements/{element_id}/cellular_modules/{cellular_module_id}/sim_security` | Get all cellular modules sim security info (v2 |
| GET | `/sdwan/v2.0/api/elements/{element_id}/cellular_modules/{cellular_module_id}/sim_security/{sim_security_id}` | Get cellular module sim security info (v2 |
| PUT | `/sdwan/v2.0/api/elements/{element_id}/cellular_modules/{cellular_module_id}/sim_security/{sim_security_id}` | Update cellular module (v2 |
| GET | `/sdwan/v2.0/api/elements/{element_id}/cellular_modules/{cellular_module_id}/status` | Get cellular module status (v2 |
| POST | `/sdwan/v2.0/api/elements/{element_id}/certificate_operations` | Start CIC renewal process for an element device (v2 |
| POST | `/sdwan/v2.0/api/elements/{element_id}/diagnostic_operations` | Execute a diagnostic operation on an element (v2 |
| GET | `/sdwan/v2.0/api/elements/{element_id}/elementaccessstates` | Get specific element's Access State (v2 |
| GET | `/sdwan/v2.0/api/elements/{element_id}/elementpassageconfigs` | Get element passage configuration from NB (v2 |
| DELETE | `/sdwan/v2.0/api/elements/{element_id}/elementpassageconfigs/{passage_config_id}` | Deletes element passage configuration from NB (v2 |
| GET | `/sdwan/v2.0/api/elements/{element_id}/hardwarebypass` | Get a list of all the hardware bypasses in element (v2 |
| GET | `/sdwan/v2.0/api/elements/{element_id}/interface_authentication/status` | Get all interface authentication status for an element (v2 |
| GET | `/sdwan/v2.0/api/elements/{element_id}/lldp_neighbors/status` | Get all lldp neighbors status for an element (v2 |
| GET | `/sdwan/v2.0/api/elements/{element_id}/mac_addresses/status` | Get mac addresses status for a tenant (v2 |
| GET | `/sdwan/v2.0/api/elements/{element_id}/ntp` | Get all element NTP (v2 |
| GET | `/sdwan/v2.0/api/elements/{element_id}/ntp/{ntp_id}` | Get specific element NTP (v2 |
| PUT | `/sdwan/v2.0/api/elements/{element_id}/ntp/{ntp_id}` | Update an existing element NTP |
| GET | `/sdwan/v2.0/api/elements/{element_id}/ntp/{ntp_id}/status` | Get specific element NTP (v2 |
| POST | `/sdwan/v2.0/api/elements/{element_id}/operations` | Handle operations on element |
| POST | `/sdwan/v2.0/api/elements/{element_id}/otpaccess` | Verify Challenge phrase and generate response phrase (v2 |
| GET | `/sdwan/v2.0/api/elements/{element_id}/passages` | Get element passages from NB (v2 |
| GET | `/sdwan/v2.0/api/elements/{element_id}/passages/{passage_id}` | Get passage from NB (v2 |
| DELETE | `/sdwan/v2.0/api/elements/{element_id}/passages/{passage_id}` | Delete passage from NB (v2 |
| GET | `/sdwan/v2.0/api/elements/{element_id}/radii` | Get all radius configuration of an element in a tenant (v2 |
| POST | `/sdwan/v2.0/api/elements/{element_id}/radii` | Used to create element radius (v2 |
| GET | `/sdwan/v2.0/api/elements/{element_id}/radii/{radius_id}` | Get radius configuration of a element (v2 |
| PUT | `/sdwan/v2.0/api/elements/{element_id}/radii/{radius_id}` | Used for element radius configuration updates (v2 |
| DELETE | `/sdwan/v2.0/api/elements/{element_id}/radii/{radius_id}` | Delete radius configuration in an element (v2 |
| GET | `/sdwan/v2.0/api/elements/{element_id}/radii/{radius_id}/status` | Get specific radius configuration status for a radius config corresponding to a tenant and element (v2 |
| GET | `/sdwan/v2.0/api/elements/{element_id}/software/state` | Get the software upgrade configuration of an element (v2 |
| PUT | `/sdwan/v2.0/api/elements/{element_id}/software/state` | Upgrade an element (v2 |
| GET | `/sdwan/v2.0/api/elements/{element_id}/software/status` | Get image status (v2 |
| GET | `/sdwan/v2.0/api/elements/{element_id}/state` | Get element state (v2 |
| PUT | `/sdwan/v2.0/api/elements/{element_id}/state` | Update element state (v2 |
| POST | `/sdwan/v2.0/api/elements/{element_id}/support_operations` | Create a new System report using support_operations API (v2 |
| DELETE | `/sdwan/v2.0/api/elements/{element_id}/toolkitsessions/{session_id}` | Delete Active Passage (v2 |
| GET | `/sdwan/v2.0/api/elements/{element_id}/ws/toolkitsessions` | Open an interactive WebSocket terminal session to an ION element (v2 |
| POST | `/sdwan/v2.0/api/elementsecurityzones/query` | Query element security zones |
| POST | `/sdwan/v2.0/api/elementshells/query` | Queries db for limit number of element shells that match query params |
| GET | `/sdwan/v2.0/api/elementsystemlimitprofiles` | Get All Element System Limit Profiles (v2 |
| POST | `/sdwan/v2.0/api/elementsystemlimitprofiles` | Create a new Element System Limit Profile (v2 |
| POST | `/sdwan/v2.0/api/elementsystemlimitprofiles/query` | Query Element System Limit Profiles (v2 |
| GET | `/sdwan/v2.0/api/elementsystemlimitprofiles/{element_system_limit_profile_id}` | Get Element System Limit Profile (v2 |
| PUT | `/sdwan/v2.0/api/elementsystemlimitprofiles/{element_system_limit_profile_id}` | Update Element System Limit Profile (v2 |
| DELETE | `/sdwan/v2.0/api/elementsystemlimitprofiles/{element_system_limit_profile_id}` | Delete Element System Limit Profile (v2 |
| GET | `/sdwan/v2.0/api/elementusers` | Get all element User (v2 |
| POST | `/sdwan/v2.0/api/elementusers` | Create Element User (v2 |
| GET | `/sdwan/v2.0/api/elementusers/{user_id}` | Get specific element User (v2 |
| PUT | `/sdwan/v2.0/api/elementusers/{user_id}` | Update an existing element user |
| DELETE | `/sdwan/v2.0/api/elementusers/{user_id}` | Delete element user (v2 |
| GET | `/sdwan/v2.0/api/elementusers/{user_id}/access` | Get all accesses for a particular user (v2 |
| POST | `/sdwan/v2.0/api/elementusers/{user_id}/access` | Grant Specific role to Element user on specific element (v2 |
| GET | `/sdwan/v2.0/api/elementusers/{user_id}/access/{access_id}` | Get specific element User access (v2 |
| PUT | `/sdwan/v2.0/api/elementusers/{user_id}/access/{access_id}` | Update an existing element user access |
| DELETE | `/sdwan/v2.0/api/elementusers/{user_id}/access/{access_id}` | Delete element user Access (v2 |
| GET | `/sdwan/v2.0/api/elementusers/{user_id}/password` | Get element user password (v2 |
| GET | `/sdwan/v2.0/api/enterpriseprefixset` | GET the tenant enterprise prefix set (v2 |
| PUT | `/sdwan/v2.0/api/enterpriseprefixset` | Update the tenant enterprise prefix set (v2 |
| GET | `/sdwan/v2.0/api/entities/{element_id}/certificates` | Retrieve all CICs for a particular element (v2 |
| GET | `/sdwan/v2.0/api/esp` | Get esp tenant details for tenant id (v2 |
| GET | `/sdwan/v2.0/api/eventcodes` | EventCodesAPI (v2 |
| POST | `/sdwan/v2.0/api/eventcorrelationpolicyrules/query` | Queries db for limit number of event correlation policyrules that match query params |
| GET | `/sdwan/v2.0/api/eventcorrelationpolicysets` | Get all event correlation policysets (v2 |
| POST | `/sdwan/v2.0/api/eventcorrelationpolicysets` | Queries db for limit number of event correlation policysets that match query params |
| POST | `/sdwan/v2.0/api/eventcorrelationpolicysets/query` | Queries db for limit number of event correlation policysets that match query params |
| GET | `/sdwan/v2.0/api/eventcorrelationpolicysets/{policy_set_id}` | Get event correlation policyset (v2 |
| PUT | `/sdwan/v2.0/api/eventcorrelationpolicysets/{policy_set_id}` | Update event correlation policyset configuration (v2 |
| DELETE | `/sdwan/v2.0/api/eventcorrelationpolicysets/{policy_set_id}` | Delete specific event correlation policyset (v2 |
| GET | `/sdwan/v2.0/api/eventcorrelationpolicysets/{policy_set_id}/eventcorrelationpolicyrules` | Get all event correlation policyrules (v2 |
| POST | `/sdwan/v2.0/api/eventcorrelationpolicysets/{policy_set_id}/eventcorrelationpolicyrules` | Create event correlation policyrule configuration (v2 |
| GET | `/sdwan/v2.0/api/eventcorrelationpolicysets/{policy_set_id}/eventcorrelationpolicyrules/{policy_rule_id}` | Get event correlation policy rule (v2 |
| PUT | `/sdwan/v2.0/api/eventcorrelationpolicysets/{policy_set_id}/eventcorrelationpolicyrules/{policy_rule_id}` | Update event correlation policyrule configuration (v2 |
| DELETE | `/sdwan/v2.0/api/eventcorrelationpolicysets/{policy_set_id}/eventcorrelationpolicyrules/{policy_rule_id}` | Delete specific event correlation policy rule (v2 |
| POST | `/sdwan/v2.0/api/events/operations` | EventsOperationsAPI (v2 |
| POST | `/sdwan/v2.0/api/events/summary` | EventsSummaryAPI (v2 |
| GET | `/sdwan/v2.0/api/extensions` | Get all extensions from NB (v2 |
| POST | `/sdwan/v2.0/api/extensions/query` | Queries db for limit number of tenant extensions that match the query params |
| GET | `/sdwan/v2.0/api/extensions/{extension_id}` | Get extension from NB (v2 |
| GET | `/sdwan/v2.0/api/externalcaconfigs` | Retrieve an existing CertificateAuthorityConfigDO object by tenant ID only (v2 |
| POST | `/sdwan/v2.0/api/externalcaconfigs` | Create a new certificate authority configuration (v2 |
| GET | `/sdwan/v2.0/api/externalcaconfigs/{externalcaconfig_id}` | Retrieve an existing CertificateAuthorityConfigDO object by tenant ID and ID (v2 |
| PUT | `/sdwan/v2.0/api/externalcaconfigs/{externalcaconfig_id}` | Update an existing certificate authority configuration (v2 |
| DELETE | `/sdwan/v2.0/api/externalcaconfigs/{externalcaconfig_id}` | Delete a existing CertificateAuthorityConfigDO object by tenant ID and ID (v2 |
| GET | `/sdwan/v2.0/api/globalprefixfilters` | Get global prefix filters |
| POST | `/sdwan/v2.0/api/globalprefixfilters` | Create a new global prefix filter |
| POST | `/sdwan/v2.0/api/globalprefixfilters/query` | Query DB for the list of params |
| GET | `/sdwan/v2.0/api/globalprefixfilters/{filter_id}` | Get a specific global prefix filter |
| PUT | `/sdwan/v2.0/api/globalprefixfilters/{filter_id}` | Update a new global prefix filter |
| DELETE | `/sdwan/v2.0/api/globalprefixfilters/{filter_id}` | Delete a global prefix filter |
| GET | `/sdwan/v2.0/api/hubserviceendpoints` | Get HubServiceEndpoints of a tenant (v2 |
| POST | `/sdwan/v2.0/api/incidentresources/pquery` | Query incident objects additional data |
| POST | `/sdwan/v2.0/api/incidentsettings/pquery` | Query incident objects additional data |
| POST | `/sdwan/v2.0/api/interfaces/correlationevents/query` | Query Interface correlation events |
| POST | `/sdwan/v2.0/api/interfaces/status/query` | Query interface status (v2 |
| POST | `/sdwan/v2.0/api/iotdevicemappings/query` | Query the Active Device Profiles (v2 |
| GET | `/sdwan/v2.0/api/iotdevicemappings/{mapping_id}` | Get the active ip mappings (v2 |
| GET | `/sdwan/v2.0/api/iotdictionary` | Get all the XML Ingested data (v2 |
| POST | `/sdwan/v2.0/api/iotdictionary/query` | Query the Device Dictionary (v2 |
| GET | `/sdwan/v2.0/api/iotdictionary/{device_dictionary_id}` | Get specific device dictionary (v2 |
| GET | `/sdwan/v2.0/api/iotservices` | Get the confidence score of the mappings stored in the IOT portal (v2 |
| POST | `/sdwan/v2.0/api/iotservices` | POST the confidence score of the mappings stored in the IOT portal (v2 |
| PUT | `/sdwan/v2.0/api/iotservices/{iot_service_id}` | PUT the confidence score of the mappings stored in the IOT portal (v2 |
| POST | `/sdwan/v2.0/api/ipfix/query` | Queries db for limit number of ipfix configs that match query params |
| GET | `/sdwan/v2.0/api/ipfixcollectorcontexts` | Get all IPFix collector context (v2 |
| POST | `/sdwan/v2.0/api/ipfixcollectorcontexts` | Create a IPFix Collector context (v2 |
| POST | `/sdwan/v2.0/api/ipfixcollectorcontexts/query` | Queries db for limit number of ipfix collector context that match query params |
| GET | `/sdwan/v2.0/api/ipfixcollectorcontexts/{context_id}` | Get IPFix collector context (v2 |
| PUT | `/sdwan/v2.0/api/ipfixcollectorcontexts/{context_id}` | Update a IPFix Collector context (v2 |
| DELETE | `/sdwan/v2.0/api/ipfixcollectorcontexts/{context_id}` | Delete a IPFix collector context (v2 |
| GET | `/sdwan/v2.0/api/ipfixfiltercontexts` | Get all IPFix filter context (v2 |
| POST | `/sdwan/v2.0/api/ipfixfiltercontexts` | Create a IPFix Filter context (v2 |
| POST | `/sdwan/v2.0/api/ipfixfiltercontexts/query` | Queries db for limit number of ipfix filter context that match query params |
| GET | `/sdwan/v2.0/api/ipfixfiltercontexts/{context_id}` | Get IPFix filter context (v2 |
| PUT | `/sdwan/v2.0/api/ipfixfiltercontexts/{context_id}` | Update a IPFix Filter context (v2 |
| DELETE | `/sdwan/v2.0/api/ipfixfiltercontexts/{context_id}` | Delete a IPFix filter context (v2 |
| GET | `/sdwan/v2.0/api/ipfixglobalprefixes` | Get all IPFix global prefix (v2 |
| POST | `/sdwan/v2.0/api/ipfixglobalprefixes` | Create a IPFix Global prefix (v2 |
| GET | `/sdwan/v2.0/api/ipfixglobalprefixes/{prefix_id}` | Get IPFix global prefix (v2 |
| PUT | `/sdwan/v2.0/api/ipfixglobalprefixes/{prefix_id}` | Update a IPFix Global prefix (v2 |
| DELETE | `/sdwan/v2.0/api/ipfixglobalprefixes/{prefix_id}` | Delete a IPFix global prefix (v2 |
| GET | `/sdwan/v2.0/api/ipfixlocalprefixes` | Get all IPFix local prefix (v2 |
| POST | `/sdwan/v2.0/api/ipfixlocalprefixes` | Create a IPFix local prefix (v2 |
| POST | `/sdwan/v2.0/api/ipfixlocalprefixes/query` | Queries db for limit number of ipfix site prefix association that match query (v2 |
| GET | `/sdwan/v2.0/api/ipfixlocalprefixes/{prefix_id}` | Get IPFix local prefix (v2 |
| PUT | `/sdwan/v2.0/api/ipfixlocalprefixes/{prefix_id}` | Update a IPFix local prefix (v2 |
| DELETE | `/sdwan/v2.0/api/ipfixlocalprefixes/{prefix_id}` | Delete a IPFix local prefix (v2 |
| GET | `/sdwan/v2.0/api/ipfixprofiles` | Get all IPFix Profiles (v2 |
| POST | `/sdwan/v2.0/api/ipfixprofiles` | Create a IPFix Profile (v2 |
| POST | `/sdwan/v2.0/api/ipfixprofiles/query` | Queries db for limit number of ipfix profiles that match query params |
| GET | `/sdwan/v2.0/api/ipfixprofiles/{profile_id}` | Get IPFix Profile (v2 |
| PUT | `/sdwan/v2.0/api/ipfixprofiles/{profile_id}` | Update a IPFix Profile (v2 |
| DELETE | `/sdwan/v2.0/api/ipfixprofiles/{profile_id}` | Delete IPFix Profile (v2 |
| GET | `/sdwan/v2.0/api/ipfixtemplates` | Get all IPFix templates (v2 |
| POST | `/sdwan/v2.0/api/ipfixtemplates` | Create a IPFix template (v2 |
| POST | `/sdwan/v2.0/api/ipfixtemplates/query` | Queries db for limit number of ipfix templates that match query params |
| GET | `/sdwan/v2.0/api/ipfixtemplates/{template_id}` | Get IPFix template (v2 |
| PUT | `/sdwan/v2.0/api/ipfixtemplates/{template_id}` | Update a IPFix template (v2 |
| DELETE | `/sdwan/v2.0/api/ipfixtemplates/{template_id}` | Delete a IPFix template (v2 |
| GET | `/sdwan/v2.0/api/licenses` | Get all licenses for a tenant (v2 |
| POST | `/sdwan/v2.0/api/licenses_purchase/rquery` | Query license PURCHASE data only across client tenants for MSP (v2 |
| POST | `/sdwan/v2.0/api/licenses_usage/rquery` | Query license USAGE data only across client tenants for MSP (v2 |
| GET | `/sdwan/v2.0/api/localprefixfilters` | Get local prefix filters |
| POST | `/sdwan/v2.0/api/localprefixfilters` | Create a new local prefix filter |
| POST | `/sdwan/v2.0/api/localprefixfilters/query` | Query DB for the list of params |
| GET | `/sdwan/v2.0/api/localprefixfilters/{localprefixfilter_id}` | Get a specific local prefix filter |
| PUT | `/sdwan/v2.0/api/localprefixfilters/{localprefixfilter_id}` | Update a new local prefix filter |
| DELETE | `/sdwan/v2.0/api/localprefixfilters/{localprefixfilter_id}` | Delete a local prefix filter |
| POST | `/sdwan/v2.0/api/login/password/forgot` | Forgot password API (v2 |
| POST | `/sdwan/v2.0/api/machine_upgrade/query` | Query Machine Upgrade Config (v2 |
| POST | `/sdwan/v2.0/api/machines/{machine_id}/allocate_to_shell` | Allocate Element Shell to Machine (v2 |
| GET | `/sdwan/v2.0/api/machines/{machine_id}/cellular_modules` | Get all cellular modules (v2 |
| GET | `/sdwan/v2.0/api/machines/{machine_id}/cellular_modules/{cellular_module_id}` | Get cellular module (v2 |
| GET | `/sdwan/v2.0/api/machines/{machine_id}/cellular_modules/{cellular_module_id}/firmware` | Get cellular module firmware configuration (v2 |
| PUT | `/sdwan/v2.0/api/machines/{machine_id}/cellular_modules/{cellular_module_id}/firmware` | Update cellular module firmware configuration (v2 |
| GET | `/sdwan/v2.0/api/machines/{machine_id}/cellular_modules/{cellular_module_id}/firmware/status` | Get cellular module firmware configuration status (v2 |
| GET | `/sdwan/v2.0/api/machines/{machine_id}/cellular_modules/{cellular_module_id}/status` | Get cellular module status (v2 |
| GET | `/sdwan/v2.0/api/machines/{machine_id}/software` | Get all Machine Software (v2 |
| GET | `/sdwan/v2.0/api/machines/{machine_id}/software/{software_id}` | Get Machine Software (v2 |
| PUT | `/sdwan/v2.0/api/machines/{machine_id}/software/{software_id}` | Update Machine Software (v2 |
| GET | `/sdwan/v2.0/api/machines/{machine_id}/software/{software_id}/status` | Get all Machine Software Statuses (v2 |
| GET | `/sdwan/v2.0/api/machines/{machine_id}/software/{software_id}/status/{status_id}` | Get Machine Software Status (v2 |
| GET | `/sdwan/v2.0/api/machines/{machine_id}/state` | Allocate Element Shell to Machine (v2 |
| POST | `/sdwan/v2.0/api/microsegments/query` | Query all microsegments for tenant (v2 |
| GET | `/sdwan/v2.0/api/migratecbtoezb` | Get migration API status (v2 |
| POST | `/sdwan/v2.0/api/migratecbtoezb` | Trigger migration API (v2 |
| POST | `/sdwan/v2.0/api/mstp_instances/query` | Queries db for limit number of MSTP Instances that match query params |
| POST | `/sdwan/v2.0/api/multicastdynamicrps/query` | Query Multicast Dynamic RPs (v2 |
| POST | `/sdwan/v2.0/api/multicastigmpmemberships/query` | Query Multicast IGMP group membership information (v2 |
| GET | `/sdwan/v2.0/api/multicastpeergroups` | Get multicast peer groups (v2 |
| POST | `/sdwan/v2.0/api/multicastpeergroups` | Create multicast peer group (v2 |
| GET | `/sdwan/v2.0/api/multicastpeergroups/{peer_group_id}` | Get multicast peer group (v2 |
| PUT | `/sdwan/v2.0/api/multicastpeergroups/{peer_group_id}` | Update multicast peer group (v2 |
| DELETE | `/sdwan/v2.0/api/multicastpeergroups/{peer_group_id}` | Delete multicast peer group (v2 |
| POST | `/sdwan/v2.0/api/multicastroutes/query` | Query Multicast route table (v2 |
| POST | `/sdwan/v2.0/api/multicastrps/query` | Query Multicast RP config (v2 |
| POST | `/sdwan/v2.0/api/multicaststatus/query` | Query Multicast status information (v2 |
| POST | `/sdwan/v2.0/api/multicastwanstatus/query` | Query Multicast WAN status (v2 |
| GET | `/sdwan/v2.0/api/natglobalprefixes` | Get all Global NAT prefixes |
| POST | `/sdwan/v2.0/api/natglobalprefixes` | Create a new NAT global prefix |
| POST | `/sdwan/v2.0/api/natglobalprefixes/query` | Query Global Prefixes |
| GET | `/sdwan/v2.0/api/natglobalprefixes/{prefix_id}` | Get a specific NAT global prefix |
| PUT | `/sdwan/v2.0/api/natglobalprefixes/{prefix_id}` | Update an existing NAT prefix |
| DELETE | `/sdwan/v2.0/api/natglobalprefixes/{prefix_id}` | Delete a NAT Global Prefix |
| GET | `/sdwan/v2.0/api/natlocalprefixes` | Get NAT local prefixes |
| POST | `/sdwan/v2.0/api/natlocalprefixes` | Create a new NAT local prefix |
| POST | `/sdwan/v2.0/api/natlocalprefixes/query` | Query site local prefixes |
| GET | `/sdwan/v2.0/api/natlocalprefixes/{prefix_id}` | Get a specific NAT local prefix |
| PUT | `/sdwan/v2.0/api/natlocalprefixes/{prefix_id}` | Update a  NAT local prefix |
| DELETE | `/sdwan/v2.0/api/natlocalprefixes/{prefix_id}` | Delete a NAT local prefix |
| GET | `/sdwan/v2.0/api/natpolicypools` | Get NAT Policy Pools |
| POST | `/sdwan/v2.0/api/natpolicypools` | Create a new NATPolicy Pool |
| POST | `/sdwan/v2.0/api/natpolicypools/query` | Query NAT policy pools |
| GET | `/sdwan/v2.0/api/natpolicypools/{natpolicy_pool_id}` | Get a specific NAT Policy pool |
| PUT | `/sdwan/v2.0/api/natpolicypools/{natpolicy_pool_id}` | Update a  NAT Policy Pool |
| DELETE | `/sdwan/v2.0/api/natpolicypools/{natpolicy_pool_id}` | Delete a NAT Policy Pool |
| POST | `/sdwan/v2.0/api/natpolicyrules/query` | Query NAT policy rules |
| GET | `/sdwan/v2.0/api/natpolicysets` | Get all NAT policy sets of tenant |
| POST | `/sdwan/v2.0/api/natpolicysets` | Create a new NAT Policy Set (v2 |
| POST | `/sdwan/v2.0/api/natpolicysets/query` | Query policy sets |
| GET | `/sdwan/v2.0/api/natpolicysets/{nat_policy_set_id}` | Get a specific NAT policy set of tenant |
| PUT | `/sdwan/v2.0/api/natpolicysets/{nat_policy_set_id}` | Update NAT policy set |
| DELETE | `/sdwan/v2.0/api/natpolicysets/{nat_policy_set_id}` | Delete NAT policy set |
| GET | `/sdwan/v2.0/api/natpolicysets/{nat_policy_set_id}/natpolicyrules` | Get policy rules of policy set (v2 |
| POST | `/sdwan/v2.0/api/natpolicysets/{nat_policy_set_id}/natpolicyrules` | Create a new NAT Policy Rule (v2 |
| GET | `/sdwan/v2.0/api/natpolicysets/{nat_policy_set_id}/natpolicyrules/{nat_policy_rule_id}` | Get a specific NAT policy rule of tenant (v2 |
| PUT | `/sdwan/v2.0/api/natpolicysets/{nat_policy_set_id}/natpolicyrules/{nat_policy_rule_id}` | Update policy rule of tenant |
| DELETE | `/sdwan/v2.0/api/natpolicysets/{nat_policy_set_id}/natpolicyrules/{nat_policy_rule_id}` | Delete NAT policy rule of tenant |
| GET | `/sdwan/v2.0/api/natpolicysets/{nat_policy_set_id}/status` | Get a specific NAT policy set status of tenant |
| GET | `/sdwan/v2.0/api/natpolicysetstacks` | Get all NAT policy Set stacks of tenant |
| POST | `/sdwan/v2.0/api/natpolicysetstacks` | Create a new NATPolicySet Stack (v2 |
| POST | `/sdwan/v2.0/api/natpolicysetstacks/query` | Query policyset stacks |
| GET | `/sdwan/v2.0/api/natpolicysetstacks/{natpolicy_set_stack_id}` | Get a specific NAT policy set stack of tenant |
| PUT | `/sdwan/v2.0/api/natpolicysetstacks/{natpolicy_set_stack_id}` | Update NAT Policy Set Stack |
| DELETE | `/sdwan/v2.0/api/natpolicysetstacks/{natpolicy_set_stack_id}` | Delete NAT Policy Set Stack |
| GET | `/sdwan/v2.0/api/natzones` | Get Nat Policy Zones |
| POST | `/sdwan/v2.0/api/natzones` | Create a Nat Policy Zone |
| POST | `/sdwan/v2.0/api/natzones/query` | Query NAT policy zones |
| GET | `/sdwan/v2.0/api/natzones/{nat_policy_zone_id}` | Get a specific Nat Policy Zone |
| PUT | `/sdwan/v2.0/api/natzones/{nat_policy_zone_id}` | Update a Nat Policy Zone |
| DELETE | `/sdwan/v2.0/api/natzones/{nat_policy_zone_id}` | Delete a Nat Policy Zone |
| GET | `/sdwan/v2.0/api/networkcontexts` | Get LAN segments (v2 |
| POST | `/sdwan/v2.0/api/networkcontexts` | Create a new LAN segment (v2 |
| POST | `/sdwan/v2.0/api/networkcontexts/query` | Queries db for limit number of network contexts that match query params |
| GET | `/sdwan/v2.0/api/networkcontexts/{network_context_id}` | Get LAN segment (v2 |
| PUT | `/sdwan/v2.0/api/networkcontexts/{network_context_id}` | Update LAN segment (v2 |
| DELETE | `/sdwan/v2.0/api/networkcontexts/{network_context_id}` | Delete LAN segment (v2 |
| GET | `/sdwan/v2.0/api/networkpolicyglobalprefixes` | Get all Network policy global prefixes |
| POST | `/sdwan/v2.0/api/networkpolicyglobalprefixes` | Create a new global prefix |
| POST | `/sdwan/v2.0/api/networkpolicyglobalprefixes/query` | Query Network Global Prefixes |
| GET | `/sdwan/v2.0/api/networkpolicyglobalprefixes/{prefix_id}` | Get a specific Network Policy global prefix |
| PUT | `/sdwan/v2.0/api/networkpolicyglobalprefixes/{prefix_id}` | Update a Network global prefix |
| DELETE | `/sdwan/v2.0/api/networkpolicyglobalprefixes/{prefix_id}` | Delete a Network Policy Global Prefix |
| GET | `/sdwan/v2.0/api/networkpolicylocalprefixes` | Get Network Policy local prefixes |
| POST | `/sdwan/v2.0/api/networkpolicylocalprefixes` | Create a new Network Policy local prefix |
| POST | `/sdwan/v2.0/api/networkpolicylocalprefixes/query` | Query site network prefix association |
| GET | `/sdwan/v2.0/api/networkpolicylocalprefixes/{prefix_id}` | Get a specific Network Policy local prefix |
| PUT | `/sdwan/v2.0/api/networkpolicylocalprefixes/{prefix_id}` | Update a  Network Policy local prefix |
| DELETE | `/sdwan/v2.0/api/networkpolicylocalprefixes/{prefix_id}` | Delete a Network Policy local prefix |
| GET | `/sdwan/v2.0/api/networkpolicysets` | Get all network policy sets of tenant |
| POST | `/sdwan/v2.0/api/networkpolicysets` | Create a new NetworkPolicySet (v2 |
| POST | `/sdwan/v2.0/api/networkpolicysets/query` | Query Network policy sets |
| GET | `/sdwan/v2.0/api/networkpolicysets/{policy_set_id}` | Get a specific network policy set of tenant |
| PUT | `/sdwan/v2.0/api/networkpolicysets/{policy_set_id}` | Update Network Policy Set |
| DELETE | `/sdwan/v2.0/api/networkpolicysets/{policy_set_id}` | Delete Network Policy Set |
| GET | `/sdwan/v2.0/api/networkpolicysets/{policy_set_id}/status` | Get a specific network policy set status of tenant |
| GET | `/sdwan/v2.0/api/networkpolicysetstacks` | Get all network policy set stacks of tenant |
| POST | `/sdwan/v2.0/api/networkpolicysetstacks` | Create a new NetworkPolicySetStack (v2 |
| POST | `/sdwan/v2.0/api/networkpolicysetstacks/query` | Query network policyset stacks |
| GET | `/sdwan/v2.0/api/networkpolicysetstacks/{policy_set_id}` | Get a specific network policy set stack of tenant |
| PUT | `/sdwan/v2.0/api/networkpolicysetstacks/{policy_set_id}` | Update a NetworkPolicySetStack (v2 |
| DELETE | `/sdwan/v2.0/api/networkpolicysetstacks/{policy_set_id}` | Delete a NetworkPolicySetStack (v2 |
| POST | `/sdwan/v2.0/api/networks/bulk_config_state/query` | Get all config/state info for given network from NB (v2 |
| GET | `/sdwan/v2.0/api/ngfwsecuritypolicyglobalprefixes` | Get all Security Policy V2 Global Prefixes for a tenant (v2 |
| POST | `/sdwan/v2.0/api/ngfwsecuritypolicyglobalprefixes` | Create an Security Policy V2 Global Prefix (v2 |
| POST | `/sdwan/v2.0/api/ngfwsecuritypolicyglobalprefixes/query` | Query Security Policy V2 Global Prefixes of a tenant (v2 |
| GET | `/sdwan/v2.0/api/ngfwsecuritypolicyglobalprefixes/{prefix_id}` | Get a Security Policy V2 Global Prefix by tenant ID and its ID (v2 |
| PUT | `/sdwan/v2.0/api/ngfwsecuritypolicyglobalprefixes/{prefix_id}` | Update an existing Security Policy V2 Global Prefix (v2 |
| DELETE | `/sdwan/v2.0/api/ngfwsecuritypolicyglobalprefixes/{prefix_id}` | Delete a Security Policy V2 Local Prefix by tenant ID and its ID (v2 |
| GET | `/sdwan/v2.0/api/ngfwsecuritypolicylocalprefixes` | Get all Security Policy V2 Local Prefixes for a tenant (v2 |
| POST | `/sdwan/v2.0/api/ngfwsecuritypolicylocalprefixes` | Create an Security Policy V2 Local Prefix (v2 |
| POST | `/sdwan/v2.0/api/ngfwsecuritypolicylocalprefixes/query` | Query security policy v2 local prefix site associations of a tenant (v2 |
| GET | `/sdwan/v2.0/api/ngfwsecuritypolicylocalprefixes/{prefix_id}` | Get a Security Policy V2 Local Prefix by tenant ID and its ID (v2 |
| PUT | `/sdwan/v2.0/api/ngfwsecuritypolicylocalprefixes/{prefix_id}` | Update an existing Security Policy V2 Local Prefix (v2 |
| DELETE | `/sdwan/v2.0/api/ngfwsecuritypolicylocalprefixes/{prefix_id}` | Delete a Security Policy V2 Local Prefix by tenant ID and its ID (v2 |
| GET | `/sdwan/v2.0/api/ngfwsecuritypolicysets` | Get all Security Policy V2 Sets by tenant ID (v2 |
| POST | `/sdwan/v2.0/api/ngfwsecuritypolicysets` | Create a Security Policy V2 Set (v2 |
| POST | `/sdwan/v2.0/api/ngfwsecuritypolicysets/query` | Query security policy v2 sets of a tenant (v2 |
| GET | `/sdwan/v2.0/api/ngfwsecuritypolicysets/{policy_set_id}` | Get an existing Security Policy V2 Set by tenant ID and its ID (v2 |
| PUT | `/sdwan/v2.0/api/ngfwsecuritypolicysets/{policy_set_id}` | Update an existing Security Policy V2 Set (v2 |
| DELETE | `/sdwan/v2.0/api/ngfwsecuritypolicysets/{policy_set_id}` | Delete an existing Security Policy V2 Set by tenant ID and its ID (v2 |
| GET | `/sdwan/v2.0/api/ngfwsecuritypolicysetstacks` | Get all Security Policy V2 Set Stacks by tenant ID (v2 |
| POST | `/sdwan/v2.0/api/ngfwsecuritypolicysetstacks` | Create a Security Policy V2 Set Stack (v2 |
| POST | `/sdwan/v2.0/api/ngfwsecuritypolicysetstacks/query` | Query Security Policy V2 Set stacks of a tenant (v2 |
| GET | `/sdwan/v2.0/api/ngfwsecuritypolicysetstacks/{policyset_stack_id}` | Get an existing Security Policy V2 Set Stack by tenant ID and its ID (v2 |
| PUT | `/sdwan/v2.0/api/ngfwsecuritypolicysetstacks/{policyset_stack_id}` | Update an existing Security Policy V2 Set Stack (v2 |
| DELETE | `/sdwan/v2.0/api/ngfwsecuritypolicysetstacks/{policyset_stack_id}` | Delete an existing Security Policy V2 Set Stack by tenant ID and its ID (v2 |
| PUT | `/sdwan/v2.0/api/ntp/templates/{template_id}/operations` | Sync NTP Templates (v2 |
| GET | `/sdwan/v2.0/api/operators/{operator_id}/authtokens` | Get a list of auth tokens (v2 |
| POST | `/sdwan/v2.0/api/operators/{operator_id}/authtokens` | Create an auth token (v2 |
| GET | `/sdwan/v2.0/api/operators/{operator_id}/authtokens/{authtoken_id}` | Get an auth token (v2 |
| DELETE | `/sdwan/v2.0/api/operators/{operator_id}/authtokens/{authtoken_id}` | Delete an auth token (v2 |
| GET | `/sdwan/v2.0/api/operators/{operator_id}/clients/permissions` | Get esp operator permissions assigned under all clients (v2 |
| GET | `/sdwan/v2.0/api/operators/{operator_id}/clients/{client_id}/permissions` | Get client permissions (v2 |
| PUT | `/sdwan/v2.0/api/operators/{operator_id}/clients/{client_id}/permissions` | Create or update esp operator permissions assigned under a client (v2 |
| DELETE | `/sdwan/v2.0/api/operators/{operator_id}/clients/{client_id}/permissions` | Delete esp operator permissions assigned under a client (v2 |
| GET | `/sdwan/v2.0/api/operators/{operator_id}/sessions` | Get all sessions for operator id belonging to a tenant id (v2 |
| GET | `/sdwan/v2.0/api/operators/{operator_id}/sessions/{session_id}` | Get session for tenant_id, operator id, and sessoin id (v2 |
| DELETE | `/sdwan/v2.0/api/operators/{operator_id}/sessions/{session_id}` | Delete session for tenant_id, operator id, and session id (v2 |
| POST | `/sdwan/v2.0/api/ospfconfigs/query` | Query OSPF config (v2 |
| POST | `/sdwan/v2.0/api/ospfdiscoveredneighbors/query` | Queries the OSPF discovered neighbors (v2 |
| POST | `/sdwan/v2.0/api/ospfreachableprefixes/query` | Queries the OSPF reachable prefixes (v2 |
| GET | `/sdwan/v2.0/api/otpaccessconfigs` | Get all otp access configs |
| PUT | `/sdwan/v2.0/api/otpaccessconfigs/{otpaccess_config_id}` | Update an OTP Access for all elements under an Tenant |
| GET | `/sdwan/v2.0/api/panetworks` | Get PA network contexts (v2 |
| POST | `/sdwan/v2.0/api/panetworks/query` | Query db for PA networks that match query parameters (v2 |
| GET | `/sdwan/v2.0/api/panetworks/{pa_network_id}` | Get PA network context (v2 |
| GET | `/sdwan/v2.0/api/pasdwan_integration_status` | Get Native PA SDWAN Integration Tenant Provision Status (v2 |
| GET | `/sdwan/v2.0/api/passages` | Get Tenant passages from NB (v2 |
| POST | `/sdwan/v2.0/api/pathprefixdistributionfilterassociation/query` | Queries the Path Prefix Distribution Filter Association (v2 |
| POST | `/sdwan/v2.0/api/pathprefixdistributionfilters/query` | Queries the Path Prefix Distribution Filter List (v2 |
| GET | `/sdwan/v2.0/api/perfmgmtpolicysets` | Get PERFMGMT Policy Sets (v2 |
| POST | `/sdwan/v2.0/api/perfmgmtpolicysets` | Create a new PERFMGMT Policy Set (v2 |
| POST | `/sdwan/v2.0/api/perfmgmtpolicysets/query` | Query PERFMGMT Policy Set (v2 |
| GET | `/sdwan/v2.0/api/perfmgmtpolicysets/{perfmgmtpolicyset_id}` | Get a PERFMGMT Policy Set (v2 |
| PUT | `/sdwan/v2.0/api/perfmgmtpolicysets/{perfmgmtpolicyset_id}` | Update a PERFMGMT Policy Set (v2 |
| DELETE | `/sdwan/v2.0/api/perfmgmtpolicysets/{perfmgmtpolicyset_id}` | Delete a PERFMGMT Policy Set (v2 |
| GET | `/sdwan/v2.0/api/perfmgmtpolicysets/{perfmgmtpolicyset_id}/status` | Get PERFMGMT Policy Set status (v2 |
| GET | `/sdwan/v2.0/api/perfmgmtpolicysetstacks` | Get PERFMGMT Policy Set Stacks (v2 |
| POST | `/sdwan/v2.0/api/perfmgmtpolicysetstacks` | Create a new PERFMGMT Policy Set Stack (v2 |
| POST | `/sdwan/v2.0/api/perfmgmtpolicysetstacks/query` | Query PERFMGMT Policy Set Stack (v2 |
| GET | `/sdwan/v2.0/api/perfmgmtpolicysetstacks/{perfmgmtpolicysetstack_id}` | Get a PERFMGMT Policy Set Stack (v2 |
| PUT | `/sdwan/v2.0/api/perfmgmtpolicysetstacks/{perfmgmtpolicysetstack_id}` | Update a PERFMGMT Policy Set Stack (v2 |
| DELETE | `/sdwan/v2.0/api/perfmgmtpolicysetstacks/{perfmgmtpolicysetstack_id}` | Delete a PERFMGMT Policy Set Stack (v2 |
| GET | `/sdwan/v2.0/api/perfmgmtthresholdprofiles` | Get ThreholdProfileList (v2 |
| POST | `/sdwan/v2.0/api/perfmgmtthresholdprofiles` | Create a new Threshold Profile (v2 |
| POST | `/sdwan/v2.0/api/perfmgmtthresholdprofiles/query` | Queries db for limit number of tenant level threshold profiles that match query params |
| GET | `/sdwan/v2.0/api/perfmgmtthresholdprofiles/{profile_id}` | Get a ThresholdProfile (v2 |
| PUT | `/sdwan/v2.0/api/perfmgmtthresholdprofiles/{profile_id}` | Update a Threshold Profile (v2 |
| DELETE | `/sdwan/v2.0/api/perfmgmtthresholdprofiles/{profile_id}` | Delete a Threshold Profile (v2 |
| GET | `/sdwan/v2.0/api/permissions` | Get list of permitted APIs that the current operator can invoke (v2 |
| GET | `/sdwan/v2.0/api/permissions/{permission_id}` | Get a tenant custom permission (v2 |
| PUT | `/sdwan/v2.0/api/permissions/{permission_id}` | Update a custom permission (v2 |
| DELETE | `/sdwan/v2.0/api/permissions/{permission_id}` | Delete a tenant custom permission (v2 |
| POST | `/sdwan/v2.0/api/policysets/bulk_config_state/query` | Get all config/state info across all policysets from NB (v2 |
| POST | `/sdwan/v2.0/api/prefixfilters/query` | Query security prefix filter for NB API |
| GET | `/sdwan/v2.0/api/prioritypolicyglobalprefixes` | Get all Priority policy prefixes |
| POST | `/sdwan/v2.0/api/prioritypolicyglobalprefixes` | Create a new global prefix |
| POST | `/sdwan/v2.0/api/prioritypolicyglobalprefixes/query` | Query Priority Global Prefixes |
| GET | `/sdwan/v2.0/api/prioritypolicyglobalprefixes/{priority_policy_id}` | Get a specific Netwok Policy global prefix |
| PUT | `/sdwan/v2.0/api/prioritypolicyglobalprefixes/{priority_policy_id}` | Update a  Priority global prefix |
| DELETE | `/sdwan/v2.0/api/prioritypolicyglobalprefixes/{priority_policy_id}` | Delete a Priority Policy Global Prefix |
| GET | `/sdwan/v2.0/api/prioritypolicylocalprefixes` | Get Priority Policy local prefixes |
| POST | `/sdwan/v2.0/api/prioritypolicylocalprefixes` | Create a new Priority Policy local prefix |
| POST | `/sdwan/v2.0/api/prioritypolicylocalprefixes/query` | Query site priority prefix association |
| GET | `/sdwan/v2.0/api/prioritypolicylocalprefixes/{priority_policy_id}` | Get a specific Priority Policy local prefix |
| PUT | `/sdwan/v2.0/api/prioritypolicylocalprefixes/{priority_policy_id}` | Update a  Priority Policy local prefix |
| DELETE | `/sdwan/v2.0/api/prioritypolicylocalprefixes/{priority_policy_id}` | Delete a Priority Policy local prefix |
| GET | `/sdwan/v2.0/api/prioritypolicysets` | Get all priority policy sets of tenant |
| POST | `/sdwan/v2.0/api/prioritypolicysets` | Create a new PriorityPolicySet (v2 |
| POST | `/sdwan/v2.0/api/prioritypolicysets/query` | Query Priority policy sets |
| GET | `/sdwan/v2.0/api/prioritypolicysets/{policy_set_id}` | Get a specific priority policy set of tenant |
| PUT | `/sdwan/v2.0/api/prioritypolicysets/{policy_set_id}` | Update Priority Policy Set |
| DELETE | `/sdwan/v2.0/api/prioritypolicysets/{policy_set_id}` | Delete Priority Policy Set |
| GET | `/sdwan/v2.0/api/prioritypolicysets/{policy_set_id}/status` | Get a specific priority policy set status of tenant |
| GET | `/sdwan/v2.0/api/prioritypolicysetstacks` | Get all Priority policy set stacks of tenant |
| POST | `/sdwan/v2.0/api/prioritypolicysetstacks` | Create a new PriorityPolicySetStack (v2 |
| POST | `/sdwan/v2.0/api/prioritypolicysetstacks/query` | Query priority policyset stacks |
| GET | `/sdwan/v2.0/api/prioritypolicysetstacks/{policy_set_id}` | Get a specific Priority policy set stack of tenant |
| PUT | `/sdwan/v2.0/api/prioritypolicysetstacks/{policy_set_id}` | Update a PriorityPolicySetStack (v2 |
| DELETE | `/sdwan/v2.0/api/prioritypolicysetstacks/{policy_set_id}` | Delete a PriorityPolicySetStack (v2 |
| POST | `/sdwan/v2.0/api/prismaaccess_configs/query` | Query Prisma Access config (v2 |
| POST | `/sdwan/v2.0/api/prismasase_connections/query` | Get a list of SASE connections (v2 |
| POST | `/sdwan/v2.0/api/prismasase_connections/status/query` | Get a list of SASE connection statuses (v2 |
| GET | `/sdwan/v2.0/api/probeconfigs` | Get ProbeConfigList (v2 |
| POST | `/sdwan/v2.0/api/probeconfigs` | Create a new Probe Config (v2 |
| POST | `/sdwan/v2.0/api/probeconfigs/query` | Queries db for limit number of tenant level probe profiles that match query params |
| GET | `/sdwan/v2.0/api/probeconfigs/{config_id}` | Get a ProbeConfig (v2 |
| PUT | `/sdwan/v2.0/api/probeconfigs/{config_id}` | Update a ProbeConfig (v2 |
| DELETE | `/sdwan/v2.0/api/probeconfigs/{config_id}` | Delete a Probe Config (v2 |
| GET | `/sdwan/v2.0/api/probeprofiles` | Get ProbeProfileList (v2 |
| POST | `/sdwan/v2.0/api/probeprofiles` | Create a new PROBE Profile (v2 |
| POST | `/sdwan/v2.0/api/probeprofiles/query` | Queries db for limit number of tenant level probe profiles that match query params |
| GET | `/sdwan/v2.0/api/probeprofiles/{profile_id}` | Get a ProbeProfile (v2 |
| PUT | `/sdwan/v2.0/api/probeprofiles/{profile_id}` | Update a ProbeProfile (v2 |
| DELETE | `/sdwan/v2.0/api/probeprofiles/{profile_id}` | Delete a PROBE Profile (v2 |
| GET | `/sdwan/v2.0/api/profile` | Get current user profile (v2 |
| GET | `/sdwan/v2.0/api/roles` | Get a list of custom roles (v2 |
| POST | `/sdwan/v2.0/api/roles` | Add a custom role (v2 |
| GET | `/sdwan/v2.0/api/roles/{role_id}` | Get a custom role (v2 |
| PUT | `/sdwan/v2.0/api/roles/{role_id}` | Update a custom role (v2 |
| DELETE | `/sdwan/v2.0/api/roles/{role_id}` | Delete a custom role (v2 |
| POST | `/sdwan/v2.0/api/saml` | Create sso session (v2 |
| POST | `/sdwan/v2.0/api/saml_idp` | Process SAMLRequest from SP (v2 |
| GET | `/sdwan/v2.0/api/sdwanapps/{app_id}/configs` | Get all SD-WAN application configurations (v2 |
| POST | `/sdwan/v2.0/api/sdwanapps/{app_id}/configs` | Create SD-WAN application configuration (v2 |
| GET | `/sdwan/v2.0/api/sdwanapps/{app_id}/configs/{cid}` | Get SD-WAN application configuration (v2 |
| PUT | `/sdwan/v2.0/api/sdwanapps/{app_id}/configs/{cid}` | Update SD-WAN application configuration (v2 |
| DELETE | `/sdwan/v2.0/api/sdwanapps/{app_id}/configs/{cid}` | Delete SD-WAN application configuration (v2 |
| GET | `/sdwan/v2.0/api/sdwanapps/{app_id}/status` | GET existing tenant SD-WAN application status |
| POST | `/sdwan/v2.0/api/securitypolicyrules/query` | Queries db for limit number of LAN networks that match query params |
| GET | `/sdwan/v2.0/api/securitypolicysets` | Get tenant security policy sets |
| POST | `/sdwan/v2.0/api/securitypolicysets` | Create a new tenant security policy set |
| POST | `/sdwan/v2.0/api/securitypolicysets/query` | Queries db for limit number of security policysets that match query params |
| GET | `/sdwan/v2.0/api/securitypolicysets/{policy_set_id}` | Get tenant security policy set |
| PUT | `/sdwan/v2.0/api/securitypolicysets/{policy_set_id}` | Update a tenant security policy set |
| DELETE | `/sdwan/v2.0/api/securitypolicysets/{policy_set_id}` | Delete a security policyset |
| POST | `/sdwan/v2.0/api/securitypolicysets/{policy_set_id}/firewallpolicyruleorder` | Update a tenant security policy set |
| GET | `/sdwan/v2.0/api/securitypolicysets/{policy_set_id}/securitypolicyrules` | Get tenant security policy rules |
| POST | `/sdwan/v2.0/api/securitypolicysets/{policy_set_id}/securitypolicyrules` | Create a new tenant security policy rule |
| GET | `/sdwan/v2.0/api/securitypolicysets/{policy_set_id}/securitypolicyrules/{policy_rule_id}` | Get tenant security policy rule |
| PUT | `/sdwan/v2.0/api/securitypolicysets/{policy_set_id}/securitypolicyrules/{policy_rule_id}` | Update a tenant security policy rule |
| DELETE | `/sdwan/v2.0/api/securitypolicysets/{policy_set_id}/securitypolicyrules/{policy_rule_id}` | Delete a security policyrule |
| GET | `/sdwan/v2.0/api/securityprofilegroups` | Get all Security Profile Groups by tenant ID (v2 |
| POST | `/sdwan/v2.0/api/securityprofilegroups` | Create a Security Profile Group (v2 |
| POST | `/sdwan/v2.0/api/securityprofilegroups/query` | Query Security profile groups of a tenant (v2 |
| GET | `/sdwan/v2.0/api/securityprofilegroups/{profile_group_id}` | Get an existing Security Profile group by tenant ID and its ID (v2 |
| PUT | `/sdwan/v2.0/api/securityprofilegroups/{profile_group_id}` | Update an existing Security Profile Group (v2 |
| DELETE | `/sdwan/v2.0/api/securityprofilegroups/{profile_group_id}` | Delete an existing Security Profile Group by tenant ID and its ID (v2 |
| GET | `/sdwan/v2.0/api/servicebindingmaps` | Get getServiceBindingMapList (v2 |
| POST | `/sdwan/v2.0/api/servicebindingmaps` | Create a new Service Binding Map (v2 |
| POST | `/sdwan/v2.0/api/servicebindingmaps/query` | Queries db for limit number of service bindings that match query params |
| GET | `/sdwan/v2.0/api/servicebindingmaps/{map_id}` | Get a ServiceBindingMap (v2 |
| PUT | `/sdwan/v2.0/api/servicebindingmaps/{map_id}` | Update a ServiceBindingMap (v2 |
| DELETE | `/sdwan/v2.0/api/servicebindingmaps/{map_id}` | Delete a Service Binding Map (v2 |
| GET | `/sdwan/v2.0/api/serviceconnections` | Get All ServiceConnections for a given tenant (v2 |
| GET | `/sdwan/v2.0/api/servicelabels` | Get getServiceLabelList (v2 |
| POST | `/sdwan/v2.0/api/servicelabels` | Create a new Service Label (v2 |
| POST | `/sdwan/v2.0/api/servicelabels/query` | Queries db for limit number of service labels that match query params |
| GET | `/sdwan/v2.0/api/servicelabels/{service_label_id}` | Get a GetServiceLabel (v2 |
| PUT | `/sdwan/v2.0/api/servicelabels/{service_label_id}` | Update a ServiceLabel (v2 |
| DELETE | `/sdwan/v2.0/api/servicelabels/{service_label_id}` | Delete a Service Label (v2 |
| POST | `/sdwan/v2.0/api/signup` | Signup new operators (v2 |
| POST | `/sdwan/v2.0/api/sites/appacceleration/query` | Query App Acceleration status V2 |
| POST | `/sdwan/v2.0/api/sites/bulk_config_state/query` | Get site config/state info for queried site from NB (v2 |
| POST | `/sdwan/v2.0/api/sites/bulkoperations` | Bulk site update API (v2 |
| POST | `/sdwan/v2.0/api/sites/correlationevents/query` | Query site correlation events |
| POST | `/sdwan/v2.0/api/sites/rquery` | Query sites across client tenants for MSP (v2 |
| POST | `/sdwan/v2.0/api/sites/snapshots/query` | Query export jobs (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/anynetlinks/{anynet_id}` | GET anynet link (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/appaccelerationstatus` | Get site App Acceleration status for a tenant (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/correlationevents` | Get site correlation events |
| GET | `/sdwan/v2.0/api/sites/{site_id}/demsiteconfigs` | Get all ADEM status for a site (v2 |
| POST | `/sdwan/v2.0/api/sites/{site_id}/demsiteconfigs` | Create dem site config (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/demsiteconfigs/{config_id}` | Get dem site config (v2 |
| PUT | `/sdwan/v2.0/api/sites/{site_id}/demsiteconfigs/{config_id}` | Update dem site config (v2 |
| DELETE | `/sdwan/v2.0/api/sites/{site_id}/demsiteconfigs/{config_id}` | Delete Start Network Node config (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/demstatus` | Get all ADEM status for a site (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/demstatus/{dem_status_id}` | Get ADEM status for a site (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/deviceidconfigs` | Get device id site configs (v2 |
| POST | `/sdwan/v2.0/api/sites/{site_id}/deviceidconfigs` | Create device id site config (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/deviceidconfigs/{config_id}` | Get device id site config (v2 |
| PUT | `/sdwan/v2.0/api/sites/{site_id}/deviceidconfigs/{config_id}` | Update device Id site config (v2 |
| POST | `/sdwan/v2.0/api/sites/{site_id}/deviceidconfigs/{deviceid_config_id}/bulkdelete_snmpdiscoverystartnodes` | Bulk delete Start Network Node config (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/deviceidconfigs/{deviceid_config_id}/snmpdiscoverystartnodes` | Get all Start Network Node config (v2 |
| POST | `/sdwan/v2.0/api/sites/{site_id}/deviceidconfigs/{deviceid_config_id}/snmpdiscoverystartnodes` | Create Start Network Node config (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/deviceidconfigs/{deviceid_config_id}/snmpdiscoverystartnodes/{deviceid_start_node_id}` | Get Start Network Node config (v2 |
| PUT | `/sdwan/v2.0/api/sites/{site_id}/deviceidconfigs/{deviceid_config_id}/snmpdiscoverystartnodes/{deviceid_start_node_id}` | Update Start Network Node config (v2 |
| DELETE | `/sdwan/v2.0/api/sites/{site_id}/deviceidconfigs/{deviceid_config_id}/snmpdiscoverystartnodes/{deviceid_start_node_id}` | Delete Start Network Node config (v2 |
| PUT | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/admin_state` | Update admin state Northbound (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/application_probe` | Get application probe configuration of element (v2 |
| PUT | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/application_probe` | Update application probe configuration (v2 |
| POST | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/bgppeers/{bgp_peer_id}/operations` | Reset BGP peer config (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/bgppeers/{config_id}/advertisedprefixes` | Get BGP Peer advertised prefixes (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/bgppeers/{config_id}/discoveredprefixes` | Get BGP discovered prefix information (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/bgppeers/{config_id}/reachableprefixes` | Get BGP reachable prefix information (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/correlationevents` | Get element correlation events |
| GET | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/deviceidconfigs` | Get device id element level configs (v2 |
| POST | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/deviceidconfigs` | Create device id element level (source interface) config (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/deviceidconfigs/{deviceid_config_id}` | Get device id element level config (v2 |
| PUT | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/deviceidconfigs/{deviceid_config_id}` | Update device id element level (source interface) config (v2 |
| DELETE | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/deviceidconfigs/{deviceid_config_id}` | Delete device id element level (source interface) config (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/dnsservices` | Read all DNS service configs (v2 |
| POST | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/dnsservices` | Create a new DNS service config (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/dnsservices/{dnsservice_role_id}` | Get a DNS service config (v2 |
| PUT | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/dnsservices/{dnsservice_role_id}` | Update a DNS service config (v2 |
| DELETE | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/dnsservices/{dnsservice_role_id}` | Delete a DNS service config (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/extensions` | Get all element level extensions (v2 |
| POST | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/extensions` | Create element level extension configuration (v2 |
| POST | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/extensions/query` | Query element level extensions that match query params (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/extensions/{extension_id}` | Get an element level extension (v2 |
| PUT | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/extensions/{extension_id}` | Update element level extension configuration (v2 |
| DELETE | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/extensions/{extension_id}` | Delete a specific extension associated with an element (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/interfaces/{interface_id}/correlationevents` | Get Interface correlation events |
| GET | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/interfaces/{interface_id}/multicastigmpmemberships` | Get all Multicast IGMP group membership info (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/interfaces/{interface_id}/multicastigmpmemberships/{membership_id}` | Get Multicast IGMP group membership info (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/interfaces/{interface_id}/multicaststatus` | Get all Multicast status info (v2 |
| POST | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/interfaces/{interface_id}/operations` | Reset action on interface (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/ipfix` | Get all IPFix config (v2 |
| POST | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/ipfix` | Create a IPFix Config (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/ipfix/{ipfix_id}` | Get IPFix config (v2 |
| PUT | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/ipfix/{ipfix_id}` | Update a IPFix Config (v2 |
| DELETE | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/ipfix/{ipfix_id}` | Delete IPFix config (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/mstp_instances` | Get all MSTP Instances (v2 |
| POST | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/mstp_instances` | Create a MSTP Instance (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/mstp_instances/{mstp_instance_id}` | Get MSTP Instance (v2 |
| PUT | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/mstp_instances/{mstp_instance_id}` | Update a MSTP Instance (v2 |
| DELETE | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/mstp_instances/{mstp_instance_id}` | Delete MSTP instance for an element (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/mstp_instances/{mstp_instance_id}/status` | Get MSTP Instance status for a specific id (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/multicastdynamicrps` | Get all Multicast dynamic RPs (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/multicastdynamicrps/{multicastdynamicrp_id}` | Get Multicast dynamic RP (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/multicastglobalconfigs` | Get all Multicast configs (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/multicastglobalconfigs/{config_id}` | Get Multicast config (v2 |
| PUT | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/multicastglobalconfigs/{config_id}` | Updates Multicast config (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/multicastprotocolparameters` | Get all Multicast Protocol Parameters (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/multicastroutes` | Get all Multicast routes (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/multicastrps` | Get all Multicast RP configs (v2 |
| POST | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/multicastrps` | Creates Multicast RP config (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/multicastrps/{config_id}` | Get Multicast RP config (v2 |
| PUT | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/multicastrps/{config_id}` | Updates Multicast RP config (v2 |
| DELETE | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/multicastrps/{config_id}` | Deletes Multicast RP config (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/multicastwanstatus` | Get all Multicast WAN status (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/multicastwanstatus/{wan_status_id}` | Get Multicast WAN status (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/ospfconfigs` | Get all OSPF configs (v2 |
| POST | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/ospfconfigs` | Creates OSPF config (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/ospfconfigs/{ospf_config_id}` | Get OSPF config (v2 |
| PUT | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/ospfconfigs/{ospf_config_id}` | Updates OSPF config (v2 |
| DELETE | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/ospfconfigs/{ospf_config_id}` | Deletes OSPF config (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/ospfconfigs/{ospf_config_id}/ospfdiscoveredneighbors` | Get all OSPF Discovered Neighbors (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/ospfconfigs/{ospf_config_id}/ospfreachableprefixes` | Get all OSPF Reachable Prefixes (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/ospfglobalconfigs` | Get all OSPF configs from NB (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/ospfglobalconfigs/{ospf_config_id}` | Get OSPF config from NB (v2 |
| PUT | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/ospfglobalconfigs/{ospf_config_id}` | Updates OSPF config (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/pa_advertisedprefixes` | Get Prisma Access BGP Peer advertised prefixes (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/pa_reachableprefixes` | Get Prisma Access BGP reachable prefix information (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/port_vlan_members` | Get switch port to VLAN port mapping information for an element (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/routing_aspathaccesslists` | Get all Access List for Element (v2 |
| POST | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/routing_aspathaccesslists` | Create AS-Path Access List (v2 |
| POST | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/routing_aspathaccesslists/query` | Queries db for limit number of access lists that match query params |
| GET | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/routing_aspathaccesslists/{config_id}` | Get Specific Access List (v2 |
| PUT | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/routing_aspathaccesslists/{config_id}` | Updates Access List (v2 |
| DELETE | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/routing_aspathaccesslists/{config_id}` | Delete Access List (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/routing_ipcommunitylists` | Get all Community List for Element (v2 |
| POST | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/routing_ipcommunitylists` | Create IP Community List (v2 |
| POST | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/routing_ipcommunitylists/query` | Queries db for limit number of community lists that match query params |
| GET | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/routing_ipcommunitylists/{config_id}` | Get Specific Community List (v2 |
| PUT | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/routing_ipcommunitylists/{config_id}` | Updates Community List (v2 |
| DELETE | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/routing_ipcommunitylists/{config_id}` | Delete Community List (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/routing_prefixlists` | Get all Prefix List for Element (v2 |
| POST | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/routing_prefixlists` | Create IP Prefix List (v2 |
| POST | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/routing_prefixlists/query` | Queries db for limit number of prefix lists that match query params |
| GET | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/routing_prefixlists/{config_id}` | Get Specific Prefix List (v2 |
| PUT | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/routing_prefixlists/{config_id}` | Updates Prefix List (v2 |
| DELETE | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/routing_prefixlists/{config_id}` | Delete Prefix List (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/securityzones` | Get element security zones (v2 |
| POST | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/securityzones` | Create an association between element and security zone |
| GET | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/securityzones/{security_zone_id}` | Get element security zone (v2 |
| PUT | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/securityzones/{security_zone_id}` | Update an existing element security zone (v2 |
| DELETE | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/securityzones/{security_zone_id}` | Delete an existing security zone (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/snmpagents` | Get SNMP Agent on an element (v2 |
| POST | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/snmpagents` | Create SNMP Agent (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/snmpagents/{snmpagent_id}` | get SNMP Agent (v2 |
| PUT | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/snmpagents/{snmpagent_id}` | Update SNMP Agent (v2 |
| DELETE | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/snmpagents/{snmpagent_id}` | delete SNMP Agent (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/snmptraps` | Get All SNMP Trap on an element (v2 |
| POST | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/snmptraps` | Create SNMP Trap (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/snmptraps/{snmptrap_id}` | Get SNMP trap on an element (v2 |
| PUT | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/snmptraps/{snmptrap_id}` | Update SNMP Trap (v2 |
| DELETE | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/snmptraps/{snmptrap_id}` | delete SNMP Trap (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/tacacs_plus_servers` | Get TACACS+ Servers (v2 |
| POST | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/tacacs_plus_servers` | Create TACACS+ Servers (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/tacacs_plus_servers/{tacacs_plus_server_id}` | Get TACACS+ Server (v2 |
| PUT | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/tacacs_plus_servers/{tacacs_plus_server_id}` | Update TACACS+ Server (v2 |
| DELETE | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/tacacs_plus_servers/{tacacs_plus_server_id}` | Delete TACACS+ Server (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/elements/{element_id}/vlan_port_members` | Get VLAN to switch port mapping information for an element (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/elementshells` | Get All Element Shells (v2 |
| POST | `/sdwan/v2.0/api/sites/{site_id}/elementshells` | Create an element shell (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/elementshells/{element_shell_id}` | Get Element Shell (v2 |
| PUT | `/sdwan/v2.0/api/sites/{site_id}/elementshells/{element_shell_id}` | Used for associations and element shell updates (v2 |
| DELETE | `/sdwan/v2.0/api/sites/{site_id}/elementshells/{element_shell_id}` | Delete an element shell (v2 |
| POST | `/sdwan/v2.0/api/sites/{site_id}/elementshells/{shell_id}/copy_element_configurations` | Asynchronization call to Copy Interface Configurations from element to element shell (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/elementshells/{shell_id}/copy_element_configurations/status` | Get Status of Copy Configurations process (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/extensions` | Get all site level extensions (v2 |
| POST | `/sdwan/v2.0/api/sites/{site_id}/extensions` | Create site level extension configuration (v2 |
| POST | `/sdwan/v2.0/api/sites/{site_id}/extensions/query` | Query site level extensions that match query params (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/extensions/{extension_id}` | Get a site level extension (v2 |
| PUT | `/sdwan/v2.0/api/sites/{site_id}/extensions/{extension_id}` | Update site level extension configuration (v2 |
| DELETE | `/sdwan/v2.0/api/sites/{site_id}/extensions/{extension_id}` | Delete a specific extension associated with a site (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/flowexport_status` | Get flow logging status for a site (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/hubserviceendpoints` | Get HubServiceEndpoint for a Site of a given tenant by tenant ID and site ID (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/ipfixlocalprefixes` | Get all IPFix site prefix association (v2 |
| POST | `/sdwan/v2.0/api/sites/{site_id}/ipfixlocalprefixes` | Create a IPFix site prefix association (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/ipfixlocalprefixes/{prefix_id}` | Get IPFix site prefix association (v2 |
| PUT | `/sdwan/v2.0/api/sites/{site_id}/ipfixlocalprefixes/{prefix_id}` | Update a IPFix site prefix association (v2 |
| DELETE | `/sdwan/v2.0/api/sites/{site_id}/ipfixlocalprefixes/{prefix_id}` | Delete a IPFix site prefix association (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/localprefixset` | GET the site local prefix set (v2 |
| POST | `/sdwan/v2.0/api/sites/{site_id}/microsegments` | Create microsegment (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/microsegments/{microsegment_id}` | Get microsegment by ID (v2 |
| PUT | `/sdwan/v2.0/api/sites/{site_id}/microsegments/{microsegment_id}` | Update microsegment (v2 |
| DELETE | `/sdwan/v2.0/api/sites/{site_id}/microsegments/{microsegment_id}` | Delete microsegment (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/multicastsourcesiderps` | Get multicast source side RPs (v2 |
| POST | `/sdwan/v2.0/api/sites/{site_id}/multicastsourcesiderps/query` | Query multicast source side RPs (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/multicastsourcesiderps/{rp_id}` | Get multicast source side RP (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/multicastsourcesiteconfigs` | Get multicast source site configs (v2 |
| POST | `/sdwan/v2.0/api/sites/{site_id}/multicastsourcesiteconfigs` | Create multicast source site config (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/multicastsourcesiteconfigs/{config_id}` | Get multicast source site config (v2 |
| PUT | `/sdwan/v2.0/api/sites/{site_id}/multicastsourcesiteconfigs/{config_id}` | Update multicast source site config (v2 |
| DELETE | `/sdwan/v2.0/api/sites/{site_id}/multicastsourcesiteconfigs/{config_id}` | Delete multicast source site config (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/natlocalprefixes` | Get site NAT prefixes (v2 |
| POST | `/sdwan/v2.0/api/sites/{site_id}/natlocalprefixes` | Create an association between site and NAT Prefix |
| GET | `/sdwan/v2.0/api/sites/{site_id}/natlocalprefixes/{prefix_id}` | Get site NAT prefix (v2 |
| PUT | `/sdwan/v2.0/api/sites/{site_id}/natlocalprefixes/{prefix_id}` | Update an existing Site NAT Local prefix Association (v2 |
| DELETE | `/sdwan/v2.0/api/sites/{site_id}/natlocalprefixes/{prefix_id}` | Delete an existing Site NAT prefix (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/networkpolicylocalprefixes` | Get site Network policy prefix associations (v2 |
| POST | `/sdwan/v2.0/api/sites/{site_id}/networkpolicylocalprefixes` | Create an association between site and Network local Prefix |
| GET | `/sdwan/v2.0/api/sites/{site_id}/networkpolicylocalprefixes/{prefix_id}` | Get site Network policy local prefix association (v2 |
| PUT | `/sdwan/v2.0/api/sites/{site_id}/networkpolicylocalprefixes/{prefix_id}` | Update an existing Site Network policy local prefix (v2 |
| DELETE | `/sdwan/v2.0/api/sites/{site_id}/networkpolicylocalprefixes/{prefix_id}` | Delete an existing Site Network Policy local prefix association (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/ngfwsecuritypolicylocalprefixes` | Get all security policy v2 local prefix site association for a site (v2 |
| POST | `/sdwan/v2.0/api/sites/{site_id}/ngfwsecuritypolicylocalprefixes` | Create a security policy V2 local prefix site association (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/ngfwsecuritypolicylocalprefixes/{prefix_id}` | Get an existing security policy v2 local prefix assocation by its ID (v2 |
| PUT | `/sdwan/v2.0/api/sites/{site_id}/ngfwsecuritypolicylocalprefixes/{prefix_id}` | Update an existing security policy V2 local prefix site association (v2 |
| DELETE | `/sdwan/v2.0/api/sites/{site_id}/ngfwsecuritypolicylocalprefixes/{prefix_id}` | Delete an existing security policy v2 local prefix site association (v2 |
| POST | `/sdwan/v2.0/api/sites/{site_id}/operations` | Handle operations on site |
| GET | `/sdwan/v2.0/api/sites/{site_id}/pathprefixdistributionfilterassociation` | GET Path Prefix Distribution Filter Association (v2 |
| POST | `/sdwan/v2.0/api/sites/{site_id}/pathprefixdistributionfilterassociation` | Create Path Prefix Distribution Filter Association  List (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/pathprefixdistributionfilterassociation/{pathprefixdistributionfilterassociation_id}` | Get Path Prefix Distribution Filter Association (v2 |
| PUT | `/sdwan/v2.0/api/sites/{site_id}/pathprefixdistributionfilterassociation/{pathprefixdistributionfilterassociation_id}` | Update Path Prefix Distribution Filter Association (v2 |
| DELETE | `/sdwan/v2.0/api/sites/{site_id}/pathprefixdistributionfilterassociation/{pathprefixdistributionfilterassociation_id}` | Delete Path Prefix Distribution Filter Association (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/pathprefixdistributionfilters` | GET Path Prefix Distribution Filter List (v2 |
| POST | `/sdwan/v2.0/api/sites/{site_id}/pathprefixdistributionfilters` | Create Path Prefix Distribution Filters List (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/pathprefixdistributionfilters/{pathprefixdistributionfilter_id}` | Get Path Prefix Distribution filters List (v2 |
| PUT | `/sdwan/v2.0/api/sites/{site_id}/pathprefixdistributionfilters/{pathprefixdistributionfilter_id}` | Update Path Prefix Distribution Filters List (v2 |
| DELETE | `/sdwan/v2.0/api/sites/{site_id}/pathprefixdistributionfilters/{pathprefixdistributionfilter_id}` | Delete Path Prefix Distribution Filters List (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/peersites/{peer_site_id}/pathprefixes` | Get Path Prefixes (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/prefixdistributionspokelists` | GET Prefix Distribution Spoke List (v2 |
| POST | `/sdwan/v2.0/api/sites/{site_id}/prefixdistributionspokelists` | Create Prefix Distribution Spoke List (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/prefixdistributionspokelists/{prefixdistributionspokelist_id}` | Get Prefix Distribution Spoke List (v2 |
| PUT | `/sdwan/v2.0/api/sites/{site_id}/prefixdistributionspokelists/{prefixdistributionspokelist_id}` | Update Prefix Distribution Spoke List (v2 |
| DELETE | `/sdwan/v2.0/api/sites/{site_id}/prefixdistributionspokelists/{prefixdistributionspokelist_id}` | Delete Prefix Distribution Spoke List (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/prefixfilters` | Get site security filters (v2 |
| POST | `/sdwan/v2.0/api/sites/{site_id}/prefixfilters` | Create an association between site and security prefix filter |
| POST | `/sdwan/v2.0/api/sites/{site_id}/prefixfilters/query` | Query security prefix filter for NB API |
| GET | `/sdwan/v2.0/api/sites/{site_id}/prefixfilters/{filter_id}` | Get site security prefix filter (v2 |
| PUT | `/sdwan/v2.0/api/sites/{site_id}/prefixfilters/{filter_id}` | Update an existing security prefix filter (v2 |
| DELETE | `/sdwan/v2.0/api/sites/{site_id}/prefixfilters/{filter_id}` | Delete an existing security prefix filter (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/prioritypolicylocalprefixes` | Get site Priority policy prefix associations (v2 |
| POST | `/sdwan/v2.0/api/sites/{site_id}/prioritypolicylocalprefixes` | Create an association between site and Priority local Prefix |
| GET | `/sdwan/v2.0/api/sites/{site_id}/prioritypolicylocalprefixes/{prefix_id}` | Get site Priority policy local prefix association (v2 |
| PUT | `/sdwan/v2.0/api/sites/{site_id}/prioritypolicylocalprefixes/{prefix_id}` | Update an existing Site Priority policy local prefix (v2 |
| DELETE | `/sdwan/v2.0/api/sites/{site_id}/prioritypolicylocalprefixes/{prefix_id}` | Delete an existing Site Priority Policy local prefix association (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/prismaaccess_configs` | Get all Prisma Access Configs for a site (v2 |
| POST | `/sdwan/v2.0/api/sites/{site_id}/prismaaccess_configs` | Create a Prisma Access Config with remote networks and security processing node (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/prismaaccess_configs/{config_id}` | Get A Prisma Access Configs for a site (v2 |
| PUT | `/sdwan/v2.0/api/sites/{site_id}/prismaaccess_configs/{config_id}` | Update a Prisma Access Config with remote networks and security processing node (v2 |
| DELETE | `/sdwan/v2.0/api/sites/{site_id}/prismaaccess_configs/{config_id}` | Delete a Prisma Access Config with remote networks and security processing node (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/prismasase_connections/{prismasase_connection_id}/status` | Get a specific SASE connection status (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/serviceconnections` | Get ServiceConnections for a given tenant and hub site (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/siteciphers` | Get site ciphers (v2 |
| PUT | `/sdwan/v2.0/api/sites/{site_id}/siteciphers` | Update site cipher (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/sitesecurityzones` | Get site security zones (v2 |
| POST | `/sdwan/v2.0/api/sites/{site_id}/sitesecurityzones` | Create an association between site and security zone |
| POST | `/sdwan/v2.0/api/sites/{site_id}/sitesecurityzones/query` | Query security zone for NB API |
| GET | `/sdwan/v2.0/api/sites/{site_id}/sitesecurityzones/{zone_id}` | Get site security zone (v2 |
| PUT | `/sdwan/v2.0/api/sites/{site_id}/sitesecurityzones/{zone_id}` | Update an existing security zone (v2 |
| DELETE | `/sdwan/v2.0/api/sites/{site_id}/sitesecurityzones/{zone_id}` | Delete an existing security zone (v2 |
| POST | `/sdwan/v2.0/api/sites/{site_id}/snapshots` | Generate a snapshot of a particular site (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/snapshots/{snapshot_id}` | Retrieve yaml configuration by ID (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/snapshots/{snapshot_id}/status` | Status of the job (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/spokeclusters` | Get all spokeclusters (v2 |
| POST | `/sdwan/v2.0/api/sites/{site_id}/spokeclusters` | Create Spoke Cluster (v2 |
| POST | `/sdwan/v2.0/api/sites/{site_id}/spokeclusters/query` | Query Spoke Clusters |
| GET | `/sdwan/v2.0/api/sites/{site_id}/spokeclusters/{spoke_cluster_id}` | Get spoke cluster details (v2 |
| PUT | `/sdwan/v2.0/api/sites/{site_id}/spokeclusters/{spoke_cluster_id}` | Update Spoke Cluster (v2 |
| DELETE | `/sdwan/v2.0/api/sites/{site_id}/spokeclusters/{spoke_cluster_id}` | Delete spoke cluster |
| POST | `/sdwan/v2.0/api/sites/{site_id}/spokeclusters/{spoke_cluster_id}/operations` | Handle operations on spokecluster |
| GET | `/sdwan/v2.0/api/sites/{site_id}/spokeclusters/{spoke_cluster_id}/status` | Get Spoke Cluster Status |
| GET | `/sdwan/v2.0/api/sites/{site_id}/status` | Get site status (v2 |
| GET | `/sdwan/v2.0/api/sites/{site_id}/waninterfaces/{wan_interface_id}/correlationevents` | Get WAN Interface correlation events |
| GET | `/sdwan/v2.0/api/sites/{site_id}/wanpaths` | GET anynet link (v2 |
| POST | `/sdwan/v2.0/api/sitesecurityzones/query` | Query security zone |
| POST | `/sdwan/v2.0/api/sitesnapshots` | Create or retry a site deployment (v2 |
| POST | `/sdwan/v2.0/api/sitesnapshots/query` | Query import jobs with filters (v2 |
| GET | `/sdwan/v2.0/api/sitesnapshots/{sitesnapshot_id}` | Retrieve deployment status by ID (v2 |
| GET | `/sdwan/v2.0/api/skus` | Get all licenses skus for a tenant (v2 |
| GET | `/sdwan/v2.0/api/skus/{sku_id}` | Get all licenses skus for a tenant (v2 |
| POST | `/sdwan/v2.0/api/snmpdiscoverystartnodes/query` | Query Start Network Node based on parameters (v2 |
| POST | `/sdwan/v2.0/api/softwarehistory/query` | Queries db for all software download done by a tenant (v2 |
| GET | `/sdwan/v2.0/api/spnnpnsitemigration/remotenetworks` | Get all easy onboarding created remote networks for a tenant (v2 |
| POST | `/sdwan/v2.0/api/spnnpnsitemigration/remotenetworks/query` | Get all easy onboarding created remote networks for a tenant (v2 |
| POST | `/sdwan/v2.0/api/spokeclusters/query` | Query Spoke Clusters |
| POST | `/sdwan/v2.0/api/spokeclusters/status/query` | Query Spoke Clusters Status (v2 |
| GET | `/sdwan/v2.0/api/spywareprofiles` | Get all Spyware Security Profiles by tenant ID (v2 |
| GET | `/sdwan/v2.0/api/spywareprofiles/{profile_id}` | Get an existing Spyware Security Profile by tenant ID and its ID (v2 |
| GET | `/sdwan/v2.0/api/syslogserverprofiles` | Get Syslog Server Profiles (v2 |
| POST | `/sdwan/v2.0/api/syslogserverprofiles` | Create Syslog Server Profile (v2 |
| GET | `/sdwan/v2.0/api/syslogserverprofiles/{profile_id}` | Get Syslog Server Profile (v2 |
| PUT | `/sdwan/v2.0/api/syslogserverprofiles/{profile_id}` | Update Syslog Server Profile (v2 |
| DELETE | `/sdwan/v2.0/api/syslogserverprofiles/{profile_id}` | Delete Syslog Server Profile (v2 |
| GET | `/sdwan/v2.0/api/tacacs_plus_profiles` | Get TACACS+ Profiles (v2 |
| POST | `/sdwan/v2.0/api/tacacs_plus_profiles` | Create TACACS+ Profile (v2 |
| GET | `/sdwan/v2.0/api/tacacs_plus_profiles/{profile_id}` | Get TACACS+ Profile (v2 |
| PUT | `/sdwan/v2.0/api/tacacs_plus_profiles/{profile_id}` | Update TACACS+ Profile (v2 |
| DELETE | `/sdwan/v2.0/api/tacacs_plus_profiles/{profile_id}` | Delete TACACS+ Profile (v2 |
| GET | `/sdwan/v2.0/api/templates/ntp` | Get all existing NTP Template of tenant |
| POST | `/sdwan/v2.0/api/templates/ntp` | Create a new NTP Template (v2 |
| GET | `/sdwan/v2.0/api/templates/ntp/{ntp_id}` | Get an existing NTP Template (v2 |
| PUT | `/sdwan/v2.0/api/templates/ntp/{ntp_id}` | Update an existing NTP Template (v2 |
| DELETE | `/sdwan/v2.0/api/templates/ntp/{ntp_id}` | Delete an existing NTP Template (v2 |
| GET | `/sdwan/v2.0/api/tenantpassageconfigs` | Get tenant passage configuration from NB (v2 |
| DELETE | `/sdwan/v2.0/api/tenantpassageconfigs/{passage_config_id}` | Deletes tenant passage configuration from NB (v2 |
| POST | `/sdwan/v2.0/api/tenants/{client_id}/logout` | Logout api for esp client |
| POST | `/sdwan/v2.0/api/tenants/{esp_tenant_id}/monitor/aggregates/healthscore` | Aggregate HealthScore (v2 |
| POST | `/sdwan/v2.0/api/threatmetadata/query` | Query Threat Metadata |
| GET | `/sdwan/v2.0/api/toolkitsessions` | Get All Active/closed Sessions details (v2 |
| POST | `/sdwan/v2.0/api/toolkitsessions/query` | Query db for sessions that match query parameters (v2 |
| POST | `/sdwan/v2.0/api/topology/links/query` | Query topology links (paginated) (v2 |
| POST | `/sdwan/v2.0/api/topology/nodes/query` | Query topology nodes (paginated) (v2 |
| POST | `/sdwan/v2.0/api/upgrade_status/query` | Query Machine Upgrade Status (v2 |
| POST | `/sdwan/v2.0/api/urlcategories/query` | Query URL Categories |
| GET | `/sdwan/v2.0/api/urlcustomcategories` | Get all custom URL categories for a tenant (v2 |
| GET | `/sdwan/v2.0/api/urlcustomcategories/{url_id}` | Get a custom URL category for a tenant (v2 |
| GET | `/sdwan/v2.0/api/urlfilteringconfigs` | Get the URL filtering config for a tenant (v2 |
| GET | `/sdwan/v2.0/api/urlfilteringprofiles` | Get all URL Filtering Profiles by tenant ID (v2 |
| GET | `/sdwan/v2.0/api/urlfilteringprofiles/{profile_id}` | Get an existing URL Filtering Profile by tenant ID and its ID (v2 |
| GET | `/sdwan/v2.0/api/useridagents` | Get All User ID Agents (v2 |
| POST | `/sdwan/v2.0/api/useridagents` | Create User ID Agent (v2 |
| POST | `/sdwan/v2.0/api/useridagents/query` | Query User ID Agents |
| GET | `/sdwan/v2.0/api/useridagents/{useridagent_id}` | Get User ID Agent (v2 |
| PUT | `/sdwan/v2.0/api/useridagents/{useridagent_id}` | Update User ID Agent (v2 |
| DELETE | `/sdwan/v2.0/api/useridagents/{useridagent_id}` | Delete User ID Agent (v2 |
| GET | `/sdwan/v2.0/api/users` | Get Users |
| POST | `/sdwan/v2.0/api/users` | Create an user identity |
| GET | `/sdwan/v2.0/api/users/{user_id}` | Get an user identity |
| PUT | `/sdwan/v2.0/api/users/{user_id}` | Put an user identity |
| DELETE | `/sdwan/v2.0/api/users/{user_id}` | Delete an user identity |
| GET | `/sdwan/v2.0/api/vfflicenses` | Get all Vff Licenses for Tenant (v2 |
| POST | `/sdwan/v2.0/api/vfflicenses/rquery` | Query and get Vff License (v2 |
| POST | `/sdwan/v2.0/api/vfflicenses/tokens/query` | Query Tenant Vff License Tokens (v2 |
| GET | `/sdwan/v2.0/api/vfflicenses/{license_id}` | Get specific Vff Licenses for Tenant (v2 |
| POST | `/sdwan/v2.0/api/vfflicenses/{license_id}/operations` | Vff operation (v2 |
| GET | `/sdwan/v2.0/api/vfflicenses/{license_id}/status` | Get status for Vff License (v2 |
| GET | `/sdwan/v2.0/api/vfflicenses/{license_id}/tokens` | Get all Tenant Vff License Tokens (v2 |
| POST | `/sdwan/v2.0/api/vfflicenses/{license_id}/tokens` | Create Tenant Vff License Token (v2 |
| GET | `/sdwan/v2.0/api/vfflicenses/{license_id}/tokens/{token_id}` | Get specific Tenant Vff License Token (v2 |
| PUT | `/sdwan/v2.0/api/vfflicenses/{license_id}/tokens/{token_id}` | Update Tenant Vff License Token (v2 |
| POST | `/sdwan/v2.0/api/vfflicensesstatus/rquery` | Query and get Vff License State (v2 |
| POST | `/sdwan/v2.0/api/vpnlinks/query` | Query db for VPNLinks that match query parameters (v2 |
| POST | `/sdwan/v2.0/api/vpnlinks/{vpn_link_id}/operations` | Perform an operation on a VPN link (v2 |
| GET | `/sdwan/v2.0/api/vpnlinks/{vpn_link_id}/state` | Get the VPNLink admin state (v2 |
| PUT | `/sdwan/v2.0/api/vpnlinks/{vpn_link_id}/state` | Change the VPNLink admin state (v2 |
| GET | `/sdwan/v2.0/api/vrfcontextprofiles` | Get All VRF Context Profiles (v2 |
| POST | `/sdwan/v2.0/api/vrfcontextprofiles` | Create a new VRF context profile (v2 |
| POST | `/sdwan/v2.0/api/vrfcontextprofiles/query` | Query VRF Context Profiles (v2 |
| GET | `/sdwan/v2.0/api/vrfcontextprofiles/{vrf_context_profile_id}` | Get VRF Context Profile (v2 |
| PUT | `/sdwan/v2.0/api/vrfcontextprofiles/{vrf_context_profile_id}` | Update VRF Context Profile (v2 |
| DELETE | `/sdwan/v2.0/api/vrfcontextprofiles/{vrf_context_profile_id}` | Delete VRF Context Profile (v2 |
| GET | `/sdwan/v2.0/api/vrfcontexts` | Get VRF segments (v2 |
| POST | `/sdwan/v2.0/api/vrfcontexts` | Create a new VRF context (v2 |
| POST | `/sdwan/v2.0/api/vrfcontexts/query` | Query VRF Contexts (v2 |
| GET | `/sdwan/v2.0/api/vrfcontexts/{vrf_context_id}` | Get VRF segment (v2 |
| PUT | `/sdwan/v2.0/api/vrfcontexts/{vrf_context_id}` | Update VRF Context (v2 |
| DELETE | `/sdwan/v2.0/api/vrfcontexts/{vrf_context_id}` | Delete VRF segment (v2 |
| GET | `/sdwan/v2.0/api/vulnerabilityprofiles` | Get all Vulnerability Security Profiles by tenant ID (v2 |
| GET | `/sdwan/v2.0/api/vulnerabilityprofiles/{profile_id}` | Get an existing Vulnerability Security Profile by tenant ID and its ID (v2 |
| POST | `/sdwan/v2.0/api/waninterfaces/correlationevents/query` | Query WAN Interface correlation events |
| GET | `/sdwan/v2.0/api/wannetworks` | Get all tenant WAN networks (v2 |
| POST | `/sdwan/v2.0/api/wannetworks` | Create a new WAN (v2 |
| POST | `/sdwan/v2.0/api/wannetworks/query` | Query db for WAN networks that match query parameters (v2 |
| GET | `/sdwan/v2.0/api/wannetworks/{wan_network_id}` | Get an existing WAN (v2 |
| PUT | `/sdwan/v2.0/api/wannetworks/{wan_network_id}` | Update an existing WAN (v2 |
| DELETE | `/sdwan/v2.0/api/wannetworks/{wan_network_id}` | Delete an existing WAN (v2 |
| GET | `/sdwan/v2.0/api/wanoverlays` | Get app/wan contexts (v2 |
| POST | `/sdwan/v2.0/api/wanoverlays` | Create a new app/wan context (v2 |
| GET | `/sdwan/v2.0/api/wanoverlays/{wan_overlay_id}` | Get app/wan context (v2 |
| PUT | `/sdwan/v2.0/api/wanoverlays/{wan_overlay_id}` | Update app/wan context (v2 |
| DELETE | `/sdwan/v2.0/api/wanoverlays/{wan_overlay_id}` | Delete app/wan context (v2 |
| GET | `/sdwan/v2.0/api/ws/extensions` | Get all extensions from NB (v2 |
| POST | `/sdwan/v2.0/api/ws/extensions` | Create extension configuration (v2 |
| POST | `/sdwan/v2.0/api/ws/extensions/query` | Queries db for limit number of tenant extensions that match the query params |
| GET | `/sdwan/v2.0/api/ws/extensions/{extension_id}` | Get extension from NB (v2 |
| PUT | `/sdwan/v2.0/api/ws/extensions/{extension_id}` | Update extensions configuration (v2 |
| DELETE | `/sdwan/v2.0/api/ws/extensions/{extension_id}` | Delete extension (v2 |
| POST | `/sdwan/v2.1/api/activeuserips/query` | Query active user mappings of tenant (v2 |
| POST | `/sdwan/v2.1/api/anynetlinks/correlationevents/query` | Query AnynetLink correlation events |
| GET | `/sdwan/v2.1/api/anynetlinks/{anynetlink_id}/correlationevents` | Get AnynetLink correlation events |
| GET | `/sdwan/v2.1/api/appdefs_version` | Get application version for a tenant (v2 |
| GET | `/sdwan/v2.1/api/appdefs_version/{vid}` | Get system application definitions (v2 |
| PUT | `/sdwan/v2.1/api/appdefs_version/{vid}` | Change standard apps version (v2 |
| GET | `/sdwan/v2.1/api/auditlog` | Get audit logs for given tenant (v2 |
| POST | `/sdwan/v2.1/api/auditlog/query` | Get audit logs for given tenant as per specified query filters (v2 |
| GET | `/sdwan/v2.1/api/auditlog/{auditlog_id}` | Get audit logs for given tenant and audit log id (v2 |
| POST | `/sdwan/v2.1/api/bgppeers/status/query` | Queries the BGP Peers Status (v2 |
| GET | `/sdwan/v2.1/api/cellular_module_images` | Get existing element cellular module images (v2 |
| GET | `/sdwan/v2.1/api/cellular_module_images/{image_id}` | Get information about a element cellular module image (v2 |
| POST | `/sdwan/v2.1/api/cellular_modules/status/query` | Queries db for limit number of cellular module status that match query params |
| GET | `/sdwan/v2.1/api/clients` | Get esp tenant clients details for tenant id (v2 |
| GET | `/sdwan/v2.1/api/clients/{client_id}/roles` | Get a list of client custom roles (v2 |
| GET | `/sdwan/v2.1/api/clients/{client_id}/roles/{role_id}` | Get a client custom role (v2 |
| GET | `/sdwan/v2.1/api/directoryservices` | Get directory service details of tenant (v2 |
| POST | `/sdwan/v2.1/api/directoryservices` | Create Directory Service (v2 |
| PUT | `/sdwan/v2.1/api/directoryservices/{directory_service_id}` | Update Directory Service (v2 |
| DELETE | `/sdwan/v2.1/api/directoryservices/{directory_service_id}` | Delete Directory Service (v2 |
| GET | `/sdwan/v2.1/api/directoryusers` | Get users of tenant (v2 |
| POST | `/sdwan/v2.1/api/directoryusers/query` | Query users |
| GET | `/sdwan/v2.1/api/directoryusers/{user_id}` | Get a specific user or of tenant (v2 |
| GET | `/sdwan/v2.1/api/dnsserviceprofiles` | Read all DNS service profiles (v2 |
| POST | `/sdwan/v2.1/api/dnsserviceprofiles` | Create a new DNS service profile (v2 |
| POST | `/sdwan/v2.1/api/dnsserviceprofiles/query` | Query DNS service profile based on parameters (v2 |
| GET | `/sdwan/v2.1/api/dnsserviceprofiles/{dnsservice_role_id}` | Get a DNS service profile (v2 |
| PUT | `/sdwan/v2.1/api/dnsserviceprofiles/{dnsservice_role_id}` | Update a DNS service profile (v2 |
| DELETE | `/sdwan/v2.1/api/dnsserviceprofiles/{dnsservice_role_id}` | Delete a DNS service profile (v2 |
| POST | `/sdwan/v2.1/api/elements/correlationevents/query` | Query element correlation events |
| GET | `/sdwan/v2.1/api/elements/{element_id}/cellular_modules/{cellular_module_id}/status` | Get cellular module status (v2 |
| GET | `/sdwan/v2.1/api/elements/{element_id}/elementaccessconfigs` | Get all element ElementAccess Config (v2 |
| POST | `/sdwan/v2.1/api/elements/{element_id}/elementaccessconfigs` | Post element access config (v2 |
| GET | `/sdwan/v2.1/api/elements/{element_id}/elementaccessconfigs/{element_access_id}` | Get specific element's Access Config (v2 |
| PUT | `/sdwan/v2.1/api/elements/{element_id}/elementaccessconfigs/{element_access_id}` | Update an Access Config on particular element |
| POST | `/sdwan/v2.1/api/elements/{element_id}/fips_mode_change_operations` | Change Mode of an element from FIPS to Non-FIPS or vice-versa |
| GET | `/sdwan/v2.1/api/elements/{element_id}/ntp` | Get all element NTP (v2 |
| GET | `/sdwan/v2.1/api/elements/{element_id}/ntp/{ntp_id}` | Get specific element NTP (v2 |
| PUT | `/sdwan/v2.1/api/elements/{element_id}/ntp/{ntp_id}` | Update an existing element NTP |
| GET | `/sdwan/v2.1/api/elements/{element_id}/software/status` | Get all software upgrade status (up to 5) started by the tenant user (v2 |
| POST | `/sdwan/v2.1/api/elementsecurityzones/query` | Query element security zones |
| POST | `/sdwan/v2.1/api/elementshells/query` | Queries db for limit number of element shells that match query params |
| GET | `/sdwan/v2.1/api/elementusers` | Get all element User (v2 |
| POST | `/sdwan/v2.1/api/elementusers` | Create Element User (v2 |
| GET | `/sdwan/v2.1/api/elementusers/{user_id}` | Get specific element User (v2 |
| PUT | `/sdwan/v2.1/api/elementusers/{user_id}` | Update an existing element user |
| DELETE | `/sdwan/v2.1/api/elementusers/{user_id}` | Delete element user (v2 |
| GET | `/sdwan/v2.1/api/elementusers/{user_id}/access` | Get all accesses for a particular user (v2 |
| POST | `/sdwan/v2.1/api/elementusers/{user_id}/access` | Grant Specific role to Element user on specific element (v2 |
| GET | `/sdwan/v2.1/api/elementusers/{user_id}/access/{access_id}` | Get specific element User access (v2 |
| PUT | `/sdwan/v2.1/api/elementusers/{user_id}/access/{access_id}` | Update an existing element user access |
| DELETE | `/sdwan/v2.1/api/elementusers/{user_id}/access/{access_id}` | Delete element user Access (v2 |
| GET | `/sdwan/v2.1/api/elementusers/{user_id}/password` | Get element user password (v2 |
| GET | `/sdwan/v2.1/api/enterpriseprefixset` | GET the tenant enterprise prefix set (v2 |
| PUT | `/sdwan/v2.1/api/enterpriseprefixset` | Update the tenant enterprise prefix set (v2 |
| POST | `/sdwan/v2.1/api/eventcorrelationpolicyrules/query` | Queries db for limit number of event correlation policyrules that match query params |
| GET | `/sdwan/v2.1/api/eventcorrelationpolicysets/{policy_set_id}/eventcorrelationpolicyrules` | Get all event correlation policyrules (v2 |
| POST | `/sdwan/v2.1/api/eventcorrelationpolicysets/{policy_set_id}/eventcorrelationpolicyrules` | Create event correlation policyrule configuration (v2 |
| GET | `/sdwan/v2.1/api/eventcorrelationpolicysets/{policy_set_id}/eventcorrelationpolicyrules/{policy_rule_id}` | Get event correlation policy rule (v2 |
| PUT | `/sdwan/v2.1/api/eventcorrelationpolicysets/{policy_set_id}/eventcorrelationpolicyrules/{policy_rule_id}` | Update event correlation policyrule configuration (v2 |
| DELETE | `/sdwan/v2.1/api/eventcorrelationpolicysets/{policy_set_id}/eventcorrelationpolicyrules/{policy_rule_id}` | Delete specific event correlation policy rule (v2 |
| POST | `/sdwan/v2.1/api/events/summary` | EventsSummaryAPI (v2 |
| POST | `/sdwan/v2.1/api/interfaces/correlationevents/query` | Query Interface correlation events |
| GET | `/sdwan/v2.1/api/machines/{machine_id}/machinesystemstatus` | Get Machine system status for a tenant (v2 |
| GET | `/sdwan/v2.1/api/machines/{machine_id}/recovery_tokens` | Get recovery token for a machine (v2 |
| POST | `/sdwan/v2.1/api/machines/{machine_id}/recovery_tokens` | Create a Recovery Token for Fips change mode (v2 |
| PUT | `/sdwan/v2.1/api/machines/{machine_id}/recovery_tokens/{token_id}` | Update Recovery Token for Fips change mode (v2 |
| GET | `/sdwan/v2.1/api/machines/{machine_id}/state` | Get Machine state (v2 |
| GET | `/sdwan/v2.1/api/multicastpeergroups` | Get multicast peer groups (v2 |
| POST | `/sdwan/v2.1/api/multicastpeergroups` | Create multicast peer group (v2 |
| GET | `/sdwan/v2.1/api/multicastpeergroups/{peer_group_id}` | Get multicast peer group (v2 |
| PUT | `/sdwan/v2.1/api/multicastpeergroups/{peer_group_id}` | Update multicast peer group (v2 |
| DELETE | `/sdwan/v2.1/api/multicastpeergroups/{peer_group_id}` | Delete multicast peer group (v2 |
| GET | `/sdwan/v2.1/api/networkpolicyglobalprefixes` | Get all Network policy global prefixes |
| POST | `/sdwan/v2.1/api/networkpolicyglobalprefixes` | Create a new global prefix |
| POST | `/sdwan/v2.1/api/networkpolicyglobalprefixes/query` | Query Network Global Prefixes |
| GET | `/sdwan/v2.1/api/networkpolicyglobalprefixes/{prefix_id}` | Get a specific Network Policy global prefix |
| PUT | `/sdwan/v2.1/api/networkpolicyglobalprefixes/{prefix_id}` | Update a Network global prefix |
| DELETE | `/sdwan/v2.1/api/networkpolicyglobalprefixes/{prefix_id}` | Delete a Network Policy Global Prefix |
| POST | `/sdwan/v2.1/api/networkpolicylocalprefixes/query` | Query site network prefix association |
| GET | `/sdwan/v2.1/api/ngfwsecuritypolicyglobalprefixes` | Get all Security Policy V2 Global Prefixes for a tenant (v2 |
| POST | `/sdwan/v2.1/api/ngfwsecuritypolicyglobalprefixes` | Create an Security Policy V2 Global Prefix (v2 |
| POST | `/sdwan/v2.1/api/ngfwsecuritypolicyglobalprefixes/query` | Query Security Policy V2 Global Prefixes of a tenant (v2 |
| GET | `/sdwan/v2.1/api/ngfwsecuritypolicyglobalprefixes/{prefix_id}` | Get a Security Policy V2 Global Prefix by tenant ID and its ID (v2 |
| PUT | `/sdwan/v2.1/api/ngfwsecuritypolicyglobalprefixes/{prefix_id}` | Update an existing Security Policy V2 Global Prefix (v2 |
| DELETE | `/sdwan/v2.1/api/ngfwsecuritypolicyglobalprefixes/{prefix_id}` | Delete a Security Policy V2 Local Prefix by tenant ID and its ID (v2 |
| POST | `/sdwan/v2.1/api/ngfwsecuritypolicylocalprefixes/query` | Query security policy v2 local prefix site associations of a tenant (v2 |
| GET | `/sdwan/v2.1/api/operators` | Get a list of tenant operators (v2 |
| POST | `/sdwan/v2.1/api/operators` | Create a tenant operator (v2 |
| GET | `/sdwan/v2.1/api/operators/{operator_id}` | Get a tenant operator (v2 |
| PUT | `/sdwan/v2.1/api/operators/{operator_id}` | Update a tenant operator (v2 |
| PATCH | `/sdwan/v2.1/api/operators/{operator_id}` | Patch a tenant operator (v2 |
| DELETE | `/sdwan/v2.1/api/operators/{operator_id}` | Delete a tenant operator (v2 |
| GET | `/sdwan/v2.1/api/operators/{operator_id}/authtokens` | Get a list of auth tokens (v2 |
| POST | `/sdwan/v2.1/api/operators/{operator_id}/authtokens` | Create an auth token (v2 |
| GET | `/sdwan/v2.1/api/operators/{operator_id}/authtokens/{authtoken_id}` | Get an auth token (v2 |
| DELETE | `/sdwan/v2.1/api/operators/{operator_id}/authtokens/{authtoken_id}` | Delete an auth token (v2 |
| GET | `/sdwan/v2.1/api/operators/{operator_id}/clients/{client_id}/permissions` | Get esp operator permissions assigned under a client (v2 |
| PUT | `/sdwan/v2.1/api/operators/{operator_id}/clients/{client_id}/permissions` | Create or update esp operator permissions assigned under a client (v2 |
| DELETE | `/sdwan/v2.1/api/operators/{operator_id}/clients/{client_id}/permissions` | Delete esp operator permissions assigned under a client (v2 |
| POST | `/sdwan/v2.1/api/ospfconfigs/query` | Query OSPF config (v2 |
| GET | `/sdwan/v2.1/api/pathgroups` | get all Path Groups for a tenant |
| POST | `/sdwan/v2.1/api/pathgroups` | Create a Path Group for a tenant |
| POST | `/sdwan/v2.1/api/pathgroups/query` | Queries db for limit number of network contexts that match query params |
| GET | `/sdwan/v2.1/api/pathgroups/{path_group_id}` | get A Path Group of a tenant |
| PUT | `/sdwan/v2.1/api/pathgroups/{path_group_id}` | Update A Path Group of a tenant |
| DELETE | `/sdwan/v2.1/api/pathgroups/{path_group_id}` | Delete A Path Group of a tenant |
| GET | `/sdwan/v2.1/api/perfmgmtthresholdprofiles` | Get ThreholdProfileList (v2 |
| POST | `/sdwan/v2.1/api/perfmgmtthresholdprofiles` | Create a new Threshold Profile (v2 |
| POST | `/sdwan/v2.1/api/perfmgmtthresholdprofiles/query` | Queries db for limit number of tenant level threshold profiles that match query params |
| GET | `/sdwan/v2.1/api/perfmgmtthresholdprofiles/{profile_id}` | Get a ThresholdProfile (v2 |
| PUT | `/sdwan/v2.1/api/perfmgmtthresholdprofiles/{profile_id}` | Update a Threshold Profile (v2 |
| DELETE | `/sdwan/v2.1/api/perfmgmtthresholdprofiles/{profile_id}` | Delete a Threshold Profile (v2 |
| GET | `/sdwan/v2.1/api/prioritypolicyglobalprefixes` | Get all Priority policy prefixes |
| POST | `/sdwan/v2.1/api/prioritypolicyglobalprefixes` | Create a new global prefix |
| POST | `/sdwan/v2.1/api/prioritypolicyglobalprefixes/query` | Query Priority Global Prefixes |
| GET | `/sdwan/v2.1/api/prioritypolicyglobalprefixes/{priority_policy_id}` | Get a specific Netwok Policy global prefix |
| PUT | `/sdwan/v2.1/api/prioritypolicyglobalprefixes/{priority_policy_id}` | Update a  Priority global prefix |
| DELETE | `/sdwan/v2.1/api/prioritypolicyglobalprefixes/{priority_policy_id}` | Delete a Priority Policy Global Prefix |
| POST | `/sdwan/v2.1/api/prioritypolicylocalprefixes/query` | Query site priority prefix association |
| POST | `/sdwan/v2.1/api/prioritypolicyrules/query` | Query Priority policy rules |
| GET | `/sdwan/v2.1/api/prioritypolicysets/{policy_set_id}/prioritypolicyrules` | Get priority policy rules of tenant (v2 |
| POST | `/sdwan/v2.1/api/prioritypolicysets/{policy_set_id}/prioritypolicyrules` | Create a new PriorityPolicyRule (v2 |
| GET | `/sdwan/v2.1/api/prioritypolicysets/{policy_set_id}/prioritypolicyrules/{policy_rule_id}` | Get a specific priority policy rule of tenant (v2 |
| PUT | `/sdwan/v2.1/api/prioritypolicysets/{policy_set_id}/prioritypolicyrules/{policy_rule_id}` | Update priority policy rule of tenant |
| DELETE | `/sdwan/v2.1/api/prioritypolicysets/{policy_set_id}/prioritypolicyrules/{policy_rule_id}` | Delete priority policy rule of tenant |
| GET | `/sdwan/v2.1/api/probeconfigs` | Get ProbeConfigList (v2 |
| POST | `/sdwan/v2.1/api/probeconfigs` | Create a new Probe Config (v2 |
| POST | `/sdwan/v2.1/api/probeconfigs/query` | Queries db for limit number of tenant level probe profiles that match query params |
| GET | `/sdwan/v2.1/api/probeconfigs/{config_id}` | Get a ProbeConfig (v2 |
| PUT | `/sdwan/v2.1/api/probeconfigs/{config_id}` | Update a ProbeConfig (v2 |
| DELETE | `/sdwan/v2.1/api/probeconfigs/{config_id}` | Delete a Probe Config (v2 |
| GET | `/sdwan/v2.1/api/profile` | Get current user profile (v2 |
| GET | `/sdwan/v2.1/api/roles` | Get a list of custom roles (v2 |
| POST | `/sdwan/v2.1/api/roles` | Add a custom role (v2 |
| GET | `/sdwan/v2.1/api/roles/{role_id}` | Get a custom role (v2 |
| PUT | `/sdwan/v2.1/api/roles/{role_id}` | Update a custom role (v2 |
| DELETE | `/sdwan/v2.1/api/roles/{role_id}` | Delete a custom role (v2 |
| GET | `/sdwan/v2.1/api/sdwanapps` | GET existing tenant SD-WAN applications with release information |
| GET | `/sdwan/v2.1/api/sdwanapps/{app_id}` | GET existing tenant SD-WAN application with release information |
| GET | `/sdwan/v2.1/api/securityzones` | Get security zones (v2 |
| POST | `/sdwan/v2.1/api/securityzones` | Create a new security zone (v2 |
| POST | `/sdwan/v2.1/api/securityzones/query` | Queries db for limit number of security zones that match query params |
| GET | `/sdwan/v2.1/api/securityzones/{zone_id}` | Get security zone (v2 |
| PUT | `/sdwan/v2.1/api/securityzones/{zone_id}` | Update an existing security zone (v2 |
| DELETE | `/sdwan/v2.1/api/securityzones/{zone_id}` | Delete an existing security zone (v2 |
| GET | `/sdwan/v2.1/api/servicebindingmaps` | Get getServiceBindingMapList (v2 |
| POST | `/sdwan/v2.1/api/servicebindingmaps` | Create a new Service Binding Map (v2 |
| POST | `/sdwan/v2.1/api/servicebindingmaps/query` | Queries db for limit number of service bindings that match query params |
| GET | `/sdwan/v2.1/api/servicebindingmaps/{map_id}` | Get a ServiceBindingMap (v2 |
| PUT | `/sdwan/v2.1/api/servicebindingmaps/{map_id}` | Update a ServiceBindingMap (v2 |
| DELETE | `/sdwan/v2.1/api/servicebindingmaps/{map_id}` | Delete a Service Binding Map (v2 |
| GET | `/sdwan/v2.1/api/servicelabels` | Get getServiceLabelList (v2 |
| POST | `/sdwan/v2.1/api/servicelabels` | Create a new Service Label (v2 |
| POST | `/sdwan/v2.1/api/servicelabels/query` | Queries db for limit number of service labels that match query params |
| GET | `/sdwan/v2.1/api/servicelabels/{service_label_id}` | Get a GetServiceLabel (v2 |
| PUT | `/sdwan/v2.1/api/servicelabels/{service_label_id}` | Update a ServiceLabel (v2 |
| DELETE | `/sdwan/v2.1/api/servicelabels/{service_label_id}` | Delete a Service Label (v2 |
| POST | `/sdwan/v2.1/api/sites/bulkoperations` | Bulk site update API (v2 |
| POST | `/sdwan/v2.1/api/sites/correlationevents/query` | Query site correlation events |
| GET | `/sdwan/v2.1/api/sites/{site_id}/correlationevents` | Get site correlation events |
| GET | `/sdwan/v2.1/api/sites/{site_id}/deviceidconfigs` | Get device id site configs (v2 |
| GET | `/sdwan/v2.1/api/sites/{site_id}/deviceidconfigs/{config_id}` | Get device id site config (v2 |
| PUT | `/sdwan/v2.1/api/sites/{site_id}/deviceidconfigs/{config_id}` | Update device Id site config (v2 |
| GET | `/sdwan/v2.1/api/sites/{site_id}/elements/{element_id}/bgppeers/{bgp_peer_config_id}/advertisedprefixes` | Get BGP Peer advertised prefixes (v2 |
| GET | `/sdwan/v2.1/api/sites/{site_id}/elements/{element_id}/bgppeers/{bgp_peer_config_id}/reachableprefixes` | Get BGP reachable prefix information (v2 |
| GET | `/sdwan/v2.1/api/sites/{site_id}/elements/{element_id}/bgppeers/{config_id}/discoveredprefixes` | Get BGP discovered prefix information (v2 |
| GET | `/sdwan/v2.1/api/sites/{site_id}/elements/{element_id}/correlationevents` | Get element correlation events |
| GET | `/sdwan/v2.1/api/sites/{site_id}/elements/{element_id}/interfaces/{interface_id}/correlationevents` | Get Interface correlation events |
| GET | `/sdwan/v2.1/api/sites/{site_id}/elements/{element_id}/multicastglobalconfigs` | Get all Multicast configs (v2 |
| GET | `/sdwan/v2.1/api/sites/{site_id}/elements/{element_id}/multicastglobalconfigs/{config_id}` | Get Multicast config (v2 |
| PUT | `/sdwan/v2.1/api/sites/{site_id}/elements/{element_id}/multicastglobalconfigs/{config_id}` | Update Multicast config (v2 |
| GET | `/sdwan/v2.1/api/sites/{site_id}/elements/{element_id}/ospfconfigs` | Get all OSPF configs (v2 |
| POST | `/sdwan/v2.1/api/sites/{site_id}/elements/{element_id}/ospfconfigs` | Creates OSPF config (v2 |
| GET | `/sdwan/v2.1/api/sites/{site_id}/elements/{element_id}/ospfconfigs/{ospf_config_id}` | Get OSPF config (v2 |
| PUT | `/sdwan/v2.1/api/sites/{site_id}/elements/{element_id}/ospfconfigs/{ospf_config_id}` | Updates OSPF config (v2 |
| DELETE | `/sdwan/v2.1/api/sites/{site_id}/elements/{element_id}/ospfconfigs/{ospf_config_id}` | Deletes OSPF config (v2 |
| GET | `/sdwan/v2.1/api/sites/{site_id}/elements/{element_id}/routing_aspathaccesslists` | Get all Access List for Element (v2 |
| POST | `/sdwan/v2.1/api/sites/{site_id}/elements/{element_id}/routing_aspathaccesslists` | Create AS-Path Access List (v2 |
| POST | `/sdwan/v2.1/api/sites/{site_id}/elements/{element_id}/routing_aspathaccesslists/query` | Queries db for limit number of access lists that match query params |
| GET | `/sdwan/v2.1/api/sites/{site_id}/elements/{element_id}/routing_aspathaccesslists/{config_id}` | Get Specific Access List (v2 |
| PUT | `/sdwan/v2.1/api/sites/{site_id}/elements/{element_id}/routing_aspathaccesslists/{config_id}` | Updates Access List (v2 |
| DELETE | `/sdwan/v2.1/api/sites/{site_id}/elements/{element_id}/routing_aspathaccesslists/{config_id}` | Delete Access List (v2 |
| GET | `/sdwan/v2.1/api/sites/{site_id}/elements/{element_id}/routing_prefixlists` | Get all Prefix List for Element (v2 |
| POST | `/sdwan/v2.1/api/sites/{site_id}/elements/{element_id}/routing_prefixlists` | Create IP Prefix List (v2 |
| POST | `/sdwan/v2.1/api/sites/{site_id}/elements/{element_id}/routing_prefixlists/query` | Queries db for limit number of prefix lists that match query params |
| GET | `/sdwan/v2.1/api/sites/{site_id}/elements/{element_id}/routing_prefixlists/{routing_prefixlist_id}` | Get Specific Prefix List (v2 |
| PUT | `/sdwan/v2.1/api/sites/{site_id}/elements/{element_id}/routing_prefixlists/{routing_prefixlist_id}` | Updates Prefix List (v2 |
| DELETE | `/sdwan/v2.1/api/sites/{site_id}/elements/{element_id}/routing_prefixlists/{routing_prefixlist_id}` | Delete Prefix List (v2 |
| GET | `/sdwan/v2.1/api/sites/{site_id}/elements/{element_id}/securityzones` | Get element security zones (v2 |
| POST | `/sdwan/v2.1/api/sites/{site_id}/elements/{element_id}/securityzones` | Create an association between element and security zone |
| GET | `/sdwan/v2.1/api/sites/{site_id}/elements/{element_id}/securityzones/{security_zone_id}` | Get element security zone (v2 |
| PUT | `/sdwan/v2.1/api/sites/{site_id}/elements/{element_id}/securityzones/{security_zone_id}` | Update an existing element security zone (v2 |
| DELETE | `/sdwan/v2.1/api/sites/{site_id}/elements/{element_id}/securityzones/{security_zone_id}` | Delete an existing security zone (v2 |
| GET | `/sdwan/v2.1/api/sites/{site_id}/elements/{element_id}/snmpagents` | Get SNMP Agent on an element (v2 |
| POST | `/sdwan/v2.1/api/sites/{site_id}/elements/{element_id}/snmpagents` | Create SNMP Agent (v2 |
| GET | `/sdwan/v2.1/api/sites/{site_id}/elements/{element_id}/snmpagents/{snmpagent_id}` | get SNMP Agent (v2 |
| PUT | `/sdwan/v2.1/api/sites/{site_id}/elements/{element_id}/snmpagents/{snmpagent_id}` | Update SNMP Agent (v2 |
| DELETE | `/sdwan/v2.1/api/sites/{site_id}/elements/{element_id}/snmpagents/{snmpagent_id}` | delete SNMP Agent (v2 |
| GET | `/sdwan/v2.1/api/sites/{site_id}/elements/{element_id}/staticroutes/{static_route_id}/status` | Get static route status (v2 |
| GET | `/sdwan/v2.1/api/sites/{site_id}/elements/{element_id}/waninterfaces/{wan_interface_id}/state` | Get Element WAN interface status (v2 |
| GET | `/sdwan/v2.1/api/sites/{site_id}/elementshells` | Get All Element Shells (v2 |
| POST | `/sdwan/v2.1/api/sites/{site_id}/elementshells` | Create an element shell (v2 |
| GET | `/sdwan/v2.1/api/sites/{site_id}/elementshells/{element_shell_id}` | Get Element Shell (v2 |
| PUT | `/sdwan/v2.1/api/sites/{site_id}/elementshells/{element_shell_id}` | Used for associations and element shell updates (v2 |
| DELETE | `/sdwan/v2.1/api/sites/{site_id}/elementshells/{element_shell_id}` | Delete an element shell (v2 |
| GET | `/sdwan/v2.1/api/sites/{site_id}/networkpolicylocalprefixes` | Get site Network policy prefix associations (v2 |
| POST | `/sdwan/v2.1/api/sites/{site_id}/networkpolicylocalprefixes` | Create an association between site and Network local Prefix |
| GET | `/sdwan/v2.1/api/sites/{site_id}/networkpolicylocalprefixes/{prefix_id}` | Get site Network policy local prefix association (v2 |
| PUT | `/sdwan/v2.1/api/sites/{site_id}/networkpolicylocalprefixes/{prefix_id}` | Update an existing Site Network policy local prefix (v2 |
| DELETE | `/sdwan/v2.1/api/sites/{site_id}/networkpolicylocalprefixes/{prefix_id}` | Delete an existing Site Network Policy local prefix association (v2 |
| GET | `/sdwan/v2.1/api/sites/{site_id}/ngfwsecuritypolicylocalprefixes` | Get all security policy v2 local prefix site association for a site (v2 |
| POST | `/sdwan/v2.1/api/sites/{site_id}/ngfwsecuritypolicylocalprefixes` | Create a security policy V2 local prefix site association (v2 |
| GET | `/sdwan/v2.1/api/sites/{site_id}/ngfwsecuritypolicylocalprefixes/{prefix_id}` | Get an existing security policy v2 local prefix assocation by its ID (v2 |
| PUT | `/sdwan/v2.1/api/sites/{site_id}/ngfwsecuritypolicylocalprefixes/{prefix_id}` | Update an existing security policy V2 local prefix site association (v2 |
| DELETE | `/sdwan/v2.1/api/sites/{site_id}/ngfwsecuritypolicylocalprefixes/{prefix_id}` | Delete an existing security policy v2 local prefix site association (v2 |
| GET | `/sdwan/v2.1/api/sites/{site_id}/prioritypolicylocalprefixes` | Get site Priority policy prefix associations (v2 |
| POST | `/sdwan/v2.1/api/sites/{site_id}/prioritypolicylocalprefixes` | Create an association between site and Priority local Prefix |
| GET | `/sdwan/v2.1/api/sites/{site_id}/prioritypolicylocalprefixes/{prefix_id}` | Get site Priority policy local prefix association (v2 |
| PUT | `/sdwan/v2.1/api/sites/{site_id}/prioritypolicylocalprefixes/{prefix_id}` | Update an existing Site Priority policy local prefix (v2 |
| DELETE | `/sdwan/v2.1/api/sites/{site_id}/prioritypolicylocalprefixes/{prefix_id}` | Delete an existing Site Priority Policy local prefix association (v2 |
| GET | `/sdwan/v2.1/api/sites/{site_id}/siteciphers` | Get site ciphers (v2 |
| PUT | `/sdwan/v2.1/api/sites/{site_id}/siteciphers` | Update site cipher (v2 |
| GET | `/sdwan/v2.1/api/sites/{site_id}/sitesecurityzones` | Get site security zones (v2 |
| POST | `/sdwan/v2.1/api/sites/{site_id}/sitesecurityzones` | Create site security zone (v2 |
| POST | `/sdwan/v2.1/api/sites/{site_id}/sitesecurityzones/query` | Query site security zones (v2 |
| GET | `/sdwan/v2.1/api/sites/{site_id}/sitesecurityzones/{zone_id}` | Get site security zone (v2 |
| PUT | `/sdwan/v2.1/api/sites/{site_id}/sitesecurityzones/{zone_id}` | Update site security zone (v2 |
| DELETE | `/sdwan/v2.1/api/sites/{site_id}/sitesecurityzones/{zone_id}` | Delete site security zone (v2 |
| GET | `/sdwan/v2.1/api/sites/{site_id}/waninterfaces/{wan_interface_id}/correlationevents` | Get WAN Interface correlation events |
| GET | `/sdwan/v2.1/api/sites/{site_id}/waninterfaces/{wan_interface_id}/status` | Get a specific Site WAN interface status (v2 |
| POST | `/sdwan/v2.1/api/sitesecurityzones/query` | Query all site security zone associations (v2 |
| GET | `/sdwan/v2.1/api/skus` | Get all licenses skus for a tenant (v2 |
| GET | `/sdwan/v2.1/api/skus/{sku_id}` | Get a license sku for a tenant (v2 |
| POST | `/sdwan/v2.1/api/software/current_status/query` | Get the current image status of all the element (v2 |
| POST | `/sdwan/v2.1/api/software/status/query` | Query the software upgrade status of all tenant elements (v2 |
| GET | `/sdwan/v2.1/api/syslogserverprofiles` | Get Syslog Server Profiles (v2 |
| POST | `/sdwan/v2.1/api/syslogserverprofiles` | Create Syslog Server Profile (v2 |
| GET | `/sdwan/v2.1/api/syslogserverprofiles/{profile_id}` | Get Syslog Server Profile (v2 |
| PUT | `/sdwan/v2.1/api/syslogserverprofiles/{profile_id}` | Update Syslog Server Profile (v2 |
| DELETE | `/sdwan/v2.1/api/syslogserverprofiles/{profile_id}` | Delete Syslog Server Profile (v2 |
| GET | `/sdwan/v2.1/api/vfflicenses` | Get all Vff Licenses for Tenant (v2 |
| GET | `/sdwan/v2.1/api/vfflicenses/{license_id}` | Get specific Vff Licenses for Tenant (v2 |
| GET | `/sdwan/v2.1/api/vfflicenses/{license_id}/status` | Get status for Vff License (v2 |
| GET | `/sdwan/v2.1/api/vpnlinks/{vpn_link_id}/status` | Get the VPNLink status (v2 |
| POST | `/sdwan/v2.1/api/waninterfaces/correlationevents/query` | Query WAN Interface correlation events |
| GET | `/sdwan/v2.1/api/wannetworks` | Get all tenant WAN networks (v2 |
| POST | `/sdwan/v2.1/api/wannetworks` | Create a new WAN (v2 |
| POST | `/sdwan/v2.1/api/wannetworks/query` | Query db for WAN networks that match query parameters (v2 |
| GET | `/sdwan/v2.1/api/wannetworks/{wan_network_id}` | Get an existing WAN (v2 |
| PUT | `/sdwan/v2.1/api/wannetworks/{wan_network_id}` | Update an existing WAN (v2 |
| DELETE | `/sdwan/v2.1/api/wannetworks/{wan_network_id}` | Delete an existing WAN (v2 |
| GET | `/sdwan/v2.10/api/sites/{site_id}/waninterfaces` | Get all Site WAN interfaces (v2 |
| POST | `/sdwan/v2.10/api/sites/{site_id}/waninterfaces` | Create a new Site WAN interface (v2 |
| GET | `/sdwan/v2.10/api/sites/{site_id}/waninterfaces/{wan_interface_id}` | Get a specific Site WAN interface (v2 |
| PUT | `/sdwan/v2.10/api/sites/{site_id}/waninterfaces/{wan_interface_id}` | Update the Site WAN interface (v2 |
| DELETE | `/sdwan/v2.10/api/sites/{site_id}/waninterfaces/{wan_interface_id}` | Delete existing WAN interface (v2 |
| POST | `/sdwan/v2.10/api/waninterfaces/query` | Query db for Site WAN interfaces that match query parameters (v2 |
| GET | `/sdwan/v2.12/api/` | Get tenant details for tenant id (v2 |
| PUT | `/sdwan/v2.12/api/` | Update tenant (v2 |
| PATCH | `/sdwan/v2.12/api/` | Patch tenant (v2 |
| GET | `/sdwan/v2.13/api/` | Get tenant details for tenant id (v2 |
| PUT | `/sdwan/v2.13/api/` | Update tenant (v2 |
| PATCH | `/sdwan/v2.13/api/` | Patch tenant (v2 |
| POST | `/sdwan/v2.2/api/anynetlinks/correlationevents/query` | Query AnynetLink correlation events |
| GET | `/sdwan/v2.2/api/anynetlinks/{anynetlink_id}/correlationevents` | Get AnynetLink correlation events |
| GET | `/sdwan/v2.2/api/appdefs/{appdef_id}/overrides` | Get application definition overrides for system appdef (v2 |
| POST | `/sdwan/v2.2/api/appdefs/{appdef_id}/overrides` | Create a application definition overrides for system appdef (v2 |
| GET | `/sdwan/v2.2/api/appdefs/{appdef_id}/overrides/{override_id}` | Get application definition overrides for system appdef (v2 |
| PUT | `/sdwan/v2.2/api/appdefs/{appdef_id}/overrides/{override_id}` | Update a application definition overrides for system appdef (v2 |
| DELETE | `/sdwan/v2.2/api/appdefs/{appdef_id}/overrides/{override_id}` | Delete application definition overrides for system appdef (v2 |
| GET | `/sdwan/v2.2/api/appdefs_version` | Get application version for a tenant (v2 |
| PUT | `/sdwan/v2.2/api/appdefs_version` | Change standard apps version (v2 |
| POST | `/sdwan/v2.2/api/elementaccessconfigs/query` | Query Element Access Config based on parameters (v2 |
| GET | `/sdwan/v2.2/api/elements/{element_id}/elementaccessconfigs` | Get all Element Access Configs (v2 |
| GET | `/sdwan/v2.2/api/elements/{element_id}/elementaccessconfigs/{element_access_id}` | Get specific element's Access Config (v2 |
| PUT | `/sdwan/v2.2/api/elements/{element_id}/elementaccessconfigs/{element_access_id}` | Update an Access Config on particular element |
| GET | `/sdwan/v2.2/api/ipsecprofiles` | Get IPSECProfileList (v2 |
| POST | `/sdwan/v2.2/api/ipsecprofiles` | Create a new IPSEC Profile (v2 |
| POST | `/sdwan/v2.2/api/ipsecprofiles/query` | Queries db for limit number of tenant level ipsec profiles that match query params |
| GET | `/sdwan/v2.2/api/ipsecprofiles/{profile_id}` | Get a IPSECProfile (v2 |
| PUT | `/sdwan/v2.2/api/ipsecprofiles/{profile_id}` | Update a IPSECProfile (v2 |
| DELETE | `/sdwan/v2.2/api/ipsecprofiles/{profile_id}` | Delete a IPSEC Profile (v2 |
| POST | `/sdwan/v2.2/api/ngfwsecuritypolicyrules/query` | Query security policy v2 rules of a tenant (v2 |
| GET | `/sdwan/v2.2/api/ngfwsecuritypolicysets/{policy_set_id}/ngfwsecuritypolicyrules` | Get all Security Policy V2 Rules under a policy set (v2 |
| POST | `/sdwan/v2.2/api/ngfwsecuritypolicysets/{policy_set_id}/ngfwsecuritypolicyrules` | Create a Security Policy V2 Rule under a policy set (v2 |
| GET | `/sdwan/v2.2/api/ngfwsecuritypolicysets/{policy_set_id}/ngfwsecuritypolicyrules/{policy_rule_id}` | Get an existing Security Policy V2 Rule under a policy set (v2 |
| PUT | `/sdwan/v2.2/api/ngfwsecuritypolicysets/{policy_set_id}/ngfwsecuritypolicyrules/{policy_rule_id}` | Update an existing Security Policy V2 Rule under a policy set (v2 |
| DELETE | `/sdwan/v2.2/api/ngfwsecuritypolicysets/{policy_set_id}/ngfwsecuritypolicyrules/{policy_rule_id}` | Delete an existing Security Policy V2 Rule under a policy set (v2 |
| GET | `/sdwan/v2.2/api/operators` | Get a list of tenant operators (v2 |
| POST | `/sdwan/v2.2/api/operators` | Create a tenant operator (v2 |
| GET | `/sdwan/v2.2/api/operators/{operator_id}` | Get a tenant operator (v2 |
| PUT | `/sdwan/v2.2/api/operators/{operator_id}` | Update a tenant operator (v2 |
| PATCH | `/sdwan/v2.2/api/operators/{operator_id}` | Patch a tenant operator (v2 |
| DELETE | `/sdwan/v2.2/api/operators/{operator_id}` | Delete a tenant operator (v2 |
| POST | `/sdwan/v2.2/api/perfmgmtpolicyrules/query` | Query PERFMGMT policy rules V2 |
| GET | `/sdwan/v2.2/api/perfmgmtpolicysets/{perfmgmtpolicyset_id}/perfmgmtpolicyrules` | Get policy rules of policy set V2 |
| POST | `/sdwan/v2.2/api/perfmgmtpolicysets/{perfmgmtpolicyset_id}/perfmgmtpolicyrules` | Create a new PERFMGMT Policy Rule V2 |
| GET | `/sdwan/v2.2/api/perfmgmtpolicysets/{perfmgmtpolicyset_id}/perfmgmtpolicyrules/{perfmgmtpolicyrule_id}` | Get a specific PERFMGMT policy rule of tenant V2 |
| PUT | `/sdwan/v2.2/api/perfmgmtpolicysets/{perfmgmtpolicyset_id}/perfmgmtpolicyrules/{perfmgmtpolicyrule_id}` | Update policy rule of tenant V2 |
| DELETE | `/sdwan/v2.2/api/perfmgmtpolicysets/{perfmgmtpolicyset_id}/perfmgmtpolicyrules/{perfmgmtpolicyrule_id}` | Delete PERFMGMT policy rule of tenant V2 |
| POST | `/sdwan/v2.2/api/prioritypolicyrules/query` | Query Priority policy rules |
| GET | `/sdwan/v2.2/api/prioritypolicysets/{policy_set_id}/prioritypolicyrules` | Get priority policy rules of tenant (v2 |
| POST | `/sdwan/v2.2/api/prioritypolicysets/{policy_set_id}/prioritypolicyrules` | Create a new PriorityPolicyRule (v2 |
| GET | `/sdwan/v2.2/api/prioritypolicysets/{policy_set_id}/prioritypolicyrules/{policy_rule_id}` | Get a specific priority policy rule of tenant (v2 |
| PUT | `/sdwan/v2.2/api/prioritypolicysets/{policy_set_id}/prioritypolicyrules/{policy_rule_id}` | Update priority policy rule of tenant |
| DELETE | `/sdwan/v2.2/api/prioritypolicysets/{policy_set_id}/prioritypolicyrules/{policy_rule_id}` | Delete priority policy rule of tenant |
| GET | `/sdwan/v2.2/api/sdwanapps` | GET existing tenant SD-WAN applications with release information |
| GET | `/sdwan/v2.2/api/sdwanapps/{app_id}` | GET existing tenant SD-WAN application with release information |
| GET | `/sdwan/v2.2/api/securityzones` | Get security zones (v2 |
| POST | `/sdwan/v2.2/api/securityzones` | Create a new security zone (v2 |
| POST | `/sdwan/v2.2/api/securityzones/query` | Query security zones (v2 |
| GET | `/sdwan/v2.2/api/securityzones/{zone_id}` | Get security zone (v2 |
| PUT | `/sdwan/v2.2/api/securityzones/{zone_id}` | Update security zone (v2 |
| DELETE | `/sdwan/v2.2/api/securityzones/{zone_id}` | Delete security zone (v2 |
| GET | `/sdwan/v2.2/api/sites/{site_id}/dhcpservers` | Get all DHCPServers for a Tenant on a site (v2 |
| POST | `/sdwan/v2.2/api/sites/{site_id}/dhcpservers` | Create a new dhcp server configuration for a subnet (v2 |
| GET | `/sdwan/v2.2/api/sites/{site_id}/dhcpservers/{dhcp_server_id}` | Get DHCPServer for a Tenant on a site (v2 |
| PUT | `/sdwan/v2.2/api/sites/{site_id}/dhcpservers/{dhcp_server_id}` | Update an existing dhcp server configuration for a subnet (v2 |
| DELETE | `/sdwan/v2.2/api/sites/{site_id}/dhcpservers/{dhcp_server_id}` | Delete DHCPServer for a Tenant on a site (v2 |
| GET | `/sdwan/v2.2/api/sites/{site_id}/elements/{element_id}/bgppeers/status` | Get all BGP Peer status info from NB (v2 |
| GET | `/sdwan/v2.2/api/sites/{site_id}/elements/{element_id}/bgppeers/{bgp_peer_config_id}/discoveredprefixes` | Get BGP discovered prefix information (v2 |
| GET | `/sdwan/v2.2/api/sites/{site_id}/elements/{element_id}/bgppeers/{config_id}/status` | Get BGP Peer status info from NB (v2 |
| GET | `/sdwan/v2.2/api/sites/{site_id}/elements/{element_id}/routing_routemaps/{config_id}` | Get Specific Route Map (v2 |
| PUT | `/sdwan/v2.2/api/sites/{site_id}/elements/{element_id}/routing_routemaps/{config_id}` | Updates Route Map (v2 |
| DELETE | `/sdwan/v2.2/api/sites/{site_id}/elements/{element_id}/routing_routemaps/{config_id}` | Delete Route Map (v2 |
| GET | `/sdwan/v2.2/api/sites/{site_id}/elements/{element_id}/staticroutes` | Get static routes (v2 |
| POST | `/sdwan/v2.2/api/sites/{site_id}/elements/{element_id}/staticroutes` | Create static route (v2 |
| GET | `/sdwan/v2.2/api/sites/{site_id}/elements/{element_id}/staticroutes/{static_route_id}` | Get static route (v2 |
| PUT | `/sdwan/v2.2/api/sites/{site_id}/elements/{element_id}/staticroutes/{static_route_id}` | Update static route (v2 |
| DELETE | `/sdwan/v2.2/api/sites/{site_id}/elements/{element_id}/staticroutes/{static_route_id}` | Delete static route (v2 |
| GET | `/sdwan/v2.2/api/sites/{site_id}/elements/{element_id}/staticroutes/{static_route_id}/status` | Get static route status (v2 |
| GET | `/sdwan/v2.2/api/sites/{site_id}/elements/{element_id}/syslogservers` | Get Syslog Servers on an element (v2 |
| POST | `/sdwan/v2.2/api/sites/{site_id}/elements/{element_id}/syslogservers` | Create Syslog Server (v2 |
| GET | `/sdwan/v2.2/api/sites/{site_id}/elements/{element_id}/syslogservers/{syslogserver_id}` | Get Syslog Server (v2 |
| PUT | `/sdwan/v2.2/api/sites/{site_id}/elements/{element_id}/syslogservers/{syslogserver_id}` | Update Syslog Server (v2 |
| DELETE | `/sdwan/v2.2/api/sites/{site_id}/elements/{element_id}/syslogservers/{syslogserver_id}` | Delete Syslog Server (v2 |
| GET | `/sdwan/v2.2/api/vpnlinks/{vpn_link_id}/status` | Get the VPNLink status (v2 |
| GET | `/sdwan/v2.3/api/appdefs/{appdef_id}/overrides` | Get application definition overrides for system appdef (v2 |
| POST | `/sdwan/v2.3/api/appdefs/{appdef_id}/overrides` | Create a application definition overrides for system appdef (v2 |
| GET | `/sdwan/v2.3/api/appdefs/{appdef_id}/overrides/{override_id}` | Get application definition overrides for system appdef (v2 |
| PUT | `/sdwan/v2.3/api/appdefs/{appdef_id}/overrides/{override_id}` | Update a application definition overrides for system appdef (v2 |
| DELETE | `/sdwan/v2.3/api/appdefs/{appdef_id}/overrides/{override_id}` | Delete application definition overrides for system appdef (v2 |
| GET | `/sdwan/v2.3/api/clients/{client_id}/machines` | Get all machines allocated by ESP to a client tenant (v2 |
| POST | `/sdwan/v2.3/api/clients/{client_id}/machines/query` | Query and get all machines allocated by ESP to a client tenant (v2 |
| GET | `/sdwan/v2.3/api/clients/{client_id}/machines/{machine_id}` | Get a specific machine allocated by ESP to a client tenant (v2 |
| POST | `/sdwan/v2.3/api/clients/{client_id}/machines/{machine_id}/reallocate` | Reallocate a specific machine from one client tenant to another, both client tenants are clients of the same ESP |
| GET | `/sdwan/v2.3/api/element_images` | Get existing machine images (v2 |
| GET | `/sdwan/v2.3/api/element_images/{machine_image_id}` | Get information about a machine image (v2 |
| POST | `/sdwan/v2.3/api/elementaccessconfigs/query` | Query Element Access Config v2 |
| GET | `/sdwan/v2.3/api/ipsecprofiles` | Get IPSECProfileList (v2 |
| POST | `/sdwan/v2.3/api/ipsecprofiles` | Create IPSEC Profile (v2 |
| POST | `/sdwan/v2.3/api/ipsecprofiles/ppksecret` | Generate PPK Secret (v2 |
| POST | `/sdwan/v2.3/api/ipsecprofiles/query` | Queries db for limit number of tenant level ipsec profiles that match query params |
| GET | `/sdwan/v2.3/api/ipsecprofiles/{profile_id}` | Get a IPSECProfile (v2 |
| PUT | `/sdwan/v2.3/api/ipsecprofiles/{profile_id}` | Update a IPSECProfile (v2 |
| DELETE | `/sdwan/v2.3/api/ipsecprofiles/{profile_id}` | deleteIPSECProfile (v2 |
| GET | `/sdwan/v2.3/api/machines` | Get all machines of a tenant (v2 |
| POST | `/sdwan/v2.3/api/machines/query` | Query and get machines of a tenant (v2 |
| GET | `/sdwan/v2.3/api/machines/{machine_id}` | Get a specific machine of a tenant (v2 |
| POST | `/sdwan/v2.3/api/machines/{machine_id}/operations` | Update a specific machine of a tenant using operations (v2 |
| POST | `/sdwan/v2.3/api/ngfwsecuritypolicyrules/query` | Query security policy v2 rules of a tenant (v2 |
| GET | `/sdwan/v2.3/api/ngfwsecuritypolicysets/{policy_set_id}/ngfwsecuritypolicyrules` | Get all Security Policy V2 Rules under a policy set (v2 |
| POST | `/sdwan/v2.3/api/ngfwsecuritypolicysets/{policy_set_id}/ngfwsecuritypolicyrules` | Create a Security Policy V2 Rule under a policy set (v2 |
| GET | `/sdwan/v2.3/api/ngfwsecuritypolicysets/{policy_set_id}/ngfwsecuritypolicyrules/{policy_rule_id}` | Get an existing Security Policy V2 Rule under a policy set (v2 |
| PUT | `/sdwan/v2.3/api/ngfwsecuritypolicysets/{policy_set_id}/ngfwsecuritypolicyrules/{policy_rule_id}` | Update an existing Security Policy V2 Rule under a policy set (v2 |
| DELETE | `/sdwan/v2.3/api/ngfwsecuritypolicysets/{policy_set_id}/ngfwsecuritypolicyrules/{policy_rule_id}` | Delete an existing Security Policy V2 Rule under a policy set (v2 |
| POST | `/sdwan/v2.3/api/perfmgmtpolicyrules/query` | Query PERFMGMT policy rules V2 |
| GET | `/sdwan/v2.3/api/perfmgmtpolicysets/{perfmgmtpolicyset_id}/perfmgmtpolicyrules` | Get policy rules of policy set V2 |
| POST | `/sdwan/v2.3/api/perfmgmtpolicysets/{perfmgmtpolicyset_id}/perfmgmtpolicyrules` | Create a new PERFMGMT Policy Rule V2 |
| GET | `/sdwan/v2.3/api/perfmgmtpolicysets/{perfmgmtpolicyset_id}/perfmgmtpolicyrules/{perfmgmtpolicyrule_id}` | Get a specific PERFMGMT policy rule of tenant V2 |
| PUT | `/sdwan/v2.3/api/perfmgmtpolicysets/{perfmgmtpolicyset_id}/perfmgmtpolicyrules/{perfmgmtpolicyrule_id}` | Update policy rule of tenant V2 |
| DELETE | `/sdwan/v2.3/api/perfmgmtpolicysets/{perfmgmtpolicyset_id}/perfmgmtpolicyrules/{perfmgmtpolicyrule_id}` | Delete PERFMGMT policy rule of tenant V2 |
| GET | `/sdwan/v2.3/api/sites/{site_id}/dhcpservers` | Get all DHCPServers for a Tenant on a site (v2 |
| POST | `/sdwan/v2.3/api/sites/{site_id}/dhcpservers` | Create a new dhcp server configuration for a subnet (v2 |
| GET | `/sdwan/v2.3/api/sites/{site_id}/dhcpservers/{dhcp_server_id}` | Get DHCPServer for a Tenant on a site (v2 |
| PUT | `/sdwan/v2.3/api/sites/{site_id}/dhcpservers/{dhcp_server_id}` | Update an existing dhcp server configuration for a subnet (v2 |
| DELETE | `/sdwan/v2.3/api/sites/{site_id}/dhcpservers/{dhcp_server_id}` | Delete DHCPServer for a Tenant on a site (v2 |
| GET | `/sdwan/v2.3/api/sites/{site_id}/elements/{element_id}/bgppeers/status` | Get all BGP Peer status info from NB (v2 |
| GET | `/sdwan/v2.3/api/sites/{site_id}/elements/{element_id}/bgppeers/{config_id}/status` | Get BGP Peer status info from NB (v2 |
| GET | `/sdwan/v2.3/api/sites/{site_id}/elements/{element_id}/routing_routemaps` | Get all Route Map for Element (v2 |
| POST | `/sdwan/v2.3/api/sites/{site_id}/elements/{element_id}/routing_routemaps` | Create Route Map (v2 |
| POST | `/sdwan/v2.3/api/sites/{site_id}/elements/{element_id}/routing_routemaps/query` | Queries db for limit number of route maps that match query params |
| GET | `/sdwan/v2.3/api/sites/{site_id}/elements/{element_id}/routing_routemaps/{config_id}` | Get Specific Route Map (v2 |
| PUT | `/sdwan/v2.3/api/sites/{site_id}/elements/{element_id}/routing_routemaps/{config_id}` | Updates Route Map (v2 |
| DELETE | `/sdwan/v2.3/api/sites/{site_id}/elements/{element_id}/routing_routemaps/{config_id}` | Delete Route Map (v2 |
| GET | `/sdwan/v2.3/api/sites/{site_id}/elements/{element_id}/staticroutes` | Get static routes (v2 |
| POST | `/sdwan/v2.3/api/sites/{site_id}/elements/{element_id}/staticroutes` | Create static route (v2 |
| GET | `/sdwan/v2.3/api/sites/{site_id}/elements/{element_id}/staticroutes/{static_route_id}` | Get static route (v2 |
| PUT | `/sdwan/v2.3/api/sites/{site_id}/elements/{element_id}/staticroutes/{static_route_id}` | Update static route (v2 |
| DELETE | `/sdwan/v2.3/api/sites/{site_id}/elements/{element_id}/staticroutes/{static_route_id}` | Delete static route (v2 |
| GET | `/sdwan/v2.3/api/sites/{site_id}/elements/{element_id}/syslogservers` | Get Syslog Servers on an element (v2 |
| POST | `/sdwan/v2.3/api/sites/{site_id}/elements/{element_id}/syslogservers` | Create Syslog Server (v2 |
| GET | `/sdwan/v2.3/api/sites/{site_id}/elements/{element_id}/syslogservers/{syslogserver_id}` | Get Syslog Server (v2 |
| PUT | `/sdwan/v2.3/api/sites/{site_id}/elements/{element_id}/syslogservers/{syslogserver_id}` | Update Syslog Server (v2 |
| DELETE | `/sdwan/v2.3/api/sites/{site_id}/elements/{element_id}/syslogservers/{syslogserver_id}` | Delete Syslog Server (v2 |
| GET | `/sdwan/v2.3/api/sites/{site_id}/elementshells/{element_shell_id}/interfaces` | Get all Element Shell Interfaces (v2 |
| POST | `/sdwan/v2.3/api/sites/{site_id}/elementshells/{element_shell_id}/interfaces` | Create a Interface (v2 |
| GET | `/sdwan/v2.3/api/sites/{site_id}/elementshells/{element_shell_id}/interfaces/{interface_id}` | Get Element Shell Interface (v2 |
| PUT | `/sdwan/v2.3/api/sites/{site_id}/elementshells/{element_shell_id}/interfaces/{interface_id}` | Update a Element Shell Interface (v2 |
| DELETE | `/sdwan/v2.3/api/sites/{site_id}/elementshells/{element_shell_id}/interfaces/{interface_id}` | Delete an element shell interface (v2 |
| GET | `/sdwan/v2.4/api/element_images` | Get existing machine images (v2 |
| GET | `/sdwan/v2.4/api/element_images/{machine_image_id}` | Get information about a machine image (v2 |
| GET | `/sdwan/v2.4/api/events/{event_id}` | Get event by ID |
| PUT | `/sdwan/v2.4/api/events/{event_id}` | Update event |
| POST | `/sdwan/v2.4/api/networkpolicyrules/query` | Query Network policy rules |
| GET | `/sdwan/v2.4/api/networkpolicysets/{policy_set_id}/networkpolicyrules` | Get network policy rules of tenant (v2 |
| POST | `/sdwan/v2.4/api/networkpolicysets/{policy_set_id}/networkpolicyrules` | Create a new NetworkPolicyRule (v2 |
| GET | `/sdwan/v2.4/api/networkpolicysets/{policy_set_id}/networkpolicyrules/{policy_rule_id}` | Get a specific network policy rule of tenant (v2 |
| PUT | `/sdwan/v2.4/api/networkpolicysets/{policy_set_id}/networkpolicyrules/{policy_rule_id}` | Update network policy rule of tenant |
| DELETE | `/sdwan/v2.4/api/networkpolicysets/{policy_set_id}/networkpolicyrules/{policy_rule_id}` | Delete network policy rule of tenant |
| GET | `/sdwan/v2.4/api/sites/{site_id}/elements/{element_id}/bgpconfigs` | Get all BGP configs (v2 |
| GET | `/sdwan/v2.4/api/sites/{site_id}/elements/{element_id}/bgpconfigs/{bgp_config_id}` | Get BGP config (v2 |
| PUT | `/sdwan/v2.4/api/sites/{site_id}/elements/{element_id}/bgpconfigs/{bgp_config_id}` | Updates BGP config (v2 |
| GET | `/sdwan/v2.4/api/sites/{site_id}/elements/{element_id}/routing_routemaps` | Get all Route Map for Element (v2 |
| POST | `/sdwan/v2.4/api/sites/{site_id}/elements/{element_id}/routing_routemaps` | Create Route Map (v2 |
| POST | `/sdwan/v2.4/api/sites/{site_id}/elements/{element_id}/routing_routemaps/query` | Queries db for limit number of route maps that match query params |
| GET | `/sdwan/v2.4/api/sites/{site_id}/elements/{element_id}/routing_routemaps/{routing_routemap_id}` | Get Specific Route Map (v2 |
| PUT | `/sdwan/v2.4/api/sites/{site_id}/elements/{element_id}/routing_routemaps/{routing_routemap_id}` | Updates Route Map (v2 |
| DELETE | `/sdwan/v2.4/api/sites/{site_id}/elements/{element_id}/routing_routemaps/{routing_routemap_id}` | Delete Route Map (v2 |
| GET | `/sdwan/v2.4/api/sites/{site_id}/elementshells/{element_shell_id}/interfaces` | Get all Element Shell Interfaces (v2 |
| POST | `/sdwan/v2.4/api/sites/{site_id}/elementshells/{element_shell_id}/interfaces` | Create a Interface (v2 |
| GET | `/sdwan/v2.4/api/sites/{site_id}/elementshells/{element_shell_id}/interfaces/{interface_id}` | Get Element Shell Interface (v2 |
| PUT | `/sdwan/v2.4/api/sites/{site_id}/elementshells/{element_shell_id}/interfaces/{interface_id}` | Update a Element Shell Interface (v2 |
| DELETE | `/sdwan/v2.4/api/sites/{site_id}/elementshells/{element_shell_id}/interfaces/{interface_id}` | Delete an element shell interface (v2 |
| POST | `/sdwan/v2.4/api/sites/{site_id}/waninterfaces/query` | Query db for Site WAN interfaces that match query parameters (v2 |
| GET | `/sdwan/v2.5/api/appdefs` | Get all application definitions (v2 |
| POST | `/sdwan/v2.5/api/appdefs` | Create an application definition (v2 |
| POST | `/sdwan/v2.5/api/appdefs/query` | Queries db for limit number of app defs that match query params |
| GET | `/sdwan/v2.5/api/appdefs/{appdef_id}` | Get application definition (v2 |
| PUT | `/sdwan/v2.5/api/appdefs/{appdef_id}` | Update an application definition (v2 |
| DELETE | `/sdwan/v2.5/api/appdefs/{appdef_id}` | Delete an application definition (v2 |
| GET | `/sdwan/v2.5/api/clients/{client_id}/machines` | Get all machines allocated by ESP to a client tenant (v2 |
| POST | `/sdwan/v2.5/api/clients/{client_id}/machines/query` | Query and get all machines allocated by ESP to a client tenant (v2 |
| GET | `/sdwan/v2.5/api/clients/{client_id}/machines/{machine_id}` | Get a specific machine allocated by ESP to a client tenant (v2 |
| POST | `/sdwan/v2.5/api/clients/{client_id}/machines/{machine_id}/reallocate` | Reallocate a specific machine from one client tenant to another, both client tenants are clients of the same ESP |
| POST | `/sdwan/v2.5/api/elements/status/query` | Query and get element status objects for a tenant (v2 |
| GET | `/sdwan/v2.5/api/elements/{element_id}/status` | Get specific element status for a tenant (v2 |
| GET | `/sdwan/v2.5/api/machines` | Get machines of a tenant (v2 |
| POST | `/sdwan/v2.5/api/machines/query` | Query and get machines of a tenant (v2 |
| GET | `/sdwan/v2.5/api/machines/{machine_id}` | Get Tenant machine (v2 |
| POST | `/sdwan/v2.5/api/machines/{machine_id}/operations` | Update a specific machine of a tenant using operations (v2 |
| POST | `/sdwan/v2.5/api/networkpolicyrules/query` | Query Network policy rules |
| GET | `/sdwan/v2.5/api/networkpolicysets/{policy_set_id}/networkpolicyrules` | Get network policy rules of tenant (v2 |
| POST | `/sdwan/v2.5/api/networkpolicysets/{policy_set_id}/networkpolicyrules` | Create a new NetworkPolicyRule (v2 |
| GET | `/sdwan/v2.5/api/networkpolicysets/{policy_set_id}/networkpolicyrules/{policy_rule_id}` | Get a specific network policy rule of tenant (v2 |
| PUT | `/sdwan/v2.5/api/networkpolicysets/{policy_set_id}/networkpolicyrules/{policy_rule_id}` | Update network policy rule of tenant |
| DELETE | `/sdwan/v2.5/api/networkpolicysets/{policy_set_id}/networkpolicyrules/{policy_rule_id}` | Delete network policy rule of tenant |
| GET | `/sdwan/v2.5/api/sites/{site_id}/elements/{element_id}/bgpconfigs` | Get all BGP configs (v2 |
| GET | `/sdwan/v2.5/api/sites/{site_id}/elements/{element_id}/bgpconfigs/{bgp_config_id}` | Get BGP config (v2 |
| PUT | `/sdwan/v2.5/api/sites/{site_id}/elements/{element_id}/bgpconfigs/{bgp_config_id}` | Updates BGP config (v2 |
| POST | `/sdwan/v2.5/api/sites/{site_id}/waninterfaces/query` | Query db for Site WAN interfaces that match query parameters (v2 |
| GET | `/sdwan/v2.5/api/waninterfacelabels` | Get WAN interface labels for a tenant (v2 |
| POST | `/sdwan/v2.5/api/waninterfacelabels/query` | Query db for site WAN interfaces that match query parameters (v2 |
| GET | `/sdwan/v2.5/api/waninterfacelabels/{wantinterface_label_id}` | Get a specific WAN interface label (v2 |
| PUT | `/sdwan/v2.5/api/waninterfacelabels/{wantinterface_label_id}` | Update specific WAN interface label (v2 |
| GET | `/sdwan/v2.6/api/appdefs` | Get all application definitions (v2 |
| POST | `/sdwan/v2.6/api/appdefs` | Create an application definition (v2 |
| POST | `/sdwan/v2.6/api/appdefs/query` | Queries db for limit number of app defs that match query params |
| GET | `/sdwan/v2.6/api/appdefs/{appdef_id}` | Get application definition (v2 |
| PUT | `/sdwan/v2.6/api/appdefs/{appdef_id}` | Update an application definition (v2 |
| DELETE | `/sdwan/v2.6/api/appdefs/{appdef_id}` | Delete an application definition (v2 |
| POST | `/sdwan/v2.6/api/bgppeers/query` | Queries db for BGP peers that match query params |
| POST | `/sdwan/v2.6/api/elements/status/query` | Query and get element status objects for a tenant (v2 |
| GET | `/sdwan/v2.6/api/elements/{element_id}/status` | Get specific element status for a tenant (v2 |
| GET | `/sdwan/v2.6/api/sites/{site_id}/elements/{element_id}/bgppeers` | Get all BGP Peer configs (v2 |
| POST | `/sdwan/v2.6/api/sites/{site_id}/elements/{element_id}/bgppeers` | Create BGP peer config (v2 |
| PATCH | `/sdwan/v2.6/api/sites/{site_id}/elements/{element_id}/bgppeers` | Patch BGP Peers in Bulk (v2 |
| POST | `/sdwan/v2.6/api/sites/{site_id}/elements/{element_id}/bgppeers/query` | Queries db for limit number of BGP peers that match query params |
| GET | `/sdwan/v2.6/api/sites/{site_id}/elements/{element_id}/bgppeers/{bgp_peer_id}` | Get BGP Peer config (v2 |
| PUT | `/sdwan/v2.6/api/sites/{site_id}/elements/{element_id}/bgppeers/{bgp_peer_id}` | Update BGP Peer config (v2 |
| DELETE | `/sdwan/v2.6/api/sites/{site_id}/elements/{element_id}/bgppeers/{bgp_peer_id}` | Delete BGP Peer config (v2 |
| GET | `/sdwan/v2.6/api/waninterfacelabels` | Get WAN interface labels for a tenant (v2 |
| POST | `/sdwan/v2.6/api/waninterfacelabels/query` | Query db for site WAN interfaces that match query parameters (v2 |
| GET | `/sdwan/v2.6/api/waninterfacelabels/{wantinterface_label_id}` | Get a specific WAN interface label (v2 |
| PUT | `/sdwan/v2.6/api/waninterfacelabels/{wantinterface_label_id}` | Update specific WAN interface label (v2 |
| GET | `/sdwan/v2.9/api/sites/{site_id}/waninterfaces` | Get all Site WAN interfaces (v2 |
| POST | `/sdwan/v2.9/api/sites/{site_id}/waninterfaces` | Create a new Site WAN interface (v2 |
| GET | `/sdwan/v2.9/api/sites/{site_id}/waninterfaces/{wan_interface_id}` | Get a specific Site WAN interface (v2 |
| PUT | `/sdwan/v2.9/api/sites/{site_id}/waninterfaces/{wan_interface_id}` | Update the Site WAN interface (v2 |
| DELETE | `/sdwan/v2.9/api/sites/{site_id}/waninterfaces/{wan_interface_id}` | Delete existing WAN interface (v2 |
| POST | `/sdwan/v2.9/api/waninterfaces/query` | Query db for Site WAN interfaces that match query parameters (v2 |
| POST | `/sdwan/v3.0/api/bgppeers/query` | Queries db for BGP peers that match query params |
| POST | `/sdwan/v3.0/api/elements/rquery` | Query and get client elements across regions (v3 |
| GET | `/sdwan/v3.0/api/events/{event_id}` | Get event by ID |
| PUT | `/sdwan/v3.0/api/events/{event_id}` | Update event |
| GET | `/sdwan/v3.0/api/policysets` | Get all policy sets of tenant |
| POST | `/sdwan/v3.0/api/policysets` | Create a new Policy Set (v3 |
| POST | `/sdwan/v3.0/api/policysets/query` | Queries db for policysets that match query params |
| GET | `/sdwan/v3.0/api/policysets/{policy_set_id}` | Get a specific policy set of tenant |
| PUT | `/sdwan/v3.0/api/policysets/{policy_set_id}` | Update policy set |
| DELETE | `/sdwan/v3.0/api/policysets/{policy_set_id}` | Delete policy set |
| GET | `/sdwan/v3.0/api/policysets/{policy_set_id}/status` | Get a specific policy set status of tenant |
| POST | `/sdwan/v3.0/api/prefixes/query` | Queries the prefix set |
| GET | `/sdwan/v3.0/api/serviceendpoints` | Get ServiceEndpointList (v3 |
| POST | `/sdwan/v3.0/api/serviceendpoints` | Create a new Service Endpoint (v3 |
| POST | `/sdwan/v3.0/api/serviceendpoints/query` | Queries db for limit number of service bindings that match query params |
| GET | `/sdwan/v3.0/api/serviceendpoints/{service_endpoint_id}` | Get a ServiceEndpoint (v3 |
| PUT | `/sdwan/v3.0/api/serviceendpoints/{service_endpoint_id}` | Update a ServiceEndpoint (v3 |
| DELETE | `/sdwan/v3.0/api/serviceendpoints/{service_endpoint_id}` | Delete a Service Endpoint (v3 |
| PUT | `/sdwan/v3.0/api/sites/{site_id}/admin_state` | Update an existing site (v3 |
| GET | `/sdwan/v3.0/api/sites/{site_id}/bfdpeers` | Get bfdpeers (v3 |
| GET | `/sdwan/v3.0/api/sites/{site_id}/elements/{element_id}/bgppeers` | Get all BGP Peer configs (v3 |
| POST | `/sdwan/v3.0/api/sites/{site_id}/elements/{element_id}/bgppeers` | Create BGP peer config (v3 |
| POST | `/sdwan/v3.0/api/sites/{site_id}/elements/{element_id}/bgppeers/query` | Queries db for limit number of BGP peers that match query params |
| GET | `/sdwan/v3.0/api/sites/{site_id}/elements/{element_id}/bgppeers/{bgp_peer_id}` | Get BGP Peer config (v3 |
| PUT | `/sdwan/v3.0/api/sites/{site_id}/elements/{element_id}/bgppeers/{bgp_peer_id}` | Update BGP Peer config (v3 |
| DELETE | `/sdwan/v3.0/api/sites/{site_id}/elements/{element_id}/bgppeers/{bgp_peer_id}` | Delete BGP Peer config (v3 |
| GET | `/sdwan/v3.0/api/sites/{site_id}/hubclusters` | Get all hub clusters (v3 |
| POST | `/sdwan/v3.0/api/sites/{site_id}/hubclusters` | Creates a new hub cluster (v3 |
| GET | `/sdwan/v3.0/api/sites/{site_id}/hubclusters/{hub_cluster_id}` | Get specific hub cluster (v3 |
| PUT | `/sdwan/v3.0/api/sites/{site_id}/hubclusters/{hub_cluster_id}` | Update hub cluster (v3 |
| DELETE | `/sdwan/v3.0/api/sites/{site_id}/hubclusters/{hub_cluster_id}` | Delete hub cluster (v3 |
| GET | `/sdwan/v3.0/api/sites/{site_id}/hubclusters/{hub_cluster_id}/hubclustermembers` | Get all hub cluster members (v3 |
| POST | `/sdwan/v3.0/api/sites/{site_id}/hubclusters/{hub_cluster_id}/hubclustermembers` | Creates a new hub cluster member |
| GET | `/sdwan/v3.0/api/sites/{site_id}/hubclusters/{hub_cluster_id}/hubclustermembers/{hub_cluster_member_id}` | Get specific hub cluster member |
| PUT | `/sdwan/v3.0/api/sites/{site_id}/hubclusters/{hub_cluster_id}/hubclustermembers/{hub_cluster_member_id}` | Update specific hub cluster member |
| DELETE | `/sdwan/v3.0/api/sites/{site_id}/hubclusters/{hub_cluster_id}/hubclustermembers/{hub_cluster_member_id}` | Deletes specific hub cluster member |
| GET | `/sdwan/v3.0/api/sites/{site_id}/hubclusters/{hub_cluster_id}/hubclustermembers/{hub_cluster_member_id}/status` | Get specific hub cluster member state |
| GET | `/sdwan/v3.0/api/sites/{site_id}/hubclusters/{hub_cluster_id}/status` | Get specific hub cluster state (v3 |
| GET | `/sdwan/v3.0/api/sites/{site_id}/prismasase_connections` | Get SASE connections for sites (v3 |
| POST | `/sdwan/v3.0/api/sites/{site_id}/prismasase_connections` | Create a new SASE connection (v3 |
| GET | `/sdwan/v3.0/api/sites/{site_id}/prismasase_connections/{prismasase_connection_id}` | Get a specific SASE connection (v3 |
| PUT | `/sdwan/v3.0/api/sites/{site_id}/prismasase_connections/{prismasase_connection_id}` | Update the SASE connection (v3 |
| DELETE | `/sdwan/v3.0/api/sites/{site_id}/prismasase_connections/{prismasase_connection_id}` | Delete a SASE connection (V3 |
| GET | `/sdwan/v3.0/api/sites/{site_id}/wanpaths` | GET anynet link (v3 |
| GET | `/sdwan/v3.1/api/elements` | Get Elements of a tenant (v3 |
| POST | `/sdwan/v3.1/api/elements/query` | Queries db for limit number of elements that match query params |
| POST | `/sdwan/v3.1/api/elements/rquery` | Query elements across client tenants with region grouping and summary view (v3 |
| GET | `/sdwan/v3.1/api/elements/{element_id}` | Get Element of a tenant (v3 |
| PUT | `/sdwan/v3.1/api/elements/{element_id}` | Used for associations and element updates (v3 |
| POST | `/sdwan/v3.1/api/machines/rquery` | Query and get ESP machines across regions (v3 |
| POST | `/sdwan/v3.1/api/policyrules/query` | Queries db for policyrules that match query params |
| GET | `/sdwan/v3.1/api/policysets/{policy_set_id}/policyrules` | Get policy rules of tenant (v3 |
| POST | `/sdwan/v3.1/api/policysets/{policy_set_id}/policyrules` | Create a new Policy (v3 |
| GET | `/sdwan/v3.1/api/policysets/{policy_set_id}/policyrules/{policy_rule_id}` | Get a specific policy rule of tenant (v3 |
| PUT | `/sdwan/v3.1/api/policysets/{policy_set_id}/policyrules/{policy_rule_id}` | Update policy rule of tenant |
| DELETE | `/sdwan/v3.1/api/policysets/{policy_set_id}/policyrules/{policy_rule_id}` | Delete policy rule of tenant |
| POST | `/sdwan/v3.1/api/prefixes/query` | Queries the prefix set |
| GET | `/sdwan/v3.1/api/prismasase_connections/configs` | Get a specific SASE connection config (v3 |
| POST | `/sdwan/v3.1/api/prismasase_connections/configs` | Create a new SASE connection config (v3 |
| PUT | `/sdwan/v3.1/api/prismasase_connections/configs` | Update the SASE connection config (v3 |
| DELETE | `/sdwan/v3.1/api/prismasase_connections/configs` | Delete existing SASE connection config (v3 |
| GET | `/sdwan/v3.1/api/serviceendpoints` | Get ServiceEndpointList (v3 |
| POST | `/sdwan/v3.1/api/serviceendpoints` | Create a new Service Endpoint (v3 |
| POST | `/sdwan/v3.1/api/serviceendpoints/query` | Queries db for limit number of service bindings that match query params |
| GET | `/sdwan/v3.1/api/serviceendpoints/{service_endpoint_id}` | Get a ServiceEndpoint (v3 |
| PUT | `/sdwan/v3.1/api/serviceendpoints/{service_endpoint_id}` | Update a ServiceEndpoint (v3 |
| DELETE | `/sdwan/v3.1/api/serviceendpoints/{service_endpoint_id}` | Delete a Service Endpoint (v3 |
| GET | `/sdwan/v3.1/api/sites/{site_id}/prismasase_connections` | List SASE Connections v3 |
| POST | `/sdwan/v3.1/api/sites/{site_id}/prismasase_connections` | Create SASE Connection v3 |
| GET | `/sdwan/v3.1/api/sites/{site_id}/prismasase_connections/{prismasase_connection_id}` | Get SASE Connection v3 |
| PUT | `/sdwan/v3.1/api/sites/{site_id}/prismasase_connections/{prismasase_connection_id}` | Update SASE Connection v3 |
| DELETE | `/sdwan/v3.1/api/sites/{site_id}/prismasase_connections/{prismasase_connection_id}` | Delete SASE Connection v3 |
| GET | `/sdwan/v3.2/api/elements` | Get Elements of a tenant (v3 |
| POST | `/sdwan/v3.2/api/elements/query` | Queries db for limit number of elements that match query params |
| GET | `/sdwan/v3.2/api/elements/{element_id}` | Get Element of a tenant (v3 |
| PUT | `/sdwan/v3.2/api/elements/{element_id}` | Used for associations and element updates (v3 |
| GET | `/sdwan/v3.2/api/idps` | Get all idps (v3 |
| POST | `/sdwan/v3.2/api/idps` | Create idp (v3 |
| GET | `/sdwan/v3.2/api/idps/{idp_id}` | Get idp (v3 |
| PUT | `/sdwan/v3.2/api/idps/{idp_id}` | Update sso (v3 |
| DELETE | `/sdwan/v3.2/api/idps/{idp_id}` | Delete idp (v3 |
| POST | `/sdwan/v3.2/api/lannetworks/query` | Query db for Site LAN networks that match query parameters (v3 |
| POST | `/sdwan/v3.2/api/machines/rquery` | Query and get ESP machines across regions (v3 |
| GET | `/sdwan/v3.2/api/prismasase_connections/configs` | Get a specific SASE connection config (v3 |
| POST | `/sdwan/v3.2/api/prismasase_connections/configs` | Create a new SASE connection config (v3 |
| PUT | `/sdwan/v3.2/api/prismasase_connections/configs` | Update the SASE connection config (v3 |
| DELETE | `/sdwan/v3.2/api/prismasase_connections/configs` | Delete existing SASE connection config (v3 |
| GET | `/sdwan/v3.2/api/sites/{site_id}/lannetworks` | Get LAN networks (v3 |
| POST | `/sdwan/v3.2/api/sites/{site_id}/lannetworks` | Create a new LAN (v3 |
| POST | `/sdwan/v3.2/api/sites/{site_id}/lannetworks/query` | Query LAN networks that match query params (v3 |
| GET | `/sdwan/v3.2/api/sites/{site_id}/lannetworks/{lannetwork_id}` | Get LAN network (v3 |
| PUT | `/sdwan/v3.2/api/sites/{site_id}/lannetworks/{lannetwork_id}` | Update an existing LAN (v3 |
| DELETE | `/sdwan/v3.2/api/sites/{site_id}/lannetworks/{lannetwork_id}` | Delete an existing LAN (v3 |
| GET | `/sdwan/v3.3/api/idps` | Get all idps (v3 |
| POST | `/sdwan/v3.3/api/idps` | Create idp (v3 |
| GET | `/sdwan/v3.3/api/idps/{idp_id}` | Get idp (v3 |
| PUT | `/sdwan/v3.3/api/idps/{idp_id}` | Update sso (v3 |
| DELETE | `/sdwan/v3.3/api/idps/{idp_id}` | Delete idp (v3 |
| POST | `/sdwan/v3.3/api/lannetworks/query` | Query db for Site LAN networks that match query parameters (v3 |
| GET | `/sdwan/v3.3/api/sites/{site_id}/lannetworks` | Get LAN networks (v3 |
| POST | `/sdwan/v3.3/api/sites/{site_id}/lannetworks` | Create a new LAN (v3 |
| POST | `/sdwan/v3.3/api/sites/{site_id}/lannetworks/query` | Query LAN networks that match query params (v3 |
| GET | `/sdwan/v3.3/api/sites/{site_id}/lannetworks/{lannetwork_id}` | Get LAN network (v3 |
| PUT | `/sdwan/v3.3/api/sites/{site_id}/lannetworks/{lannetwork_id}` | Update an existing LAN (v3 |
| DELETE | `/sdwan/v3.3/api/sites/{site_id}/lannetworks/{lannetwork_id}` | Delete an existing LAN (v3 |
| POST | `/sdwan/v3.4/api/anynetlinks` | Create anynet link (v3 |
| GET | `/sdwan/v3.4/api/anynetlinks/{anynet_id}` | GET anynet link (v3 |
| PUT | `/sdwan/v3.4/api/anynetlinks/{anynet_id}` | Update anynet link (v3 |
| DELETE | `/sdwan/v3.4/api/anynetlinks/{anynet_id}` | Delete anynet link (v3 |
| POST | `/sdwan/v3.5/api/topology` | Query topology (v3 |
| POST | `/sdwan/v3.6/api/topology` | Query topology (v3 |
| POST | `/sdwan/v3.7/api/events/query` | EventsQueryAPI (v3 |
| GET | `/sdwan/v3.8/api/elementmodels` | Get all element models (v3 |
| GET | `/sdwan/v3.8/api/sites/{site_id}/elements/{element_id}/interfaces/{interface_id}/status` | Get interface status (v3 |
| GET | `/sdwan/v3.9/api/elementmodels` | Get all element models (v3 |
| GET | `/sdwan/v3.9/api/sites/{site_id}/elements/{element_id}/interfaces/{interface_id}/status` | Get interface status (v3 |
| POST | `/sdwan/v4.0/api/anynetlinks` | Create anynet link (v4 |
| POST | `/sdwan/v4.0/api/anynetlinks/query` | Query Anynet Links (v4 |
| GET | `/sdwan/v4.0/api/anynetlinks/{anynet_id}` | GET anynet link (v4 |
| PUT | `/sdwan/v4.0/api/anynetlinks/{anynet_id}` | Update anynet link (v4 |
| DELETE | `/sdwan/v4.0/api/anynetlinks/{anynet_id}` | Delete anynet link (v4 |
| POST | `/sdwan/v4.0/api/events/query` | EventsQueryAPI (v4 |
| POST | `/sdwan/v4.0/api/hubclusters/query` | Query hub clusters (v4 |
| POST | `/sdwan/v4.0/api/sites/{ep1_site_id}/anynetlinks/bulkoperations` | Create anynet link in Bulk (v4 |
| GET | `/sdwan/v4.0/api/sites/{site_id}/hubclusters` | Get all hub clusters (v4 |
| POST | `/sdwan/v4.0/api/sites/{site_id}/hubclusters` | Creates a new hub cluster (v4 |
| GET | `/sdwan/v4.0/api/sites/{site_id}/hubclusters/{hub_cluster_id}` | Get specific hub cluster (v4 |
| PUT | `/sdwan/v4.0/api/sites/{site_id}/hubclusters/{hub_cluster_id}` | Update hub cluster (v4 |
| DELETE | `/sdwan/v4.0/api/sites/{site_id}/hubclusters/{hub_cluster_id}` | Delete hub cluster (v4 |
| POST | `/sdwan/v4.0/api/sites/{site_id}/hubclusters/{hub_cluster_id}/operations` | Operations hub cluster api (v4 |
| GET | `/sdwan/v4.0/api/sites/{site_id}/hubclusters/{hubcluster_id}/status` | Get hub cluster status (v4 |
| GET | `/sdwan/v4.12/api/sites` | Get all sites of a tenant (v4 |
| POST | `/sdwan/v4.12/api/sites` | Create a site (v4 |
| POST | `/sdwan/v4.12/api/sites/query` | Queries db for limit number of sites that match query params |
| GET | `/sdwan/v4.12/api/sites/{site_id}` | Get Site of a tenant by tenant ID and site id (v4 |
| PUT | `/sdwan/v4.12/api/sites/{site_id}` | Update an existing site (v4 |
| DELETE | `/sdwan/v4.12/api/sites/{site_id}` | Delete a site (v4 |
| GET | `/sdwan/v4.13/api/sites` | Get all sites of a tenant (v4 |
| POST | `/sdwan/v4.13/api/sites` | Create a site (v4 |
| POST | `/sdwan/v4.13/api/sites/query` | Queries db for limit number of sites that match query params |
| GET | `/sdwan/v4.13/api/sites/{site_id}` | Get Site of a tenant by tenant ID and site id (v4 |
| PUT | `/sdwan/v4.13/api/sites/{site_id}` | Update an existing site (v4 |
| DELETE | `/sdwan/v4.13/api/sites/{site_id}` | Delete a site (v4 |
| POST | `/sdwan/v4.20/api/interfaces/query` | Queries db for limit number of interfaces that match query params |
| GET | `/sdwan/v4.20/api/sites/{site_id}/elements/{element_id}/interfaces` | Get all Interfaces (v4 |
| POST | `/sdwan/v4.20/api/sites/{site_id}/elements/{element_id}/interfaces` | Create a Interface (v4 |
| GET | `/sdwan/v4.20/api/sites/{site_id}/elements/{element_id}/interfaces/{interface_id}` | Get Interface (v4 |
| PUT | `/sdwan/v4.20/api/sites/{site_id}/elements/{element_id}/interfaces/{interface_id}` | Update an Interface (v4 |
| DELETE | `/sdwan/v4.20/api/sites/{site_id}/elements/{element_id}/interfaces/{interface_id}` | Delete a Interface (v4 |
| POST | `/sdwan/v4.21/api/interfaces/query` | Queries db for limit number of interfaces that match query params |
| GET | `/sdwan/v4.21/api/sites/{site_id}/elements/{element_id}/interfaces` | Get all Interfaces (v4 |
| POST | `/sdwan/v4.21/api/sites/{site_id}/elements/{element_id}/interfaces` | Create a Interface (v4 |
| GET | `/sdwan/v4.21/api/sites/{site_id}/elements/{element_id}/interfaces/{interface_id}` | Get Interface (v4 |
| PUT | `/sdwan/v4.21/api/sites/{site_id}/elements/{element_id}/interfaces/{interface_id}` | Update an Interface (v4 |
| DELETE | `/sdwan/v4.21/api/sites/{site_id}/elements/{element_id}/interfaces/{interface_id}` | Delete a Interface (v4 |

</details>

See [SD-WAN Unified APIs](/sdwan/api/) for full details.

## November 2026

### Prisma SASE — Msp Paygo (Updated)

The MSP PayGo Service API now supports the `PAB_PRO` (PAB Pro) package type.

- Added `PAB_PRO` to the `packageType` values.
- `POST /mt/paygo/v1/tenant/{rootTsgId}/activate-child` accepts a new `pabPro` block, which is required when `packageType` is `PAB_PRO`.

See [Msp Paygo APIs](/sase/api/msp-paygo/msp-paygo-service-api/) for full details.

## September 2026

### Prisma SASE — Msp Paygo (New)

These APIs enable mSP PayGo lifecycle management APIs for child tenant provisioning, SCM onboarding, CIE configuration, and edge location lookup.

<details><summary>View endpoints (17)</summary>

| Method | Endpoint | Description |
| ------ | -------- | ----------- |
| POST | `/mt/config/v1/user` | Create child tenant service account |
| GET | `/mt/paygo/v1/cie/details` | Get CIE SP entity details |
| POST | `/mt/paygo/v1/cie/validate-url` | Validate SAML metadata URL |
| GET | `/mt/paygo/v1/locations` | Get edge locations by theater |
| GET | `/mt/paygo/v1/locations/nearest` | Find nearest edge locations |
| GET | `/mt/paygo/v1/packages` | List product packages |
| GET | `/mt/paygo/v1/packages/{id}/manifest` | Get package manifest |
| GET | `/mt/paygo/v1/packages/{packageId}/regions` | Get supported regions for a package |
| GET | `/mt/paygo/v1/tenant/{rootTsgId}` | List child tenants under a root |
| POST | `/mt/paygo/v1/tenant/{rootTsgId}/activate-child` | Activate a child tenant |
| PUT | `/mt/paygo/v1/tenant/{rootTsgId}/child/{childTsgId}` | Amend child tenant SKU allocations |
| DELETE | `/mt/paygo/v1/tenant/{rootTsgId}/child/{childTsgId}` | Deprovision a child tenant |
| GET | `/mt/paygo/v1/usage/activity-log/child/{childTsgId}` | Activity log for a child tenant |
| GET | `/mt/paygo/v1/usage/summary/child/{childTsgId}` | Usage summary for a child tenant |
| GET | `/mt/paygo/v1/usage/totals` | Get aggregated usage totals |
| GET | `/mt/paygo/v1/usage/trend/mobile-users` | 6-month mobile user trend |
| GET | `/mt/paygo/v1/usage/trend/sites` | 6-month remote network site trend |

</details>

See [Msp Paygo APIs](/sase/api/msp-paygo/msp-paygo-service-api/) for full details.

## August 2026

### System Metrics API v3.0 (New)

System Metrics API v3.0 provides core device health metrics such as CPU, memory, and disk usage. Refer to the following API documentations for the complete list of supported metrics.

[Unified API](/sdwan/api/are-sysmetricv-3-n-0-querysysmetrics-v-3-0/) `POST /sdwan/monitor/v3.0/api/monitor/sys_metrics` <br/>
[Legacy API](/sdwan/api/legacy/are-sysmetricv-3-n-0-querysysmetrics-v-3-0/) `POST /v3.0/api/tenants/:tenant_id/monitor/sys_metrics`

Key behavior updates in v3.0:

- **DiskUsage:** Percentage of used disk space.
- **MemoryUsage:** Percentage of used memory.
- **CPUUsage:** Minimum and maximum usage.

See [Unified API](/sdwan/api/) and [Legacy API](/sdwan/api/legacy/) for all supported APIs.

---

### SD-WAN Legacy — Legacy APIs (New)

Managing Prisma SD-WAN configuration via the Legacy API.

See [SD-WAN Legacy APIs](/sdwan/api/legacy/) for full details.

---

### SD-WAN Unified — Unified APIs (New)

Managing Prisma SD-WAN configuration via the Unified API.

See [SD-WAN Unified APIs](/sdwan/api/) for full details.

## July 2026

### Prisma SD-WAN — SD-WAN 6.8.1 Controller APIs (Updated)

Updated Unified and Legacy APIs with 61 new endpoints across multiple categories for SD-WAN 6.8.1.

<details><summary>View categories (8)</summary>

| Category | Description |
| -------- | ----------- |
| OSPF | Routing configuration endpoints for OSPF protocol management |
| Performance Management | Monitoring and managing SD-WAN performance metrics |
| Prisma Access Configs | Prisma Access integration configurations |
| Topology | Network topology management |
| System Administration | System-level administrative operations |
| Security Policy | Security policy management |
| Site Configuration | SD-WAN site configuration and management |
| Network Constructs | Network construct definitions |

</details>

See [Prisma SD-WAN Unified APIs](/sdwan/api/) and [Legacy APIs](/sdwan/api/legacy/) for full details.

## April 2026

### 5G Monitoring — Usage Metric Endpoints (Updated)

Visibility into 5G usage metrics for monitored deployments.

See [SASE 5G Monitoring APIs](/sase/api/mt-monitor/) for full details.

## March 2026

### Prisma Access — Site Creation API Workflow (New)

Programmatic site creation and license management through the Configuration Orchestration API.

See [Site Creation API Workflow](/sase/api/config-orch/site-license-workflow/) for full details.

## February 2026

### Prisma Access Browser for MSP — MSP Management APIs (New)

Managed Service Providers can manage Prisma Access Browser deployments across multiple tenants.

See [Prisma Browser for MSP APIs](/sase/api/pab-msp/pab-msp-api/) for full details.

---

### 5G Monitoring — 5G Monitor Service APIs (New)

Real-time visibility and telemetry for enterprise 5G infrastructure. Monitor subscriber registrations, regional trends, mapping data, proxy health, and interconnect throughput.

<details><summary>View all endpoints (19)</summary>

| Method | Endpoint | Description |
| ------ | -------- | ----------- |
| GET | `/mt/monitor/5g/tenants` | List monitored 5G tenants |
| GET | `/mt/monitor/5g/ueIp/registered` | Get registered UE IP addresses |
| GET | `/mt/monitor/5g/ueIp/region` | Get UE IP addresses by region |
| GET | `/mt/monitor/5g/ueIp/registered/trend` | Get registered UE IP trend data |
| GET | `/mt/monitor/5g/ueIp/deregistered/trend` | Get deregistered UE IP trend data |
| GET | `/mt/monitor/5g/ueIp/count` | Get UE IP address count |
| GET | `/mt/monitor/5g/unknownIp/region` | Get unknown IP addresses by region |
| GET | `/mt/monitor/5g/unknownIp/trend` | Get unknown IP trend data |
| GET | `/mt/monitor/5g/mapping/activeUEs` | Get active UE mappings |
| GET | `/mt/monitor/5g/mapping/configuredUEs` | Get configured UE mappings |
| GET | `/mt/monitor/5g/mapping/unknownUEs` | Get unknown UE mappings |
| GET | `/mt/monitor/5g/mapping/region` | Get UE mappings by region |
| GET | `/mt/monitor/5g/mapping` | Get all UE mapping data |
| GET | `/mt/monitor/5g/proxy` | Get proxy health status |
| GET | `/mt/monitor/5g/incidents/count` | Get incident count |
| GET | `/mt/monitor/5g/api/stats` | Get API usage statistics |
| GET | `/mt/monitor/5g/interconnect/details` | Get interconnect details |
| GET | `/mt/monitor/5g/interconnect/throughput` | Get interconnect throughput |
| GET | `/mt/monitor/5g/users` | Get 5G user information |

</details>

See [SASE 5G Monitoring APIs](/sase/api/mt-monitor/) for full details.

---

### Multitenant Interconnect — SP Interconnect Migration (Deprecated)

Backbone and Connection APIs are deprecated and replaced by the Service Provider (SP) Interconnect APIs. Migrate existing integrations to the new SP Interconnect endpoints.

See [SP Interconnect APIs](/sase/api/mt-interconnect/introduction/) for full details.

## October 2025

### 5G Manage Services — Additional APIs (Updated)

Expanded capabilities for managing 5G service configurations.

See [SASE 5G Manage Services APIs](/sase/api/manage-services-5g/introduction/) for full details.

## July 2025

### Identity Security — Identity Security Posture Management APIs (New)

Assess and manage identity security posture across the SASE platform.

See [Identity Security Posture Management APIs](/sase/api/identity-sspm/) for full details.

## June 2025

### SaaS Security Posture Management — Plugin API (Updated)

Plugin API extends SSPM capabilities for custom SaaS application integrations.

See [SaaS Security Posture Management APIs](/sase/api/sspm/) for full details.

## May 2025

### 5G Manage Services — 5G Management APIs (New)

Management capabilities for 5G network services within the SASE platform.

See [SASE 5G Manage Services APIs](/sase/api/manage-services-5g/introduction/) for full details.

## April 2025

### Prisma Access — Insights 3.0 APIs (New)

Major version update providing enhanced analytics and monitoring capabilities for Prisma Access deployments.

See [Prisma Access Insights 3.0 APIs](/access/api/insights/) for full details.

## February 2025

### Prisma Access — Configuration Orchestration APIs (New)

Orchestrated configuration management across Prisma Access deployments.

See [Prisma Access Configuration Orchestration APIs](/sase/api/introduction/) for full details.

## January 2025

### SaaS Security Posture Management — SSPM APIs (New)

Programmatic management of SaaS security posture policies, assessments, and remediation.

See [SaaS Security Posture Management APIs](/sase/api/sspm/) for full details.

## October 2024

### Prisma Access Browser — Browser Management APIs (New)

Manage Prisma Access Browser configurations, policies, and deployments.

See [Prisma Access Browser APIs](/access/api/browser-mgmt/prisma-browser-management-console-public-api/) for full details.

---

### Aggregate Monitoring — Additional Endpoints (Updated)

Expanded monitoring coverage for tenant resources and connectivity.

See [Aggregate Monitoring APIs](/sase/api/mt-monitor/) for full details.

## July 2024

### Multitenant Interconnect — Interconnect APIs (New)

Manage interconnect configurations across multiple tenants in the SASE platform.

See [Multitenant Interconnect APIs](/sase/api/mt-interconnect/introduction/) for full details.

## April 2024

### Multitenant Notifications — Notification APIs (New)

Configure and manage notification configurations and alert policies for multitenant SASE deployments.

See [Multitenant Notification APIs](/sase/api/mt-notifications/) for full details.

## September 2023

### Prisma Access — Autonomous DEM APIs (New)

Access Autonomous Digital Experience Management summary, distribution, and timeseries data including application and agent scores.

See [Autonomous DEM APIs](/access/api/adem/introduction/) and [ADEM examples](/access/docs/adem/examples/application-performance/mu-experience-score-for-an-app/) for full details. For more information, see [AI-Powered Autonomous DEM](https://docs.paloaltonetworks.com/autonomous-dem/administration).

## May 2023

### Identity and Access Management — Custom Roles and Permission Sets (New)

Fine-grained access control management for SASE tenants via custom roles and permission sets.

| Method | Endpoint | Description |
| ------ | -------- | ----------- |
| GET/POST | `/iam/v1/custom-roles` | Manage custom roles |
| GET/POST | `/iam/v1/permission-sets` | Manage permission sets |

See [Custom Roles](/sase/api/iam/custom-roles/) and [Permission Sets](/sase/api/iam/permission-sets/) for full details.

## April 2023

### Prisma Access — ZTNA Connector APIs (New)

Zero Trust Network Access Connector management APIs.

See [ZTNA Connector APIs](/access/api/ztna/ztna-connector-api/) for full details.

---

### Prisma Access — Configuration Hotfix (Updated)

Removed `region_ipv6` object from Mobile Agent infrastructure settings payload. Added a usage note for Unified Prisma SD-WAN APIs.

| Method | Endpoint | Description |
| ------ | -------- | ----------- |
| POST | `/sse/config/v1/mobile-agent/infrastructure-settings` | Removed `region_ipv6` from payload |

See [Prisma Access Configuration APIs](/access/api/prisma-access-config/) for full details.

## March 2023

### Prisma Access — Configuration Updates (Updated)

Multiple additions including cloud authentication profiles, traffic steering rules rename, tenant onboarding, local user groups, service connection groups, BGP routing, and mobile agent enhancements.

<details><summary>View endpoints (7)</summary>

| Method | Endpoint | Description |
| ------ | -------- | ----------- |
| POST | `/sse/config/v1/enable` | API-based onboarding of Prisma Access tenants |
| GET/POST | `/sse/config/v1/authentication-profiles` | Cloud (CIE) authentication profile support |
| GET/POST | `/sse/config/v1/local-user-groups` | Local user group management |
| GET/POST | `/sse/config/v1/service-connection-groups` | Service connection group management |
| GET | `/sse/config/v1/mobile-agent/agent-versions` | Retrieve available agent versions |
| POST | `/sse/config/v1/mobile-agent/agent-profiles` | Manage custom agent profiles |
| POST | `/sse/config/v1/mobile-agent/tunnel-profiles` | Manage custom tunnel profiles |

</details>

See [Prisma Access Configuration APIs](/access/api/prisma-access-config/) for full details.

## December 2022

### Subscription Service — License Allocation Endpoints (New)

Allocate licenses to tenant service groups.

See [Subscription Service](/sase/api/subscription/) for full details.

## November 2022

### Prisma Access — Mobile Agent Endpoints (New)

Mobile Agent (GlobalProtect) endpoints added to Prisma Access Configuration API.

See [Mobile Agent APIs](/access/api/prisma-access-config/mobile-agent/) for full details.

## September 2022

### Authentication Service — OAuth 2.0 APIs (New)

Obtain access tokens and retrieve OAuth 2.0 user claims for authenticating SASE API requests.

| Method | Endpoint | Description |
| ------ | -------- | ----------- |
| POST | `/auth/v1/oauth2/access_token` | Create an access token |
| GET | `/auth/v1/oauth2/userinfo` | Retrieve OAuth 2.0 claims |
| POST | `/auth/v1/oauth2/userinfo` | Retrieve OAuth 2.0 claims |

See [Authentication Service APIs](/sase/api/auth/) for full details.

---

### Tenancy — Tenant Service Group APIs (New)

Create and manage tenant service groups, including listing ancestors and children in the tenant hierarchy.

<details><summary>View all endpoints (7)</summary>

| Method | Endpoint | Description |
| ------ | -------- | ----------- |
| GET | `/tenancy/v1/tenant_service_groups` | List all tenant service groups |
| POST | `/tenancy/v1/tenant_service_groups` | Create a tenant service group |
| GET | `/tenancy/v1/tenant_service_groups/{tsg_id}` | Get a tenant service group |
| PUT | `/tenancy/v1/tenant_service_groups/{tsg_id}` | Update a tenant service group |
| DELETE | `/tenancy/v1/tenant_service_groups/{tsg_id}` | Delete a tenant service group |
| POST | `/tenancy/v1/tenant_service_groups/{tsg_id}/operations/list_ancestors` | List tenant service group ancestors |
| POST | `/tenancy/v1/tenant_service_groups/{tsg_id}/operations/list_children` | List tenant service group children |

</details>

See [Tenancy APIs](/sase/api/tenancy/) for full details.

---

### Identity and Access Management — Core IAM APIs (New)

Manage access policies, roles, service accounts, user accounts, and permissions for SASE tenant identities.

| Method | Endpoint | Description |
| ------ | -------- | ----------- |
| GET | `/iam/v1/access_policies` | List all access policies |
| POST | `/iam/v1/access_policies` | Assign an access policy |
| GET | `/iam/v1/roles` | List all roles |
| GET | `/iam/v1/service_accounts` | List all service accounts |
| POST | `/iam/v1/service_accounts` | Create a service account |

<details><summary>View all endpoints (14)</summary>

| Method | Endpoint | Description |
| ------ | -------- | ----------- |
| GET | `/iam/v1/access_policies` | List all access policies |
| POST | `/iam/v1/access_policies` | Assign an access policy |
| GET | `/iam/v1/access_policies/{id}` | Get an access policy |
| DELETE | `/iam/v1/access_policies/{id}` | Delete an access policy |
| GET | `/iam/v1/roles` | List all roles |
| GET | `/iam/v1/roles/{name}` | Get a role |
| GET | `/iam/v1/service_accounts` | List all service accounts |
| POST | `/iam/v1/service_accounts` | Create a service account |
| GET | `/iam/v1/service_accounts/{id}` | Get a service account |
| PUT | `/iam/v1/service_accounts/{id}` | Update a service account |
| DELETE | `/iam/v1/service_accounts/{id}` | Delete a service account |
| POST | `/iam/v1/service_accounts/{id}/operations/reset` | Reset a service account |
| GET | `/iam/v1/sso_users` | Verify a user account |
| POST | `/iam/v1/sso_users` | Create an SSO account |

</details>

See [Identity and Access Management APIs](/sase/api/iam/) for full details.

## Late August 2022

### Aggregate Monitoring — DataResources and Query Filters (Updated)

New DataResources endpoints, query filters, and properties for aggregate monitoring.

<details><summary>View endpoints (6)</summary>

| Method | Endpoint | Description |
| ------ | -------- | ----------- |
| POST | `/mt/monitor/v1/agg/serviceconnectivity` | Get RN and SC site status count |
| POST | `/mt/monitor/v1/agg/serviceconnectivity/cdlstatus` | Get CDL connectivity status |
| POST | `/mt/monitor/v1/agg/serviceconnectivity/gatewaystatus` | Get mobile gateway connection status |
| GET | `/mt/monitor/v1/agg/serviceconnectivity/licenseallocated` | Get total GP licenses allocated |
| POST | `/mt/monitor/v1/agg/serviceconnectivity/topoutliers` | Get top outliers |
| POST | `/mt/monitor/v1/agg/serviceconnectivity/uniqueusers` | List unique GP users |

</details>

See [Aggregate Monitoring APIs](/sase/api/mt-monitor/) for full details.

## August 2022

### Aggregate Monitoring — DataResources Expansion (Updated)

Added required `X-PANW-Region` header, new DataResources endpoints, moved upgrade list to InsightsResources, renamed query filters, and removed `license_type` parameter.

<details><summary>View endpoints (6)</summary>

| Method | Endpoint | Description |
| ------ | -------- | ----------- |
| POST | `/mt/monitor/v1/agg/alerts` | Aggregate alerts |
| POST | `/mt/monitor/v1/agg/applicationUsage` | Application usage data |
| POST | `/mt/monitor/v1/agg/applications` | Application aggregates |
| POST | `/mt/monitor/v1/agg/resource` | Resource aggregates |
| POST | `/mt/monitor/v1/agg/threats` | Threat aggregates |
| POST | `/mt/monitor/v1/agg/urlLogs` | URL log aggregates |

</details>

See [Aggregate Monitoring APIs](/sase/api/mt-monitor/) for full details.

---

### Prisma Access — Traffic Steering and Certificates (Updated)

Added traffic steering APIs and certificate import endpoint.

| Method | Endpoint | Description |
| ------ | -------- | ----------- |
| POST | `/sse/config/v1/certificates/import` | Import a certificate |

See [Prisma Access Configuration APIs](/access/api/prisma-access-config/) for full details.

## July 2022

### Prisma SD-WAN — Initial Documentation Release (New)

First documentation release of Prisma SD-WAN APIs.

See [Prisma SD-WAN APIs](/sdwan/docs/) for full details.

---

### Prisma Access — Configuration and Insights Updates (Updated)

Added `shared-infrastructure-settings`, `internal-dns-servers`, and `service-connections` endpoints. Renamed `Remote Networks` to `Service Setup`. Removed API Server Status APIs from Insights.

See [Prisma Access Configuration APIs](/access/api/prisma-access-config/) for full details.

## April 2022

### Prisma Access — Configuration URI Migration (Updated)

Configuration APIs updated with new `/sse` prefix (e.g., `/config/v1/...` → `/sse/config/v1/...`). Resource-by-ID endpoints no longer support the `folder` query parameter.

| Method | Endpoint | Description |
| ------ | -------- | ----------- |
| POST | `/sse/config/v1/config-versions:load` | Load configuration (replaces `/config/v1/load-config`) |
| POST | `/sse/config/v1/config-versions/candidate:push` | Push candidate config (replaces `/config/v1/running/push`) |
| GET | `/sse/config/v1/config-versions/{version}` | Get config version (new) |

See [Prisma Access Configuration APIs](/access/api/prisma-access-config/) for full details.

## March 2022

### Prisma SASE — Initial Platform Release (New)

First public release supporting tenant and identity management, common authentication, subscription monitoring, Prisma Access configuration, and aggregate monitoring for MSSPs.

See [Prisma SASE documentation](/sase/docs/api-call) for full details.
