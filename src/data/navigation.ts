import type { FooterLinkItem, NavItem } from "@/types/hospitality";

export const SITE_META = {
    brand: "HALAL CATERING",
    tagline: "Editorial Private Dining & Event Catering",
    address: "248 King Street, Charleston, SC 29401",
    phoneDisplay: "(843) 555-0147",
    phone: "tel:+18435550147",
    email: "hello@halalcatering.com",
    hours: "Tue–Sun, 10:00 AM – 9:00 PM",
    announcement: "Now accepting reservations for private dinners and events. Book your experience today!",
    location: "Charleston, SC",
    description:
        "Halal Catering is a premier private dining and event catering service, offering exquisite culinary experiences for discerning clients. ",
};
export const NAV_ITEMS: NavItem[] = [
    {
        label: "Home",
        href: "/",
    },
    {
        label: "Menus",
        href: "/menus",
        items: [
            { label: "Tasting Menus", href: "/menus#tasting" },
            { label: "Sharing Tables", href: "/menus#sharing" },
            { label: "Dietary & Halal", href: "/menus#dietary" },
        ],
    },
    {
        label: "Services",
        href: "/services",
        items: [
            { label: "Private Dinners", href: "/services#private-dinners" },
            { label: "Weddings & Bars", href: "/services#weddings" },
            { label: "Chef's Tables", href: "/services#chefs-table" },
        ],
    },
    {
        label: "Events",
        href: "/events",
    },
    {
        label: "About",
        href: "/about",
    },
];

export const FOOTER_COMPANY: FooterLinkItem[] = [
    { label: "Home", href: "/" },
    { label: "Events", href: "/events" },
    { label: "About", href: "/about" },
    { label: "Request a Proposal", href: "/#proposal" },
];

export const FOOTER_SERVICES: FooterLinkItem[] = [
    { label: "Menus", href: "/menus" },
    { label: "Private Dinners", href: "/services#private-dinners" },
    { label: "Weddings & Bars", href: "/services#weddings" },
    { label: "Chef's Tables", href: "/services#chefs-table" },
];

export const FOOTER_LEGAL: FooterLinkItem[] = [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Halal & Dietary Standards", href: "/menus#dietary" },
];

export const FOOTER_LINKS: FooterLinkItem[] = [
    ...FOOTER_COMPANY,
    ...FOOTER_SERVICES,
];