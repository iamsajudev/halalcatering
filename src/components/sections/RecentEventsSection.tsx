"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { cn } from "@/lib/cn";

const easeCurve = [0.22, 1, 0.36, 1] as const;

export interface RecentEventItem {
    id: string;
    category: string;
    title: string;
    subtitle: string;
    image: string;
    href: string;
}

const DEFAULT_EVENTS: RecentEventItem[] = [
    {
        id: "family-style-feast",
        category: "Private Dinners",
        title: "Family-Style Feast",
        subtitle: "Candlelit harvest supper for sixteen",
        image: "/images/services/1.jpg",
        href: "/events#family-style-feast",
    },
    {
        id: "rooftop-launch",
        category: "Weddings & Bars",
        title: "Rooftop Launch Cocktail Party",
        subtitle: "Passed bites & craft pours above King Street",
        image: "/images/services/2.jpg",
        href: "/events#rooftop-launch",
    },
    {
        id: "chefs-table",
        category: "Chef's Tables",
        title: "Seven-Course Chef's Table at Home",
        subtitle: "Plated course-by-course in Mount Pleasant",
        image: "/images/services/3.jpg",
        href: "/events#chefs-table",
    },
    {
        id: "garden-wedding",
        category: "Weddings & Bars",
        title: "Garden Wedding Cocktail Hour & Bar",
        subtitle: "Live-oak lawn reception for 140 guests",
        image: "/images/services/4.jpg",
        href: "/events#garden-wedding",
    },
    {
        id: "lowcountry-marsh",
        category: "Celebrations",
        title: "Lowcountry Oyster & Marsh Supper",
        subtitle: "Sunset coastal gathering on Kiawah",
        image: "/images/services/5.jpg",
        href: "/events#lowcountry-marsh",
    },
];

interface RecentEventsSectionProps {
    events?: RecentEventItem[];
    durationSeconds?: number;
    className?: string;
}

const dotVariants: Variants = {
    inactive: { width: 8 },
    active: { width: 24 },
};

