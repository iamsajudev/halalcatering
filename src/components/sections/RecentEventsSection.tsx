"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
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

export function RecentEventsSection({
    events = DEFAULT_EVENTS,
    durationSeconds = 65,
    className,
}: RecentEventsSectionProps) {
    const [isPaused, setIsPaused] = useState(false);
    const [activeIndex, setActiveIndex] = useState(0);
    const [speedMultiplier, setSpeedMultiplier] = useState(1);

    // Duplicate once for a seamless -50% infinite loop
    const loopEvents = [...events, ...events];
    const effectiveDuration = Math.max(20, durationSeconds / speedMultiplier);

    const nudgeSlide = (direction: -1 | 1) => {
        setActiveIndex((prev) => {
            const next = (prev + direction + events.length) % events.length;
            return next;
        });
        // Briefly boost glide feel on manual click while keeping auto-slide alive
        setSpeedMultiplier(2.2);
        window.setTimeout(() => setSpeedMultiplier(1), 650);
    };

    return (
        <section
            id="events"
            aria-labelledby="recent-events-heading"
            className={cn(
                "w-full py-14 text-[#18221c] transition-colors duration-300 bg-gradient-to-r from-[#f6f5f0] to-transparent dark:from-[#141916] sm:py-16 lg:py-20",
                className
            )}
        >
            {/* Contained Box */}
            <div className=" px-4 sm:px-6 lg:px-8 ">
                <div className="overflow-hidden mx-auto max-w-7xl rounded-[2rem] border border-[#18221c]/10  px-5 py-10 shadow-sm sm:px-8 sm:py-12 lg:px-10 lg:py-14">
                    {/* Header */}
                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.35 }}
                        transition={{ duration: 0.5, ease: easeCurve }}
                        className="mx-auto max-w-2xl text-center"
                    >
                        <span className="inline-flex items-center gap-2 rounded-full border border-[#18221c]/12 bg-white px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#4c5e53] dark:border-white/12 dark:bg-[#1b221e] dark:text-[#9cb0a4]">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#386641] dark:bg-[#7cc49b]" />
                            Event Showcase
                        </span>

                        <h2
                            id="recent-events-heading"
                            className="mt-4 font-sans text-3xl font-semibold tracking-tight text-[#17211b] sm:text-4xl dark:text-white"
                        >
                            Our Recent{" "}
                            <span className="font-serif font-medium">Events</span>
                        </h2>

                        <p className="mt-2.5 text-sm leading-relaxed text-[#54645b] dark:text-[#a6b2ab]">
                            A few of the dinners, celebrations and bars we&apos;ve served
                            lately, from candlelit suppers for eight to garden weddings for two
                            hundred.
                        </p>
                    </motion.div>

                    {/* Boxed Infinite Slow Auto-Slide Track */}
                    <div
                        className="relative mt-9 overflow-hidden rounded-2xl"
                        onMouseEnter={() => setIsPaused(true)}
                        onMouseLeave={() => setIsPaused(false)}
                    >
                        {/* Edge Fades */}
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10  sm:w-14"
                        />
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#f6f5f0] to-transparent dark:from-[#141916] sm:w-14"
                        />

                        <div
                            className="flex w-max gap-5"
                            style={{
                                animation: `recent-events-marquee ${effectiveDuration}s linear infinite`,
                                animationPlayState: isPaused ? "paused" : "running",
                            }}
                        >
                            {loopEvents.map((event, idx) => (
                                <article
                                    key={`${event.id}-${idx}`}
                                    onMouseEnter={() => setActiveIndex(idx % events.length)}
                                    className="group relative aspect-[4/3] w-[76vw] shrink-0 overflow-hidden rounded-2xl border border-[#18221c]/10 bg-[#141a16] shadow-xs dark:border-white/10 sm:w-[340px] lg:w-[370px]"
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
                                            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                                        />

                                        <div
                                            aria-hidden="true"
                                            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent transition-opacity duration-300 group-hover:from-black/90"
                                        />

                                        <div className="relative z-10 text-white">
                                            <span className="inline-flex rounded-full border border-white/20 bg-black/50 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#dce7e0] backdrop-blur-sm">
                                                {event.category}
                                            </span>
                                            <h3 className="mt-2.5 font-sans text-lg font-semibold tracking-tight text-white sm:text-xl">
                                                {event.title}
                                            </h3>
                                            <p className="mt-1 text-xs text-white/80">
                                                {event.subtitle}
                                            </p>
                                        </div>
                                    </Link>
                                </article>
                            ))}
                        </div>
                    </div>

                    {/* Controls Bar */}
                    <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                        <div className="flex items-center gap-2">
                            <button
                                type="button"
                                onClick={() => nudgeSlide(-1)}
                                aria-label="Nudge events backward"
                                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#18221c]/15 bg-white text-[#18221c] transition hover:bg-[#243d32] hover:text-white dark:border-white/15 dark:bg-[#1b221e] dark:text-white dark:hover:bg-[#2f5241]"
                            >
                                <ChevronLeft className="h-4 w-4" />
                            </button>
                            <button
                                type="button"
                                onClick={() => nudgeSlide(1)}
                                aria-label="Nudge events forward"
                                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#18221c]/15 bg-white text-[#18221c] transition hover:bg-[#243d32] hover:text-white dark:border-white/15 dark:bg-[#1b221e] dark:text-white dark:hover:bg-[#2f5241]"
                            >
                                <ChevronRight className="h-4 w-4" />
                            </button>
                            <button
                                type="button"
                                onClick={() => setIsPaused((p) => !p)}
                                aria-label={isPaused ? "Resume auto-slide" : "Pause auto-slide"}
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
                            </button>
                        </div>

                        <div className="flex items-center gap-2" aria-hidden="true">
                            {events.map((event, idx) => (
                                <span
                                    key={event.id}
                                    className={cn(
                                        "h-2 rounded-full transition-all duration-300",
                                        activeIndex === idx
                                            ? "w-6 bg-[#243d32] dark:bg-[#7cc49b]"
                                            : "w-2 bg-[#18221c]/20 dark:bg-white/20"
                                    )}
                                />
                            ))}
                        </div>
                    </div>
                </div>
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

        @media (prefers-reduced-motion: reduce) {
          div[style*="recent-events-marquee"] {
            animation: none !important;
          }
        }
      `}</style>
        </section>
    );
}