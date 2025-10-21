export const complianceFrameworks = {
  SOC2: {
    name: "SOC 2",
    description: "Service Organization Control 2 - Trust Services Criteria",
    categories: [
      {
        name: "Security",
        requirements: [
          {
            id: "SEC-01",
            title: "Access Control",
            description: "Logical and physical access controls are implemented to protect system resources from unauthorized access",
            priority: "high",
          },
          {
            id: "SEC-02",
            title: "System Operations",
            description: "System operations are monitored and managed to maintain system availability and security",
            priority: "high",
          },
          {
            id: "SEC-03",
            title: "Change Management",
            description: "Changes to system components are authorized, tested, and documented",
            priority: "medium",
          },
          {
            id: "SEC-04",
            title: "Risk Mitigation",
            description: "Risks are identified and managed through a formal risk assessment process",
            priority: "high",
          },
        ],
      },
      {
        name: "Availability",
        requirements: [
          {
            id: "AVL-01",
            title: "System Availability",
            description: "The system is available for operation and use as committed or agreed",
            priority: "high",
          },
          {
            id: "AVL-02",
            title: "Backup and Recovery",
            description: "Backup and recovery procedures are in place and tested regularly",
            priority: "high",
          },
        ],
      },
      {
        name: "Confidentiality",
        requirements: [
          {
            id: "CONF-01",
            title: "Data Classification",
            description: "Confidential information is identified and classified appropriately",
            priority: "medium",
          },
          {
            id: "CONF-02",
            title: "Data Encryption",
            description: "Confidential data is encrypted in transit and at rest",
            priority: "high",
          },
        ],
      },
    ],
  },
  HIPAA: {
    name: "HIPAA",
    description: "Health Insurance Portability and Accountability Act",
    categories: [
      {
        name: "Administrative Safeguards",
        requirements: [
          {
            id: "ADMIN-01",
            title: "Security Management Process",
            description: "Implement policies and procedures to prevent, detect, contain, and correct security violations",
            priority: "critical",
          },
          {
            id: "ADMIN-02",
            title: "Workforce Security",
            description: "Ensure that all workforce members have appropriate access to ePHI",
            priority: "high",
          },
          {
            id: "ADMIN-03",
            title: "Security Awareness Training",
            description: "Provide security awareness training to all workforce members",
            priority: "high",
          },
          {
            id: "ADMIN-04",
            title: "Business Associate Agreements",
            description: "Obtain satisfactory assurances that business associates will safeguard ePHI",
            priority: "critical",
          },
        ],
      },
      {
        name: "Physical Safeguards",
        requirements: [
          {
            id: "PHYS-01",
            title: "Facility Access Controls",
            description: "Limit physical access to facilities containing ePHI",
            priority: "high",
          },
          {
            id: "PHYS-02",
            title: "Workstation Security",
            description: "Implement physical safeguards for workstations that access ePHI",
            priority: "medium",
          },
        ],
      },
      {
        name: "Technical Safeguards",
        requirements: [
          {
            id: "TECH-01",
            title: "Access Control",
            description: "Implement technical policies and procedures for ePHI access",
            priority: "critical",
          },
          {
            id: "TECH-02",
            title: "Audit Controls",
            description: "Implement hardware, software, and/or procedural mechanisms to record and examine access to ePHI",
            priority: "high",
          },
          {
            id: "TECH-03",
            title: "Transmission Security",
            description: "Implement technical security measures to guard against unauthorized ePHI access during transmission",
            priority: "critical",
          },
        ],
      },
    ],
  },
  GDPR: {
    name: "GDPR",
    description: "General Data Protection Regulation",
    categories: [
      {
        name: "Lawfulness and Transparency",
        requirements: [
          {
            id: "GDPR-01",
            title: "Lawful Basis for Processing",
            description: "Identify and document lawful basis for all personal data processing activities",
            priority: "critical",
          },
          {
            id: "GDPR-02",
            title: "Privacy Notices",
            description: "Provide clear and comprehensive privacy notices to data subjects",
            priority: "high",
          },
          {
            id: "GDPR-03",
            title: "Consent Management",
            description: "Obtain and manage valid consent where required",
            priority: "high",
          },
        ],
      },
      {
        name: "Data Subject Rights",
        requirements: [
          {
            id: "GDPR-04",
            title: "Right to Access",
            description: "Implement procedures to respond to data subject access requests",
            priority: "critical",
          },
          {
            id: "GDPR-05",
            title: "Right to Erasure",
            description: "Implement procedures for data deletion upon request",
            priority: "high",
          },
          {
            id: "GDPR-06",
            title: "Data Portability",
            description: "Enable data subjects to receive their personal data in a structured format",
            priority: "medium",
          },
        ],
      },
      {
        name: "Security and Breach Notification",
        requirements: [
          {
            id: "GDPR-07",
            title: "Security Measures",
            description: "Implement appropriate technical and organizational security measures",
            priority: "critical",
          },
          {
            id: "GDPR-08",
            title: "Breach Notification",
            description: "Establish procedures to detect and report data breaches within 72 hours",
            priority: "critical",
          },
        ],
      },
    ],
  },
  ISO27001: {
    name: "ISO 27001",
    description: "Information Security Management System",
    categories: [
      {
        name: "Organization of Information Security",
        requirements: [
          {
            id: "ISO-01",
            title: "Information Security Roles and Responsibilities",
            description: "Define and allocate information security responsibilities",
            priority: "high",
          },
          {
            id: "ISO-02",
            title: "Segregation of Duties",
            description: "Segregate duties to reduce the risk of unauthorized or unintentional modification",
            priority: "medium",
          },
        ],
      },
      {
        name: "Asset Management",
        requirements: [
          {
            id: "ISO-03",
            title: "Asset Inventory",
            description: "Identify and maintain an inventory of information assets",
            priority: "high",
          },
          {
            id: "ISO-04",
            title: "Information Classification",
            description: "Classify information according to its sensitivity and criticality",
            priority: "high",
          },
        ],
      },
      {
        name: "Access Control",
        requirements: [
          {
            id: "ISO-05",
            title: "Access Control Policy",
            description: "Establish and document access control policy based on business requirements",
            priority: "critical",
          },
          {
            id: "ISO-06",
            title: "User Access Management",
            description: "Implement formal user registration and de-registration procedures",
            priority: "high",
          },
        ],
      },
      {
        name: "Cryptography",
        requirements: [
          {
            id: "ISO-07",
            title: "Cryptographic Controls",
            description: "Implement cryptographic controls to protect confidentiality and integrity",
            priority: "high",
          },
        ],
      },
    ],
  },
};
