"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

import { cn } from "@/lib/cn";

const easeCurve = [0.22, 1, 0.36, 1] as const;

export interface MomentPhoto {
    id: string;
    src: string;
    alt: string;
    caption: string;
    location: string;
}

const DEFAULT_MOMENTS: MomentPhoto[] = [
    {
        id: "oysters",
        src: "/images/gallery/1.jpg",
        alt: "Fresh Bulls Bay oysters on crushed ice with lemon",
        caption: "Bulls Bay oysters",
        location: "Sullivan's Island",
    },
    {
        id: "grouper",
        src: "/images/gallery/2.jpg",
        alt: "Pan-seared grouper over Carolina Gold rice",
        caption: "Seared grouper & rice",
        location: "Mount Pleasant",
    },
    {
        id: "wine-pour",
        src: "/images/gallery/3.jpg",
        alt: "Sommelier pouring chilled white wine by candlelight",
        caption: "First pour at dusk",
        location: "South of Broad",
    },
    {
        id: "harvest-crate",
        src: "/images/gallery/4.jpg",
        alt: "Wooden crate of heirloom tomatoes and fresh herbs",
        caption: "Morning farm harvest",
        location: "Johns Island",
    },
    {
        id: "tart-plating",
        src: "/images/gallery/5.jpg",
        alt: "Chef finishing a fruit tart with vanilla gelato",
        caption: "Warm tart & cream",
        location: "Daniel Island",
    },
    {
        id: "toast",
        src: "/images/gallery/6.jpg",
        alt: "Guests raising glasses around a candlelit table",
        caption: "Anniversary toast",
        location: "Kiawah Island",
    },
    {
        id: "beets",
        src: "/images/gallery/7.jpg",
        alt: "Roasted beets with cashew cream and edible flowers",
        caption: "Roasted beets & dukkah",
        location: "Downtown Charleston",
    },
    {
        id: "shrimp-grits",
        src: "/images/gallery/8.jpg",
        alt: "Lowcountry shrimp and stone-ground grits",
        caption: "Shem Creek shrimp",
        location: "Isle of Palms",
    },
];

interface MomentsSliderSectionProps {
    handle?: string;
    moments?: MomentPhoto[];
    durationSeconds?: number;
    className?: string;
}
function InstagramGlyph() {
    return (
        <svg
            viewBox="0 0 24 24"
            className="h-3.5 w-3.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            aria-hidden="true"
        >
            <rect x="3" y="3" width="18" height="18" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
    );
}

export function MomentsSliderSection({
    handle = "@savrio.dining",
    moments = DEFAULT_MOMENTS,
    durationSeconds = 55,
    className,
}: MomentsSliderSectionProps) {
    const [paused, setPaused] = useState(false);

    // Duplicate the list once for a seamless -50% infinite track loop
    const loopItems = [...moments, ...moments];

    return (
        <section
            id="moments"
            aria-labelledby="moments-heading"
            className={cn(
                "w-full overflow-hidden border-b border-border bg-[#f6f5f0] py-16 text-[#18221c] transition-colors duration-300 dark:border-white/10 dark:bg-[#121614] dark:text-[#eef3f0] sm:py-20 lg:py-24",
                className
            )}
        >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Header Row */}
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.35 }}
                    transition={{ duration: 0.5, ease: easeCurve }}
                    className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
                >
                    <div>
                        <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5c6d63] dark:text-[#8fa397]">
                            <span className="h-px w-6 bg-[#5c6d63]/60 dark:bg-[#8fa397]/60" />
                            <span>From Our Table</span>
                        </div>
                        <h2
                            id="moments-heading"
                            className="mt-3 font-sans text-3xl font-semibold tracking-tight text-[#17211b] sm:text-4xl lg:text-[2.75rem] dark:text-white"
                        >
                            Moments from recent evenings
                        </h2>
                    </div>

                    <Link
                        href="#instagram"
                        className="inline-flex w-fit items-center gap-2 rounded-full border border-[#18221c]/15 bg-white px-4 py-2 text-xs font-medium text-[#18221c] shadow-2xs transition hover:border-[#243d32] hover:bg-[#243d32] hover:text-white dark:border-white/15 dark:bg-[#1b221e] dark:text-[#eef3f0] dark:hover:border-[#7cc49b] dark:hover:bg-[#2a5442]"
                    >
                        <InstagramGlyph />
                        <span>{handle}</span>
                    </Link>
                </motion.div>
            </div>

            {/* Infinite Slow Marquee Track */}
            <div
                className="relative mt-10"
                onMouseEnter={() => setPaused(true)}
                onMouseLeave={() => setPaused(false)}
            >
                {/* Left & Right Edge Fades */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#f6f5f0] to-transparent dark:from-[#121614] sm:w-20"
                />
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#f6f5f0] to-transparent dark:from-[#121614] sm:w-20"
                />

                <div
                    className="flex w-max gap-4 px-4 sm:gap-5 sm:px-6"
                    style={{
                        animation: `savrio-marquee ${durationSeconds}s linear infinite`,
                        animationPlayState: paused ? "paused" : "running",
                    }}
                >
                    {loopItems.map((item, idx) => (
                        <figure
                            key={`${item.id}-${idx}`}
                            className="group relative h-64 w-52 shrink-0 overflow-hidden rounded-2xl border border-[#18221c]/10 bg-[#18201b] shadow-xs dark:border-white/10 sm:h-72 sm:w-60 lg:h-80 lg:w-64"
                        >
                            <Image
                                src={item.src}
                                alt={item.alt}
                                fill
                                sizes="(min-width: 1024px) 256px, 240px"
                                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                            />
                            <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                                <p className="text-sm font-medium leading-tight">
                                    {item.caption}
                                </p>
                                <p className="mt-0.5 text-[11px] text-white/75">
                                    {item.location}
                                </p>
                            </figcaption>
                        </figure>
                    ))}
                </div>
            </div>

            <style jsx>{`
        @keyframes savrio-marquee {
          0% {
            transform: translate3d(0, 0, 0);
          }
          100% {
            transform: translate3d(-50%, 0, 0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          div[style*="savrio-marquee"] {
            animation: none !important;
          }
        }
      `}</style>
        </section>
    );
}