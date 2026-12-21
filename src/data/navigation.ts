import { MENU_CATEGORIES } from "@/data/menus";
import { SERVICE_PACKAGES } from "@/data/services";
import type { FooterLinkItem, NavItem } from "@/types/hospitality";

const phoneHref = "tel:+18435550147";

export const SITE_META = {
    brand: "HALAL CATERING",
    tagline: "Editorial Private Dining & Event Catering",
    address: "248 King Street, Charleston, SC 29401",
    phoneDisplay: "(843) 555-0147",
    phoneHref,
    phone: phoneHref,
    email: "hello@halalcatering.com",
    hours: "Tue–Sun, 10:00 AM – 9:00 PM",
    announcement:
        "Now accepting reservations for private dinners and events. Book your experience today!",
    location: "Charleston, SC",
    description:
        "Halal Catering is a premier private dining and event catering service, offering exquisite culinary experiences for discerning clients.",
};

export const MENU_NAV_ITEMS: NavItem[] = MENU_CATEGORIES.map((category) => ({
    label: category.title,
    href: `/menus/${category.slug}`,
}));

const SERVICE_NAV_ITEMS: NavItem[] = SERVICE_PACKAGES.map((pkg) => ({
    label: pkg.title,
    href: pkg.href ?? `/services/${pkg.slug}`,
}));

export const NAV_ITEMS: NavItem[] = [
    { label: "Home", href: "/" },
    { label: "Menus", href: "/menus", items: MENU_NAV_ITEMS },
    { label: "Services", href: "/services", items: SERVICE_NAV_ITEMS },
    { label: "Events", href: "/events" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
];

export const FOOTER_COMPANY: FooterLinkItem[] = [
    { label: "Home", href: "/" },
    { label: "Events", href: "/events" },
    { label: "About", href: "/about" },
    { label: "Request a Proposal", href: "/#proposal" },
    { label: "Faq", href: "/faq" },
    { label: "Refund Policy", href: "/refund-policy" },
];

export const FOOTER_SERVICES: FooterLinkItem[] = [
    { label: "Menus", href: "/menus" },
    ...MENU_NAV_ITEMS.map(({ label, href }) => ({ label, href })),
    { label: "Services", href: "/services" },
    ...SERVICE_NAV_ITEMS.map(({ label, href }) => ({ label, href })),
];

export const FOOTER_LEGAL: FooterLinkItem[] = [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Halal & Dietary Standards", href: "/menus/dietary" },
];

export const FOOTER_LINKS: FooterLinkItem[] = [
    ...FOOTER_COMPANY,
    ...FOOTER_SERVICES,
];