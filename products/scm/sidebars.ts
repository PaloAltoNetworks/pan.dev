module.exports = {
  scm_docs: [
    {
      type: "doc",
      id: "scm/docs/home",
    },
    {
      type: "category",
      label: "Introduction",
      collapsed: false,
      items: [
        {
          type: "doc",
          id: "scm/docs/getstarted",
        },
        {
          type: "doc",
          id: "scm/docs/tenant-service-groups",
        },
        {
          type: "doc",
          id: "scm/docs/service-accounts",
        },
        {
          type: "doc",
          id: "scm/docs/api-best-practices",
        },
        {
          type: "category",
          label: "Roles",
          collapsed: true,
          items: [
            {
              type: "doc",
              id: "scm/docs/roles-overview",
            },
            {
              type: "doc",
              id: "scm/docs/roles-assign",
            },
            {
              type: "doc",
              id: "scm/docs/all-roles",
            },
          ],
        },
        {
          type: "category",
          label: "Access Tokens",
          collapsed: true,
          items: [
            {
              type: "doc",
              id: "scm/docs/access-tokens",
            },
            {
              type: "doc",
              id: "scm/docs/scope",
            },
          ],
        },
        {
          type: "doc",
          id: "scm/docs/api-call",
        },
        {
          type: "doc",
          id: "scm/docs/user-accounts",
        },
      ],
    },
    {
      type: "category",
      label: "Release Information",
      collapsed: true,
      items: [

        {
          type: "category",
          label: "Release Notes",
          collapsed: true,
          items: [
            {
              type: "doc",
              id: "scm/docs/release-notes/release-notes",
            },
          ],
        },
      ],
    },
    {
      type: "category",
      label: "SASE Configuration",
      collapsed: true,
      items: [
        {
          type: "category",
          label: "Configuration Operations",
          items: [
            {
              type: "doc",
              id: "scm/api/config/sase/operations/operations-api",
            },
            require("./api/config/sase/operations/sidebar"),
          ],
        },
        {
          type: "category",
          label: "Configuration Setup",
          items: [
            {
              type: "doc",
              id: "scm/api/config/sase/setup/setup-api",
            },
            {
              type: "doc",
              id: "scm/api/config/sase/setup/snippet-sharing",
            },
            require("./api/config/sase/setup/sidebar"),
            {
              "type": "category",
              "label": "Device Onboarding",
              "collapsed": true,
              "items": [
                require("./api/config/sase/setup/device-onboarding/sidebar"),
              ]
            },
            {
              "type": "category",
              "label": "Software Update",
              "collapsed": true,
              "items": [
                require("./api/config/sase/setup/software-update/sidebar"),
              ]
            },
          ],
        },
        {
          type: "category",
          label: "Network Configuration",
          items: [
            {
              type: "doc",
              id: "scm/api/config/sase/network/network-api",
            },
            require("./api/config/sase/network/sidebar"),
            {
              type: "category",
              label: "Logical Routers",
              collapsed: true,
              items: [require("./api/config/sase/network/logical-routers/sidebar")],
            },
            {
              type: "category",
              label: "Virtual Routers",
              collapsed: true,
              items: [require("./api/config/sase/network/virtual-routers/sidebar")],
            },
            {
              type: "category",
              label: "VR Routing Profiles",
              collapsed: true,
              items: [require("./api/config/sase/network/vr-routing-profiles/sidebar")],
            },
          ],
        },
        {
          type: "category",
          label: "Network Deployment",
          items: [
            {
              type: "doc",
              id: "scm/api/config/sase/deployment/deployment-api",
            },
            require("./api/config/sase/deployment/sidebar"),
          ],
        },
        {
          type: "category",
          label: "Identity Services",
          items: [
            {
              type: "doc",
              id: "scm/api/config/sase/identity/identity-api",
            },
            require("./api/config/sase/identity/sidebar"),
          ],
        },
        {
          type: "category",
          label: "GlobalProtect",
          items: [
            {
              type: "doc",
              id: "scm/api/config/sase/mobileagent/mobileagent-api",
            },
            require("./api/config/sase/mobileagent/sidebar"),
          ],
        },
        {
          type: "category",
          label: "Objects",
          items: [
            {
              type: "doc",
              id: "scm/api/config/sase/objects/objects-api",
            },
            require("./api/config/sase/objects/sidebar"),
          ],
        },
        {
          type: "category",
          label: "Security Services",
          items: [
            {
              type: "doc",
              id: "scm/api/config/sase/security/security-api",
            },
            require("./api/config/sase/security/sidebar"),
          ],
        },
      ],
    },
    {
      type: "category",
      label: "NGFW Configuration",
      collapsed: true,
      items: [
        {
          type: "category",
          label: "Configuration Operations",
          items: [
            {
              type: "doc",
              id: "scm/api/config/ngfw/operations/operations-api-ngfw",
            },
            require("./api/config/ngfw/operations/sidebar"),
          ],
        },
        {
          type: "category",
          label: "Configuration Setup",
          items: [
            {
              type: "doc",
              id: "scm/api/config/ngfw/setup/setup-api-ngfw",
            },
            {
              type: "doc",
              id: "scm/api/config/ngfw/setup/snippet-sharing",
            },
            {
              type: "doc",
              id: "scm/api/config/ngfw/setup/device-onboarding/site-management",
            },
            require("./api/config/ngfw/setup/sidebar"),
            {
              "type": "category",
              "label": "Device Onboarding",
              "collapsed": true,
              "items": [
                require("./api/config/ngfw/setup/device-onboarding/sidebar"),
              ]
            },
            {
              "type": "category",
              "label": "Software Update",
              "collapsed": true,
              "items": [
                require("./api/config/ngfw/setup/software-update/sidebar"),
              ]
            },
          ],
        },
        {
          type: "category",
          label: "Identity Services",
          items: [
            {
              type: "doc",
              id: "scm/api/config/ngfw/identity/identity-api-ngfw",
            },
            require("./api/config/ngfw/identity/sidebar"),
          ],
        },
        {
          type: "category",
          label: "Device Configuration",
          items: [
            {
              type: "doc",
              id: "scm/api/config/ngfw/device/device-api",
            },
            require("./api/config/ngfw/device/sidebar"),
          ],
        },
        {
          type: "category",
          label: "Network Configuration",
          items: [
            {
              type: "doc",
              id: "scm/api/config/ngfw/network/network-api",
            },
            require("./api/config/ngfw/network/sidebar"),
            {
              type: "category",
              label: "Logical Routers",
              collapsed: true,
              items: [require("./api/config/ngfw/network/logical-routers/sidebar")],
            },
            {
              type: "category",
              label: "Virtual Routers",
              collapsed: true,
              items: [require("./api/config/ngfw/network/virtual-routers/sidebar")],
            },
            {
              type: "category",
              label: "VR Routing Profiles",
              collapsed: true,
              items: [require("./api/config/ngfw/network/vr-routing-profiles/sidebar")],
            },
          ],
        },
        {
          type: "category",
          label: "Objects",
          items: [
            {
              type: "doc",
              id: "scm/api/config/ngfw/objects/objects-api-ngfw",
            },
            require("./api/config/ngfw/objects/sidebar"),
          ],
        },
        {
          type: "category",
          label: "Security Services",
          items: [
            {
              type: "doc",
              id: "scm/api/config/ngfw/security/security-api-ngfw",
            },
            require("./api/config/ngfw/security/sidebar"),
          ],
        },
      ],
    },
    {
      type: "category",
      label: "NGTS Configuration",
      collapsed: true,
      items: [
        {
          type: "doc",
          id: "scm/api/config/ngts/ngts-api",
        },
        require("./api/config/ngts/sidebar"),
      ],
    },
    {
      type: "category",
      label: "Incidents API",
      collapsed: true,
      items: [
        {
          type: "doc",
          id: "scm/api/config/incidents/incident-scm",
        },
        require("./api/config/incidents/sidebar"),
      ],
    },
    {
      type: "category",
      label: "Posture",
      collapsed: true,
      items: [
        {
          type: "doc",
          id: "scm/api/config/posture-management/introduction-posture",
        },
        {
          type: "category",
          label: "Posture Check APIs",
          collapsed: true,
          items: [
            "scm/api/config/posture-management/checks/posture-check-apis-introduction",
            ...require("./api/config/posture-management/checks/sidebar").slice(1),
          ],
        },
        {
          type: "category",
          label: "Compliance Center API",
          collapsed: true,
          items: [
            ...require("./api/config/posture-management/compliance-framework/sidebar").slice(1),
          ],
        },
        {
          type: "category",
          label: "Policy Optimizer API",
          collapsed: true,
          items: [
            ...require("./api/config/posture-management/policy-optimizer/sidebar").slice(1),
          ],
        },
        {
          type: "category",
          label: "Config Cleanup API",
          collapsed: true,
          items: [
            ...require("./api/config/posture-management/config-cleanup/sidebar"),
          ],
        },
      ],
    },
    {
      type: "category",
      label: "Advanced DNS Security Resolver Configuration",
      collapsed: true,
      items: [
        {
          type: "doc",
          label: "Introduction",
          id: "scm/api/config/adnsr/introduction-adnsr",
        },
        require("./api/config/adnsr/sidebar"),
      ],
    },
    {
      type: "category",
      label: "NGFW Operations",
      collapsed: true,
      items: [
            {
              type: "doc",
              id: "scm/api/config/ngfw-operations/introduction",
            },
            require("./api/config/ngfw-operations/sidebar"),
          ],
        },
    {
      type: "category",
      label: "Cloud NGFW Configuration",
      collapsed: true,
      items: [
        {
          type: "category",
          label: "Configuration Operations",
          items: [
            {
              type: "doc",
              id: "scm/api/config/cloudngfw/operations/operations-api-cloud-ngfw",
            },
            require("./api/config/cloudngfw/operations/sidebar"),
          ],
        },
        {
          type: "category",
          label: "Configuration Setup",
          items: [
            {
              type: "doc",
              id: "scm/api/config/cloudngfw/setup/setup-api-cloud-ngfw",
            },
            {
              type: "doc",
              id: "scm/api/config/cloudngfw/setup/snippet-sharing",
            },
            require("./api/config/cloudngfw/setup/sidebar"),
            {
              "type": "category",
              "label": "Device Onboarding",
              "collapsed": true,
              "items": [
                require("./api/config/cloudngfw/setup/device-onboarding/sidebar"),
              ]
            },
            {
              "type": "category",
              "label": "Software Update",
              "collapsed": true,
              "items": [
                require("./api/config/cloudngfw/setup/software-update/sidebar"),
              ]
            },
          ],
        },
        {
          type: "category",
          label: "Identity Services",
          items: [
            {
              type: "doc",
              id: "scm/api/config/cloudngfw/identity/identity-api-cloud-ngfw",
            },
            require("./api/config/cloudngfw/identity/sidebar"),
          ],
        },
        {
          type: "category",
          label: "Objects",
          items: [
            {
              type: "doc",
              id: "scm/api/config/cloudngfw/objects/objects-api-cloud-ngfw",
            },
            require("./api/config/cloudngfw/objects/sidebar"),
          ],
        },
        {
          type: "category",
          label: "Security Services",
          items: [
            {
              type: "doc",
              id: "scm/api/config/cloudngfw/security/security-api-cloud-ngfw",
            },
            require("./api/config/cloudngfw/security/sidebar"),
          ],
        },
      ],
    },
    {
      type: "category",
      label: "Secure Agentless Access (SAA) Configuration",
      collapsed: true,
      items: [
        {
          type: "doc",
          id: "scm/api/config/secure_agentless_access/introduction",
        },
        require("./api/config/secure_agentless_access/sidebar"),
      ],
    },
  ],
  scmauth: ["scm/api/auth/auth-api", require("./api/auth/sidebar")],
  scmiam: ["scm/api/iam/iam-api", require("./api/iam/sidebar")],
  scmsubscription: [
    "scm/api/subscription/subscription-api",
    require("./api/subscription/sidebar"),
  ],
  scmciedss: [
    "scm/api/config/ciedss/ciedss",
    "scm/api/config/ciedss/usecases",
    require("./api/config/ciedss/sidebar"),
  ],
  scmcdug: [
    "scm/api/config/ciedss/cdug/cdug-introduction",
    require("./api/config/ciedss/cdug/sidebar"),
  ],
  scmtenancy: ["scm/api/tenancy/tenancy-api", require("./api/tenancy/sidebar")],
};