export function RecentEventsSection({
    events = DEFAULT_EVENTS,
    durationSeconds = 65,
    className,
}: RecentEventsSectionProps) {
    const prefersReducedMotion = useReducedMotion();
    const [isPaused, setIsPaused] = useState(false);
    const [activeIndex, setActiveIndex] = useState(0);
    const [speedMultiplier, setSpeedMultiplier] = useState(1);

    // Duplicate once for a seamless -50% infinite loop
    const loopEvents = [...events, ...events];
    const effectiveDuration = Math.max(20, durationSeconds / speedMultiplier);

    const nudgeSlide = (direction: -1 | 1) => {
        setActiveIndex((prev) => (prev + direction + events.length) % events.length);
        setSpeedMultiplier(2.2);
        window.setTimeout(() => setSpeedMultiplier(1), 650);
    };

    return (
        <section
            id="events"
            aria-labelledby="recent-events-heading"
            className={cn(
                "relative w-full overflow-hidden bg-gradient-to-r from-[#f6f5f0] to-transparent py-14 text-[#18221c] transition-colors duration-300 dark:from-[#141916] sm:py-16 lg:py-20",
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
                            className="absolute -left-24 top-1/4 h-72 w-72 rounded-full bg-[#2d6a4f]/6 blur-3xl dark:bg-[#7cc49b]/8"
                            animate={{ y: [0, -18, 0] }}
                            transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
                        />
                        <motion.div
                            className="absolute -right-20 bottom-1/4 h-80 w-80 rounded-full bg-[#7cc49b]/6 blur-3xl dark:bg-[#2d6a4f]/10"
                            animate={{ y: [0, 16, 0] }}
                            transition={{ duration: 19, repeat: Infinity, ease: "easeInOut" }}
                        />
                    </>
                )}
            </motion.div>

            {/* Contained Box */}
            <div className="relative px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.6, ease: easeCurve }}
                    className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-[#18221c]/10 bg-white/40 px-5 py-10 shadow-sm backdrop-blur-sm dark:border-white/10 dark:bg-white/[0.02] sm:px-8 sm:py-12 lg:px-10 lg:py-14"
                >
                    {/* Animated border shimmer */}
                    {!prefersReducedMotion && (
                        <motion.div
                            aria-hidden="true"
                            className="pointer-events-none absolute -inset-px rounded-[2rem]"
                            style={{
                                background:
                                    "linear-gradient(110deg, transparent 35%, rgba(124,196,155,0.18) 50%, transparent 65%)",
                                backgroundSize: "200% 100%",
                            }}
                            animate={{ backgroundPosition: ["-120% 0%", "220% 0%"] }}
                            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
                        />
                    )}

                    {/* Header */}
                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.35 }}
                        transition={{ duration: 0.55, ease: easeCurve }}
                        className="relative mx-auto max-w-2xl text-center"
                    >
                        <motion.span
                            className="inline-flex items-center gap-2 rounded-full border border-[#18221c]/12 bg-white px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#4c5e53] dark:border-white/12 dark:bg-[#1b221e] dark:text-[#9cb0a4]"
                            whileHover={prefersReducedMotion ? undefined : { y: -1 }}
                            transition={{ duration: 0.25, ease: easeCurve }}
                        >
                            <motion.span
                                className="h-1.5 w-1.5 rounded-full bg-[#386641] dark:bg-[#7cc49b]"
                                animate={
                                    prefersReducedMotion
                                        ? undefined
                                        : { opacity: [0.5, 1, 0.5], scale: [1, 1.25, 1] }
                                }
                                transition={{
                                    duration: 2.4,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                }}
                            />
                            Event Showcase
                        </motion.span>

                        <motion.h2
                            id="recent-events-heading"
                            initial={{ opacity: 0, y: 14 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.55, delay: 0.1, ease: easeCurve }}
                            className="mt-4 font-sans text-3xl font-semibold tracking-tight text-[#17211b] sm:text-4xl dark:text-white"
                        >
                            Our Recent{" "}
                            <span className="font-serif font-medium">Events</span>
                        </motion.h2>

                        <motion.p
                            initial={{ opacity: 0, y: 12 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.18, ease: easeCurve }}
                            className="mt-2.5 text-sm leading-relaxed text-[#54645b] dark:text-[#a6b2ab]"
                        >
                            A few of the dinners, celebrations and bars we&apos;ve served
                            lately, from candlelit suppers for eight to garden weddings for two
                            hundred.
                        </motion.p>
                    </motion.div>

                    {/* Boxed Infinite Slow Auto-Slide Track */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{ duration: 0.7, delay: 0.2, ease: easeCurve }}
                        className="relative mt-9 overflow-hidden rounded-2xl"
                        onMouseEnter={() => setIsPaused(true)}
                        onMouseLeave={() => setIsPaused(false)}
                    >
                        {/* Edge Fades — both sides */}
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#f6f5f0] via-[#f6f5f0]/70 to-transparent dark:from-[#141916] dark:via-[#141916]/70 sm:w-20"
                        />
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#f6f5f0] via-[#f6f5f0]/70 to-transparent dark:from-[#141916] dark:via-[#141916]/70 sm:w-20"
                        />

                        <div
                            className="recent-events-track flex w-max gap-5"
                            data-paused={isPaused ? "true" : "false"}
                            style={{
                                animationName: prefersReducedMotion
                                    ? "none"
                                    : "recent-events-marquee",
                                animationDuration: `${effectiveDuration}s`,
                                animationTimingFunction: "linear",
                                animationIterationCount: "infinite",
                                animationPlayState: isPaused ? "paused" : "running",
                            }}
                        >
                            {loopEvents.map((event, idx) => (
                                <motion.article
                                    key={`${event.id}-${idx}`}
                                    onMouseEnter={() => setActiveIndex(idx % events.length)}
                                    whileHover={
                                        prefersReducedMotion ? undefined : { y: -6 }
                                    }
                                    transition={{ duration: 0.35, ease: easeCurve }}
                                    className="group relative aspect-[4/3] w-[76vw] shrink-0 overflow-hidden rounded-2xl border border-[#18221c]/10 bg-[#141a16] shadow-xs transition-shadow duration-300 hover:shadow-[0_20px_50px_-20px_rgba(16,22,19,0.55)] dark:border-white/10 dark:hover:shadow-[0_24px_60px_-24px_rgba(0,0,0,0.8)] sm:w-[340px] lg:w-[370px]"
                                >
                                    <Link
                                        href={event.href}
                                        className="relative flex h-full w-full flex-col justify-end p-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2d6a4f] focus-visible:ring-offset-2"
                                    >
                                        <Image
                                            src={event.image}
                                            alt={event.title}
                                            fill
                                            sizes="(min-width: 1024px) 370px, 340px"
                                            className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.08]"
                                        />

                                        <div
                                            aria-hidden="true"
                                            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent transition-opacity duration-500 group-hover:from-black/92 group-hover:via-black/35"
                                        />

                                        <div className="relative z-10 text-white">
                                            <motion.span
                                                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/50 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#dce7e0] backdrop-blur-sm"
                                                whileHover={
                                                    prefersReducedMotion
                                                        ? undefined
                                                        : { y: -1 }
                                                }
                                                transition={{ duration: 0.2, ease: easeCurve }}
                                            >
                                                <span className="h-1 w-1 rounded-full bg-[#9cdab7]" />
                                                {event.category}
                                            </motion.span>
                                            <h3 className="mt-2.5 font-sans text-lg font-semibold tracking-tight text-white sm:text-xl">
                                                {event.title}
                                            </h3>
                                            <p className="mt-1 text-xs text-white/80">
                                                {event.subtitle}
                                            </p>
                                        </div>
                                    </Link>
                                </motion.article>
                            ))}
                        </div>
                    </motion.div>

                    {/* Controls Bar */}
                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.25, ease: easeCurve }}
                        className="relative mt-6 flex flex-wrap items-center justify-between gap-4"
                    >
                        <div className="flex items-center gap-2">
                            <motion.button
                                type="button"
                                onClick={() => nudgeSlide(-1)}
                                aria-label="Nudge events backward"
                                whileHover={
                                    prefersReducedMotion ? undefined : { scale: 1.08 }
                                }
                                whileTap={{ scale: 0.94 }}
                                transition={{ duration: 0.2, ease: easeCurve }}
                                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#18221c]/15 bg-white text-[#18221c] transition hover:bg-[#243d32] hover:text-white dark:border-white/15 dark:bg-[#1b221e] dark:text-white dark:hover:bg-[#2f5241]"
                            >
                                <ChevronLeft className="h-4 w-4" />
                            </motion.button>
                            <motion.button
                                type="button"
                                onClick={() => nudgeSlide(1)}
                                aria-label="Nudge events forward"
                                whileHover={
                                    prefersReducedMotion ? undefined : { scale: 1.08 }
                                }
                                whileTap={{ scale: 0.94 }}
                                transition={{ duration: 0.2, ease: easeCurve }}
                                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#18221c]/15 bg-white text-[#18221c] transition hover:bg-[#243d32] hover:text-white dark:border-white/15 dark:bg-[#1b221e] dark:text-white dark:hover:bg-[#2f5241]"
                            >
                                <ChevronRight className="h-4 w-4" />
                            </motion.button>
                            <motion.button
                                type="button"
                                onClick={() => setIsPaused((p) => !p)}
                                aria-label={isPaused ? "Resume auto-slide" : "Pause auto-slide"}
                                whileHover={
                                    prefersReducedMotion ? undefined : { scale: 1.04 }
                                }
                                whileTap={{ scale: 0.96 }}
                                transition={{ duration: 0.2, ease: easeCurve }}
                                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#18221c]/15 bg-white px-3.5 text-xs font-medium text-[#18221c] transition hover:bg-[#243d32] hover:text-white dark:border-white/15 dark:bg-[#1b221e] dark:text-white dark:hover:bg-[#2f5241]"
                            >
                                {isPaused ? (
                                    <>
                                        <Play className="h-3.5 w-3.5" />
                                        <span>Resume</span>
                                    </>
                                ) : (
                                    <>
                                        <Pause className="h-3.5 w-3.5" />
                                        <span>Auto-sliding</span>
                                    </>
                                )}
                            </motion.button>
                        </div>

                        <div className="flex items-center gap-2" aria-hidden="true">
                            {events.map((event, idx) => (
                                <motion.span
                                    key={event.id}
                                    variants={dotVariants}
                                    animate={activeIndex === idx ? "active" : "inactive"}
                                    transition={{ duration: 0.35, ease: easeCurve }}
                                    className={cn(
                                        "h-2 rounded-full",
                                        activeIndex === idx
                                            ? "bg-[#243d32] dark:bg-[#7cc49b]"
                                            : "bg-[#18221c]/20 dark:bg-white/20"
                                    )}
                                />
                            ))}
                        </div>
                    </motion.div>
                </motion.div>
            </div>

            <style jsx>{`
                @keyframes recent-events-marquee {
                    0% {
                        transform: translate3d(0, 0, 0);
                    }
                    100% {
                        transform: translate3d(-50%, 0, 0);
                    }
                }

                .recent-events-track[data-paused="true"] {
                    animation-play-state: paused;
                }

                @media (prefers-reduced-motion: reduce) {
                    .recent-events-track {
                        animation: none !important;
                    }
                }
            `}</style>
        </section>
    );
}