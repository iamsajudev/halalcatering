"use client";

import { Bell, Mail, MapPin, Phone } from "lucide-react";
import { SITE_META } from "@/data/navigation";
import { useSiteData } from "@/components/layout/SiteDataProvider";

export default function TopBar() {
    const siteData = useSiteData();
    const announcement = siteData?.site.announcement || SITE_META.announcement;
    const location = siteData?.site.location || SITE_META.location;
    const phoneDisplay = siteData?.site.phone_display || SITE_META.phoneDisplay;
    const phoneHref = siteData?.site.phone_href || SITE_META.phoneHref;
    const email = siteData?.site.email || SITE_META.email;

    return (
        <div className="border-b border-white/10 bg-[#121614] text-xs text-[#d6dbd7]">
            <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6 lg:px-8">
                <p className="flex items-center gap-2">
                    <Bell className="h-3.5 w-3.5 text-[#86a693]" />
                    <span>{announcement}</span>
                </p>
                <div className="hidden items-center gap-5 md:flex">
                    <span className="flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-[#86a693]" />
                        {location}
                    </span>
                    <a
                        href={phoneHref}
                        className="flex items-center gap-1.5 transition hover:text-white"
                    >
                        <Phone className="h-3.5 w-3.5 text-[#86a693]" />
                        {phoneDisplay}
                    </a>
                    <a
                        href={`mailto:${email}`}
                        className="flex items-center gap-1.5 transition hover:text-white"
                    >
                        <Mail className="h-3.5 w-3.5 text-[#86a693]" />
                        {email}
                    </a>
                </div>
            </div>
        </div>
    );
}