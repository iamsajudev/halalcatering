"use client";

import { useState } from "react";
import { ArrowUpRight, Compass, Layers, MapPin, Navigation } from "lucide-react";
import { SITE_META } from "@/data/navigation";
import { cn } from "@/lib/cn";

interface LocationMapProps {
    address?: string;
    className?: string;
}

const PRESET_COORDS = {
    // 248 King Street, Charleston, SC 29401
    lat: 32.7816,
    lng: -79.9347,
};

export function LocationMap({
    address = SITE_META.address,
    className,
}: LocationMapProps) {
    const [mapMode, setMapMode] = useState<"roadmap" | "satellite">("roadmap");

    const encodedQuery = encodeURIComponent(address);
    const embedSrc = `https://maps.google.com/maps?q=${encodedQuery}&t=${mapMode === "satellite" ? "k" : "m"
        }&z=15&ie=UTF8&iwloc=&output=embed`;

    const directionsHref = `https://www.google.com/maps/dir/?api=1&destination=${encodedQuery}`;
    const openMapsHref = `https://www.google.com/maps/search/?api=1&query=${encodedQuery}`;

    return (
        <div className="mx-auto max-w-7xl mb-10">
            <div
                className={cn(
                    "overflow-hidden rounded-3xl border border-border/70 bg-surface/70 dark:border-white/10 dark:bg-[#121614]",
                    className
                )}
            >
                {/* Header */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/70 px-5 py-4 dark:border-white/10">
                    <div className="flex items-center gap-2.5">
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#243d32]/15 text-[#243d32] dark:bg-[#7cc49b]/15 dark:text-[#7cc49b]">
                            <Compass className="h-4 w-4" />
                        </span>
                        <div>
                            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-muted">
                                Kitchen &amp; Tasting Studio
                            </p>
                            <p className="text-xs font-medium text-ink">{address}</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-1.5 rounded-full border border-border/70 bg-bg p-1 dark:border-white/10">
                        <button
                            type="button"
                            onClick={() => setMapMode("roadmap")}
                            className={cn(
                                "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium transition",
                                mapMode === "roadmap"
                                    ? "bg-[#243d32] text-white dark:bg-[#315946]"
                                    : "text-ink/70 hover:text-ink"
                            )}
                        >
                            <MapPin className="h-3 w-3" />
                            <span>Map</span>
                        </button>
                        <button
                            type="button"
                            onClick={() => setMapMode("satellite")}
                            className={cn(
                                "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium transition",
                                mapMode === "satellite"
                                    ? "bg-[#243d32] text-white dark:bg-[#315946]"
                                    : "text-ink/70 hover:text-ink"
                            )}
                        >
                            <Layers className="h-3 w-3" />
                            <span>Satellite</span>
                        </button>
                    </div>
                </div>

                {/* Map Frame */}
                <div className="relative aspect-[16/10] w-full bg-surface">
                    <iframe
                        title={`Map showing ${address}`}
                        src={embedSrc}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        className={cn(
                            "h-full w-full border-0 transition duration-300",
                            mapMode === "roadmap" &&
                            "dark:invert-[0.92] dark:hue-rotate-180 dark:contrast-90 dark:brightness-95"
                        )}
                    />
                </div>

                {/* Footer Actions */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border/70 px-5 py-3.5 text-xs dark:border-white/10">
                    <span className="text-ink/65">
                        {PRESET_COORDS.lat.toFixed(4)}° N, {Math.abs(PRESET_COORDS.lng).toFixed(4)}° W
                    </span>

                    <div className="flex items-center gap-3">
                        <a
                            href={directionsHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 font-semibold text-[#243d32] hover:underline dark:text-[#7cc49b]"
                        >
                            <Navigation className="h-3.5 w-3.5" />
                            <span>Directions</span>
                        </a>
                        <a
                            href={openMapsHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-medium text-ink/80 hover:text-ink"
                        >
                            <span>Open Maps</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}