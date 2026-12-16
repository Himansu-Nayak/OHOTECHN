export type FeatureClassification = 'VERIFIED' | 'AVAILABLE' | 'ROADMAP' | 'UNAVAILABLE';

export interface TrackoraCapability {
  id: string;
  domain: string;
  title: string;
  summary: string;
  status: FeatureClassification;
  safeguard: string;
  details: string[];
}

export interface TrackoraClaimEntry {
  claim: string;
  status: 'BLOCKED_PENDING_EVIDENCE' | 'APPROVED_SAFE';
  approvedCopy: string;
  requiredEvidence: string;
}

export const trackoraConfig = {
  id: 'TRACKORA',
  slug: 'trackora',
  name: 'TRACKORA',
  tagline: 'Track Smarter. Protect Better.',
  category: 'Enterprise Software',
  subCategory: 'Workplace Activity Intelligence & Management Platform',
  ownershipLabel: 'A product by OHO TECH',
  shortDescription:
    'An enterprise workplace activity intelligence platform designed to help organizations understand authorized work-device activity, improve productivity visibility and strengthen operational accountability.',
  heroDescription:
    'Gain better visibility into company-managed device activity, strengthen workplace accountability and make informed operational decisions through intelligent activity reporting.',
  commercialStatus: 'Quote-Based (Owner Configured)',
  defaultPackageCapacity: 1000,
  defaultPackageName: 'TRACKORA — 1,000-User Enterprise Package',

  primaryPillars: [
    {
      id: 'activity-intelligence',
      title: 'Activity Intelligence',
      desc: 'Structured work-session timelines, active vs. idle duration, and authorized productivity summaries across managed endpoints.',
      status: 'AVAILABLE' as FeatureClassification,
    },
    {
      id: 'app-web-insights',
      title: 'Application & Website Insights',
      desc: 'Authorized work-hours application usage and domain-level categorization without capturing private credentials or personal messages.',
      status: 'AVAILABLE' as FeatureClassification,
    },
    {
      id: 'device-accountability',
      title: 'Managed-Device Governance',
      desc: 'Visible, policy-scoped endpoint inventory, file transfer event metadata, and removable media policy alerts on company-owned devices.',
      status: 'AVAILABLE' as FeatureClassification,
    },
    {
      id: 'reporting-alerts',
      title: 'Reporting & Policy Alerts',
      desc: 'Exportable operational reports (CSV, JSON, HTML, PDF) and role-based administrative notifications with full audit trails.',
      status: 'AVAILABLE' as FeatureClassification,
    },
  ],

  capabilitiesMatrix: [
    {
      id: 'cap-timeline',
      domain: 'Activity Intelligence',
      title: 'Work-Session & Active/Idle Timelines',
      summary: 'Tracks authorized work-session start/end, active input cadence, and idle intervals on managed devices.',
      status: 'AVAILABLE',
      safeguard: 'Visible agent indicator; excludes personal non-work devices.',
      details: [
        'Session duration & shift adherence summaries',
        'Active vs. idle interval breakdown',
        'Role-scoped department trend aggregation',
      ],
    },
    {
      id: 'cap-screenshots',
      domain: 'Activity Intelligence',
      title: 'Policy-Scoped Authorized Snapshots',
      summary: 'Optional, disclosed interval captures strictly governed by organization policy and RBAC permissions.',
      status: 'AVAILABLE',
      safeguard: 'Disclosed in employee notice; never hidden or covert; restricted to authorized Tenant Admins.',
      details: [
        'Configurable capture intervals & blur/exclusion rules',
        'Logged access audit trail for every administrative view',
        'Auto-retention purge schedule',
      ],
    },
    {
      id: 'cap-web-apps',
      domain: 'Internet & Application Insights',
      title: 'Application & Domain Category Reporting',
      summary: 'Summarizes active window titles, application durations, and domain-level work resource usage.',
      status: 'AVAILABLE',
      safeguard: 'Never captures passwords, OTPs, banking credentials, or private message bodies.',
      details: [
        'Top productive vs. uncategorized application breakdown',
        'Domain-level time allocation reports',
        'Policy threshold alerts for unauthorized software usage',
      ],
    },
    {
      id: 'cap-device-files',
      domain: 'Device & File Activity',
      title: 'Managed-Device Inventory & File Event Metadata',
      summary: 'Monitors company-managed endpoints for installed software inventory, USB mount events, and file transfer metadata.',
      status: 'AVAILABLE',
      safeguard: 'Metadata only on company-managed devices; zero blanket scanning of personal drives or private accounts.',
      details: [
        'Endpoint OS version & agent health status',
        'Removable media insertion/transfer alerts',
        'Approved software compliance checks',
      ],
    },
    {
      id: 'cap-input-cadence',
      domain: 'Keyboard & Input Analytics',
      title: 'Non-Content Input Cadence Metrics',
      summary: 'Measures typing activity frequency and active engagement intervals for productivity analytics.',
      status: 'AVAILABLE',
      safeguard: 'Strictly non-content telemetry — zero covert keylogging, zero password/OTP capture.',
      details: [
        'Input cadence per work interval',
        'Zero raw keystroke storage',
      ],
    },
    {
      id: 'cap-exports',
      domain: 'Reporting & Export',
      title: 'Structured Operational Exports',
      summary: 'Export verified operational summaries in CSV, JSON, HTML, and printable PDF formats.',
      status: 'VERIFIED',
      safeguard: 'Export actions are logged in the immutable security audit trail.',
      details: [
        'CSV & JSON structured telemetry exports',
        'Formatted HTML & PDF executive summaries',
        'XLSX compatibility via CSV import',
      ],
    },
    {
      id: 'cap-alerts',
      domain: 'Alerts & Notifications',
      title: 'Email, In-App & Configured Webhook Alerts',
      summary: 'Role-based policy alert routing via Resend Email and OHO TECH In-App Notifications, with optional WhatsApp Business API when configured.',
      status: 'AVAILABLE',
      safeguard: 'Requires verified tenant SMTP/Resend or WhatsApp Business commercial configuration; delivery status logged.',
      details: [
        'Configurable alert severity & role recipients',
        'Delivery status & retry audit history',
        'Email & In-app notification channels operational',
      ],
    },
    {
      id: 'cap-audio-stealth',
      domain: 'Prohibited / Excluded Capabilities',
      title: 'Covert Surveillance, Keylogging & Ambient Audio',
      summary: 'Intentionally excluded from Trackora architecture to protect employee privacy and legal compliance.',
      status: 'UNAVAILABLE',
      safeguard: 'Never implemented: no stealth install, no covert mic/webcam recording, no password/OTP capture.',
      details: [
        'No hidden agent installation or AV evasion',
        'No covert keystroke logging or credential capture',
        'No ambient microphone or secret voice recording',
      ],
    },
  ] as TrackoraCapability[],

  supportedPlatforms: [
    { name: 'Windows 10 / 11 (x64 / ARM64)', status: 'Supported (Managed Endpoint)' },
    { name: 'macOS 13+ (Apple Silicon & Intel)', status: 'Available via Enterprise Onboarding' },
    { name: 'Ubuntu / Debian Linux Workstations', status: 'Available via Enterprise Onboarding' },
    { name: 'Admin & Executive Web Console', status: 'Verified (Next.js / Modern Browsers)' },
  ],

  deploymentModels: [
    {
      name: 'Dedicated Private Cloud (VPC)',
      desc: 'Single-tenant isolated deployment on client-approved cloud infrastructure with dedicated PostgreSQL persistence.',
    },
    {
      name: 'On-Premise Enterprise Server',
      desc: 'Self-hosted Docker / Kubernetes deployment inside your organization firewall with zero external telemetry egress.',
    },
    {
      name: 'Managed OHO Cloud Tenant',
      desc: 'Logical schema-isolated tenant hosted and maintained by OHO TECH with SLA-backed availability.',
    },
  ],

  claimsRegister: [
    {
      claim: "India's No. 1 / India's Only",
      status: 'BLOCKED_PENDING_EVIDENCE',
      approvedCopy: 'Enterprise Workplace Activity Intelligence & Management Platform by OHO TECH.',
      requiredEvidence: 'Independent third-party market share study and legal sign-off.',
    },
    {
      claim: 'Productivity increased tenfold (10x)',
      status: 'BLOCKED_PENDING_EVIDENCE',
      approvedCopy: 'Helps organizations improve visibility into authorized workplace device activity and strengthen operational accountability.',
      requiredEvidence: 'Audited multi-customer before/after benchmark study.',
    },
    {
      claim: 'Free instant WhatsApp alerts',
      status: 'BLOCKED_PENDING_EVIDENCE',
      approvedCopy: 'Role-based Email & In-App alerts included; WhatsApp Business notifications available when commercially configured.',
      requiredEvidence: 'Verified Meta WhatsApp Business API billing & commercial terms.',
    },
    {
      claim: 'Lifetime validity / 100% confidential',
      status: 'BLOCKED_PENDING_EVIDENCE',
      approvedCopy: 'Contractually defined licensing terms with encrypted transmission, RBAC, and audit logging.',
      requiredEvidence: 'Executed commercial SLA & independent security certification.',
    },
  ] as TrackoraClaimEntry[],

  faqs: [
    {
      q: 'Is Trackora a hidden or stealth monitoring tool?',
      a: 'No. Trackora is designed strictly for visible, disclosed, policy-governed deployment on company-managed devices. We never support covert installation, hidden keylogging, or secret audio/webcam recording.',
    },
    {
      q: 'How is Trackora priced for 1,000+ users?',
      a: 'Enterprise deployments are quote-based and tailored to user count, deployment topology (On-Premise, Private VPC, or Managed Cloud), retention duration, and SLA tier. Use the 1,000-User Enterprise Quotation workflow to request an official commercial proposal.',
    },
    {
      q: 'How does Trackora support India DPDP compliance?',
      a: 'Trackora enforces purpose limitation, data minimization, configurable retention schedules, role-based access control, immutable admin access audit logs, and data deletion workflows aligned with India’s Digital Personal Data Protection framework.',
    },
    {
      q: 'What data is explicitly excluded from collection?',
      a: 'Trackora does not capture raw passwords, OTPs, banking credentials, personal device files, or ambient microphone/webcam streams.',
    },
  ],
} as const;
