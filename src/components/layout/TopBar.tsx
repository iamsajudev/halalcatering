import { Bell, Mail, MapPin, Phone } from "lucide-react";
import { SITE_META } from "@/data/navigation";

export default function TopBar() {
    return (
        <div className="border-b border-white/10 bg-[#121614] text-xs text-[#d6dbd7]">
            <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6 lg:px-8">
                <p className="flex items-center gap-2">
                    <Bell className="h-3.5 w-3.5 text-[#86a693]" />
                    <span>{SITE_META.announcement}</span>
                </p>
                <div className="hidden items-center gap-5 md:flex">
                    <span className="flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-[#86a693]" />
                        {SITE_META.location}
                    </span>
                    <a
                        href="tel:8435550147"
                        className="flex items-center gap-1.5 transition hover:text-white"
                    >
                        <Phone className="h-3.5 w-3.5 text-[#86a693]" />
                        {SITE_META.phone}
                    </a>
                    <a
                        href={`mailto:${SITE_META.email}`}
                        className="flex items-center gap-1.5 transition hover:text-white"
                    >
                        <Mail className="h-3.5 w-3.5 text-[#86a693]" />
                        {SITE_META.email}
                    </a>
                </div>
            </div>
        </div>
    );
}