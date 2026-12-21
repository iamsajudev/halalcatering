export type ServiceSlug = "private-dinners" | "weddings" | "chefs-table";

export interface ServicePackage {
    id: ServiceSlug;
    slug: ServiceSlug;
    href: `/services/${ServiceSlug}`;
    eyebrow: string;
    title: string;
    subtitle: string;
    guestRange: string;
    startingPrice: string;
    imageSrc: string;
    imageAlt: string;
    highlights: string[];
    included: string[];
    ctaLabel: string;
    ctaHref: string;
}

export interface ServiceProcessStep {
    step: string;
    title: string;
    description: string;
}

export interface ServiceFaq {
    question: string;
    answer: string;
}

export const SERVICE_PACKAGES: ServicePackage[] = [
    {
        id: "private-dinners",
        slug: "private-dinners",
        href: "/services/private-dinners",
        eyebrow: "Intimate Hospitality",
        title: "Private Dinners",
        subtitle:
            "Multi-course seasonal tables plated in residences, galleries, or courtyard estates with unhurried service.",
        guestRange: "10 – 40 guests",
        startingPrice: "From $145 / guest",
        imageSrc: "/images/services/private-dinner.webp",
        imageAlt: "Candlelit private dinner table set with stoneware and linen",
        highlights: [
            "Bespoke 4- or 5-course Halal tasting progression",
            "Sommelier-curated zero-proof botanical pairings",
            "Full kitchen setup, tableware, and teardown",
        ],
        included: [
            "Private Chef & Sous Team",
            "Captain & Service Staff",
            "Artisanal Linen & Flatware",
        ],
        ctaLabel: "Request Private Proposal",
        ctaHref: "/#proposal",
    },
    {
        id: "weddings",
        slug: "weddings",
        href: "/services/weddings",
        eyebrow: "Full-Scale Production",
        title: "Weddings & Bars",
        subtitle:
            "Architectural reception feasts, live carving stations, and sculptural mobile mocktail & espresso bars.",
        guestRange: "80 – 450 guests",
        startingPrice: "From $185 / guest",
        imageSrc: "/images/services/Weddings & Bars.jpg",
        imageAlt: "Grand wedding reception dining hall with floral runners",
        highlights: [
            "Welcome reception canapés & live hearth stations",
            "Custom mobile bar with house syrups & glassware",
            "Dedicated event director & timeline coordination",
        ],
        included: [
            "Tasting Session for Two",
            "Banquet & Bar Crew",
            "Chafing, Warming & Logistics",
        ],
        ctaLabel: "Plan Wedding Catering",
        ctaHref: "/#proposal",
    },
    {
        id: "chefs-table",
        slug: "chefs-table",
        href: "/services/chefs-table",
        eyebrow: "Interactive Culinary",
        title: "Chef's Tables",
        subtitle:
            "Front-row counter service where courses are finished over open flame, charcoal, and wood smoke before your guests.",
        guestRange: "8 – 24 guests",
        startingPrice: "From $210 / guest",
        imageSrc: "/images/services/Chef's Tables.jpg",
        imageAlt: "Chef finishing a plated course at an intimate counter",
        highlights: [
            "Live storytelling and ingredient provenance notes",
            "Dry-aged cuts, coastal crudos, and heritage grains",
            "Printed menu keepsakes for every seat",
        ],
        included: [
            "Executive Chef Residency",
            "Custom Counter Staging",
            "Pairings & Digestif Service",
        ],
        ctaLabel: "Reserve Chef's Table",
        ctaHref: "/#proposal",
    },
];

export const SERVICE_PROCESS: ServiceProcessStep[] = [
    {
        step: "01",
        title: "Consultation & Brief",
        description:
            "Share your date, guest count, venue constraints, and dietary notes so we can map the right service format.",
    },
    {
        step: "02",
        title: "Menu & Tasting",
        description:
            "Refine courses, Halal sourcing standards, and beverage pairings during a private studio tasting.",
    },
    {
        step: "03",
        title: "Site Walk & Run-of-Show",
        description:
            "Our operations lead coordinates power, prep flow, rentals, and service cues directly with your venue.",
    },
    {
        step: "04",
        title: "Effortless Service",
        description:
            "From first pour to final strike, our team runs a quiet, exact room so you stay present with your guests.",
    },
];

export const SERVICE_FAQS: ServiceFaq[] = [
    {
        question: "Are all menus strictly Halal-certified?",
        answer:
            "Yes. Every protein is sourced through verified Halal suppliers, with dedicated prep separation and clear allergen labeling.",
    },
    {
        question: "Can you accommodate venues without a full commercial kitchen?",
        answer:
            "Yes. We bring self-contained induction, convection, holding cabinets, and mobile bar stations tailored to lofts, gardens, and estates.",
    },
    {
        question: "How far in advance should we book?",
        answer:
            "Private dinners and Chef's Tables can often be arranged 3–4 weeks out; peak wedding and gala dates are best reserved 4–9 months ahead.",
    },
];

export function getServicePackageBySlug(
    slug?: string | null
): ServicePackage | undefined {
    if (typeof slug !== "string") return undefined;
    const normalized = slug.trim().toLowerCase();
    if (!normalized) return undefined;
    return SERVICE_PACKAGES.find(
        (pkg) => pkg.slug === normalized || pkg.id === normalized
    );
}

export function getServicePackageSlugs(): ServiceSlug[] {
    return SERVICE_PACKAGES.map((pkg) => pkg.slug);
}