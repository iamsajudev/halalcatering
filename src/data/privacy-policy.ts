export interface PrivacyHighlightCard {
  label: string;
  value: string;
  note: string;
}

export interface PrivacyPolicySectionItem {
  id: string;
  number: string;
  title: string;
  summary: string;
  points: readonly string[];
}

export const PRIVACY_POLICY_META = {
  eyebrow: "Policies & Terms",
  title: "Privacy Policy",
  subtitle:
    "How inquiry details, event preferences, dietary notes, and website analytics are collected, used, and protected.",
  effectiveDate: "January 1, 2026",
  contactHref: "/contact",
  contactLabel: "Privacy & Data Requests",
} as const;

export const PRIVACY_HIGHLIGHTS: readonly PrivacyHighlightCard[] = [
  {
    label: "Data Sales",
    value: "Never Sold",
    note: "We do not sell personal contact lists or inquiry records to data brokers.",
  },
  {
    label: "Purpose",
    value: "Event Scoping",
    note: "Information is used to prepare proposals, invoices, menus, and delivery logistics.",
  },
  {
    label: "Your Controls",
    value: "Access & Deletion",
    note: "Request updates, export, or removal of non-essential inquiry records anytime.",
  },
];

export const PRIVACY_POLICY_SECTIONS: readonly PrivacyPolicySectionItem[] = [
  {
    id: "information-we-collect",
    number: "01",
    title: "Information We Collect",
    summary:
      "We collect details you share directly when requesting a proposal, booking a date, or communicating with our team.",
    points: [
      "Contact and event details: name, email, phone number, event date, venue address, estimated guest count, and service format.",
      "Hospitality preferences: menu selections, dietary or allergen notes (such as Halal, nut-free, or vegetarian requirements), and billing contacts.",
      "Technical and usage data: browser type, referrer, approximate region, and basic performance metrics used to keep pages fast and reliable.",
    ],
  },
  {
    id: "how-we-use-information",
    number: "02",
    title: "How We Use Your Information",
    summary:
      "Submitted records support hospitality delivery, coordination, and legal/accounting obligations.",
    points: [
      "Respond to inquiries, build custom catering proposals, confirm deposits, and coordinate drop-off or on-site service.",
      "Share strictly necessary logistics (such as delivery windows or load-in access) with assigned kitchen leads, couriers, or venue coordinators.",
      "Maintain accounting records, prevent fraud or abuse, and improve our menus and site navigation.",
    ],
  },
  {
    id: "cookies-and-analytics",
    number: "03",
    title: "Cookies, Local Storage & Analytics",
    summary:
      "Essential state keeps navigation and UI preferences working; optional analytics help measure page performance.",
    points: [
      "Functional storage may remember theme preferences (such as dark/light mode) or active filter states.",
      "If analytics or embedded media are enabled, third-party providers may process IP-derived or cookie identifiers under their own policies.",
      "You can clear cookies or block non-essential trackers in your browser settings at any time.",
    ],
  },
  {
    id: "sharing-and-retention",
    number: "04",
    title: "Sharing, Processors & Retention",
    summary:
      "We limit third-party disclosure to operational necessity and retain records only as long as required.",
    points: [
      "Service providers—such as hosting, email/CRM tools, payment processors, and delivery partners—are restricted to acting on our instructions.",
      "We may disclose information if required by law, court order, or to protect safety and property.",
      "Inquiry and invoice records are retained for active planning, tax/audit compliance, and dispute resolution, then archived or deleted.",
    ],
  },
  {
    id: "security-and-your-rights",
    number: "05",
    title: "Security & Your Privacy Rights",
    summary:
      "We apply reasonable safeguards in transit and at rest, though no transmission method is guaranteed 100% immune.",
    points: [
      "Depending on your jurisdiction, you may request access to, correction of, or deletion of personal data associated with your inquiries.",
      "You can opt out of non-essential marketing messages at any time while still receiving transactional booking notices.",
      "Submit requests through our Contact page with enough detail (such as the email and approximate event date) to verify your identity.",
    ],
  },
];