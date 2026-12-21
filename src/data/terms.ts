export interface TermsHighlightCard {
    label: string;
    value: string;
    note: string;
}

export interface TermsSectionItem {
    id: string;
    number: string;
    title: string;
    summary: string;
    points: readonly string[];
}

export const TERMS_META = {
    eyebrow: "Policies & Terms",
    title: "Terms of Service",
    subtitle:
        "Website usage terms, proposal and booking conditions, venue responsibilities, liability limits, and governing rules.",
    effectiveDate: "January 1, 2026",
    contactHref: "/contact",
    contactLabel: "Questions About Terms",
} as const;

export const TERMS_HIGHLIGHTS: readonly TermsHighlightCard[] = [
    {
        label: "Proposals",
        value: "Written Scope",
        note: "Menus, pricing, staffing, and timelines are finalized on your approved quote or invoice.",
    },
    {
        label: "Venue Readiness",
        value: "Client Provided",
        note: "Safe access, power, water, and load-in windows are required for on-site execution.",
    },
    {
        label: "Safety & IP",
        value: "Halal & Original",
        note: "Site copy, photography, and Halal prep standards remain protected and governed by law.",
    },
];

export const TERMS_SECTIONS: readonly TermsSectionItem[] = [
    {
        id: "acceptance-and-scope",
        number: "01",
        title: "Acceptance & Scope of Services",
        summary:
            "By accessing this site or submitting an inquiry, you agree to these terms alongside any signed catering agreement.",
        points: [
            "Published menu categories, starting rates, and guest ranges are informational until confirmed in a written proposal.",
            "If a signed event contract conflicts with these general terms on pricing or cancellation, the signed agreement controls.",
            "We reserve the right to decline or reschedule requests that cannot be safely staffed or fulfilled.",
        ],
    },
    {
        id: "proposals-pricing-and-payment",
        number: "02",
        title: "Proposals, Pricing & Payment",
        summary:
            "Event totals reflect headcount, service format, rentals, taxes, and applicable service fees.",
        points: [
            "Quotes may expire or adjust if event dates, guest counts, or seasonal ingredient availability change before booking.",
            "Retainers, interim milestones, and final balances must clear by the stated due dates to lock kitchen and staffing allocation.",
            "Refunds, credits, and headcount lock rules are detailed in our Refund & Cancellation Policy.",
        ],
    },
    {
        id: "venue-access-and-food-safety",
        number: "03",
        title: "Venue Access, Equipment & Food Safety",
        summary:
            "Smooth service depends on accurate site conditions and adherence to holding-time guidelines.",
        points: [
            "Clients must disclose stairs, parking limits, elevator rules, kitchen access, and local permit requirements ahead of service.",
            "Once food is delivered, set out, or released to the host, safe holding and consumption timelines become the host's responsibility.",
            "Clients are responsible for damage or missing rental ware caused by guests or unauthorized third parties.",
        ],
    },
    {
        id: "allergens-and-dietary-notes",
        number: "04",
        title: "Dietary Notes & Allergen Disclaimers",
        summary:
            "While we maintain strict Halal workflows and labeled stations, shared kitchens cannot guarantee zero cross-contact.",
        points: [
            "Allergen and dietary requests must be submitted in writing prior to the final menu lock date.",
            "Guests with severe or life-threatening allergies should verify ingredient disclosures directly with our coordinator before dining.",
        ],
    },
    {
        id: "intellectual-property-and-liability",
        number: "05",
        title: "Intellectual Property, Liability & Updates",
        summary:
            "Site assets remain our property, and liability is capped to the extent permitted by applicable law.",
        points: [
            "Menus, photography, branding, and code on this site may not be copied or republished commercially without written permission.",
            "To the fullest extent permitted by law, neither party is liable for indirect, incidental, or consequential damages arising from site use or force majeure events.",
            "We may revise these terms periodically; the effective date above reflects the current version.",
        ],
    },
];