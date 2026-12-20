"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";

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
    const prefersReducedMotion = useReducedMotion();
    const [paused, setPaused] = useState(false);

    // Duplicate the list once for a seamless -50% infinite track loop
    const loopItems = [...moments, ...moments];

    return (
        <section
            id="moments"
            aria-labelledby="moments-heading"
            className={cn(
                "relative w-full overflow-hidden border-b border-border bg-[#f6f5f0] py-16 text-[#18221c] transition-colors duration-300 dark:border-white/10 dark:bg-[#121614] dark:text-[#eef3f0] sm:py-20 lg:py-24",
                className
            )}
        >
            {/* Ambient glow orbs */}
            <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.1, ease: easeCurve }}
            >
                {!prefersReducedMotion && (
                    <>
                        <motion.div
                            className="absolute -left-24 top-1/3 h-72 w-72 rounded-full bg-[#2d6a4f]/7 blur-3xl dark:bg-[#7cc49b]/8"
                            animate={{ y: [0, -18, 0] }}
                            transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
                        />
                        <motion.div
                            className="absolute -right-20 bottom-1/3 h-80 w-80 rounded-full bg-[#7cc49b]/7 blur-3xl dark:bg-[#2d6a4f]/10"
                            animate={{ y: [0, 16, 0] }}
                            transition={{ duration: 19, repeat: Infinity, ease: "easeInOut" }}
                        />
                    </>
                )}
            </motion.div>

            <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Header Row */}
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.35 }}
                    transition={{ duration: 0.55, ease: easeCurve }}
                    className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
                >
                    <div>
                        <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5c6d63] dark:text-[#8fa397]">
                            <motion.span
                                className="h-px w-6 origin-left bg-[#5c6d63]/60 dark:bg-[#8fa397]/60"
                                initial={{ scaleX: 0 }}
                                whileInView={{ scaleX: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: 0.1, ease: easeCurve }}
                            />
                            <span>From Our Table</span>
                        </div>
                        <motion.h2
                            id="moments-heading"
                            initial={{ opacity: 0, y: 14 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.55, delay: 0.15, ease: easeCurve }}
                            className="mt-3 font-sans text-3xl font-semibold tracking-tight text-[#17211b] sm:text-4xl lg:text-[2.75rem] dark:text-white"
                        >
                            Moments from recent evenings
                        </motion.h2>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.45, delay: 0.22, ease: easeCurve }}
                    >
                        <Link
                            href="#instagram"
                            className="group/ig relative inline-flex w-fit items-center gap-2 overflow-hidden rounded-full border border-[#18221c]/15 bg-white px-4 py-2 text-xs font-medium text-[#18221c] shadow-2xs transition hover:border-[#243d32] hover:bg-[#243d32] hover:text-white dark:border-white/15 dark:bg-[#1b221e] dark:text-[#eef3f0] dark:hover:border-[#7cc49b] dark:hover:bg-[#2a5442]"
                        >
                            <InstagramGlyph />
                            <span className="relative z-10">{handle}</span>
                            {/* Shine sweep on hover */}
                            {!prefersReducedMotion && (
                                <motion.span
                                    aria-hidden="true"
                                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent"
                                    initial={{ x: "-120%" }}
                                    whileHover={{ x: "120%" }}
                                    transition={{ duration: 0.7, ease: "easeInOut" }}
                                />
                            )}
                        </Link>
                    </motion.div>
                </motion.div>
            </div>

            {/* Infinite Slow Marquee Track */}
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.7, delay: 0.2, ease: easeCurve }}
                className="relative mt-10"
                onMouseEnter={() => setPaused(true)}
                onMouseLeave={() => setPaused(false)}
            >
                {/* Left & Right Edge Fades */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#f6f5f0] via-[#f6f5f0]/70 to-transparent dark:from-[#121614] dark:via-[#121614]/70 sm:w-24"
                />
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#f6f5f0] via-[#f6f5f0]/70 to-transparent dark:from-[#121614] dark:via-[#121614]/70 sm:w-24"
                />

                <div
                    className="flex w-max gap-4 px-4 sm:gap-5 sm:px-6"
                    style={
                        prefersReducedMotion
                            ? undefined
                            : {
                                animation: `savrio-marquee ${durationSeconds}s linear infinite`,
                                animationPlayState: paused ? "paused" : "running",
                            }
                    }
                >
                    {loopItems.map((item, idx) => (
                        <motion.figure
                            key={`${item.id}-${idx}`}
                            whileHover={
                                prefersReducedMotion
                                    ? undefined
                                    : { y: -6, scale: 1.03 }
                            }
                            transition={{ duration: 0.35, ease: easeCurve }}
                            className="group relative h-64 w-52 shrink-0 overflow-hidden rounded-2xl border border-[#18221c]/10 bg-[#18201b] shadow-xs transition-shadow duration-300 hover:shadow-[0_20px_50px_-20px_rgba(16,22,19,0.55)] dark:border-white/10 dark:hover:shadow-[0_24px_60px_-24px_rgba(0,0,0,0.8)] sm:h-72 sm:w-60 lg:h-80 lg:w-64"
                        >
                            <Image
                                src={item.src}
                                alt={item.alt}
                                fill
                                sizes="(min-width: 1024px) 256px, 240px"
                                className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.08]"
                            />

                            {/* Always-on subtle bottom gradient for caption legibility */}
                            <div
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                            />

                            <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-4 text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                                <p className="text-sm font-medium leading-tight">
                                    {item.caption}
                                </p>
                                <p className="mt-0.5 text-[11px] text-white/75">
                                    {item.location}
                                </p>
                            </figcaption>
                        </motion.figure>
                    ))}
                </div>
            </motion.div>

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