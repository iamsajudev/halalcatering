export interface PolicySummaryCard {
  label: string;
  value: string;
  note: string;
}

export interface RefundPolicySectionItem {
  id: string;
  number: string;
  title: string;
  summary: string;
  points: readonly string[];
}

export const REFUND_POLICY_META = {
  eyebrow: "Policies & Terms",
  title: "Refund & Cancellation Policy",
  subtitle:
    "Clear timelines for deposits, headcount adjustments, rescheduling, and perishable catering orders.",
  effectiveDate: "January 1, 2026",
  contactHref: "/contact",
  contactLabel: "Contact Hospitality Desk",
} as const;

export const POLICY_SUMMARY_CARDS: readonly PolicySummaryCard[] = [
  {
    label: "Deposits",
    value: "Date-Lock",
    note: "Retainers hold prep slots, vendor allocations, and kitchen capacity.",
  },
  {
    label: "Perishables",
    value: "Non-Refundable",
    note: "Once Halal proteins, produce, or custom prep begin, ingredient costs are final.",
  },
  {
    label: "Rescheduling",
    value: "Subject to Window",
    note: "One-time date transfers are reviewed based on notice period and availability.",
  },
];

export const REFUND_POLICY_SECTIONS: readonly RefundPolicySectionItem[] = [
  {
    id: "deposits-and-retainers",
    number: "01",
    title: "Deposits & Booking Retainers",
    summary:
      "Booking retainers secure your event date, staffing hold, and initial menu planning.",
    points: [
      "Retainer terms, due dates, and refundable vs. non-refundable portions are specified on your written proposal or invoice.",
      "Administrative, tasting, or venue-hold fees incurred prior to cancellation are deducted from any eligible refund.",
      "Unpaid balances or overdue invoices may pause equipment dispatch or staffing assignment.",
    ],
  },
  {
    id: "cancellations-and-notice",
    number: "02",
    title: "Cancellation Windows",
    summary:
      "Refund eligibility depends on how far in advance written notice is received by our team.",
    points: [
      "Outside the final prep window: Eligible payments (minus non-recoverable retainers or third-party rentals) are refunded to the original payment method.",
      "Inside the final prep window: Because Halal proteins, specialty spices, and kitchen shifts are already committed, refunds are generally limited or unavailable.",
      "No-shows or same-day access failures at the venue are treated as completed service commitments.",
    ],
  },
  {
    id: "headcount-and-menu-changes",
    number: "03",
    title: "Headcount Reductions & Menu Adjustments",
    summary:
      "Guest counts can usually increase with notice, while reductions are governed by your lock date.",
    points: [
      "Increases in guest count or add-on stations are subject to kitchen capacity and updated pricing.",
      "Reductions made after the final headcount lock date do not generate partial refunds for committed portions.",
      "Dietary substitutions (such as nut-free or vegetarian plates) are accommodated without refunding base package tiers.",
    ],
  },
  {
    id: "rescheduling-and-force-majeure",
    number: "04",
    title: "Rescheduling & Force Majeure",
    summary:
      "When plans shift due to weather, emergencies, or disruptions, we prioritize transfer credits where possible.",
    points: [
      "Date changes requested in writing may be applied as a credit toward a new date within 6 to 12 months, subject to availability and seasonal rate differences.",
      "If severe weather, government restrictions, or utility outages prevent safe service, we will document any unspent balance and work on a credit or partial adjustment.",
    ],
  },
  {
    id: "quality-issues-and-claims",
    number: "05",
    title: "Service Issues, Missing Items & Claims",
    summary:
      "If a drop-off order arrives incomplete or an event falls short of agreed standards, report it promptly.",
    points: [
      "Submit claims within 24 hours of delivery or event wrap with order details, photos (if applicable), and a brief description.",
      "Verified shortages or preparation errors are resolved via partial refund, account credit, or replacement item on a future booking.",
      "Disputes should be routed through our official contact channel so records stay attached to your proposal.",
    ],
  },
];