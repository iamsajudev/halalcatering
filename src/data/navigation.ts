import type { FooterLinkItem, NavItem } from "@/types/hospitality";

export const SITE_META = {
    brand: "Halal",
    announcement: "Now booking spring dinners, weddings & mobile bars",
    location: "Charleston & the Lowcountry",
    address: "214 King Street, Charleston, SC 29401",
    phone: "(843) 555-0147",
    email: "hello@Halal.com",
    hours: "Tue - Sun, 10:00 AM - 8:00 PM",
    description:
        "Private chefs, event catering and a mobile cocktail bar for dinners, weddings and celebrations across Charleston and the Lowcountry.",
    tagline: "Crafted in Charleston, SC",
};

export const NAV_ITEMS: NavItem[] = [
    {
        label: "Home",
        href: "/",
        items: [
            { label: "Main Landing", href: "/" },
            { label: "Private Dining", href: "/services#private-dinners" },
        ],
    },
    { label: "About", href: "/about" },
    {
        label: "Services",
        href: "/services",
        items: [
            { label: "Private Dinners", href: "/services#private-dinners" },
            { label: "Event Catering", href: "/services#event-catering" },
            { label: "Weddings", href: "/services#weddings" },
            { label: "Mobile Cocktail Bar", href: "/services#mobile-bar" },
        ],
    },
    {
        label: "Pages",
        href: "/menus",
        items: [
            { label: "Sample Menus", href: "/menus" },
            { label: "Gallery", href: "/gallery" },
            { label: "FAQ", href: "/about#faq" },
        ],
    },
    {
        label: "Journal",
        href: "/gallery",
        items: [
            { label: "Seasonal Stories", href: "/gallery" },
            { label: "Tasting Notes", href: "/menus" },
        ],
    },
    { label: "Contact", href: "/contact" },
];

export const FOOTER_SERVICES: FooterLinkItem[] = [
    { label: "Private Dinners", href: "/services#private-dinners" },
    { label: "Event Catering", href: "/services#event-catering" },
    { label: "Weddings", href: "/services#weddings" },
    { label: "Mobile Cocktail Bar", href: "/services#mobile-bar" },
    { label: "Sample Menus", href: "/menus" },
];

export const FOOTER_COMPANY: FooterLinkItem[] = [
    { label: "About Us", href: "/about" },
    { label: "Our Team", href: "/about#team" },
    { label: "Portfolio", href: "/gallery" },
    { label: "Journal", href: "/gallery" },
    { label: "FAQ", href: "/about#faq" },
];

export const FOOTER_LEGAL: FooterLinkItem[] = [
    { label: "Booking Terms", href: "/contact#terms" },
    { label: "Gift a Dinner", href: "/contact#gift" },
    { label: "Contact", href: "/contact" },
];