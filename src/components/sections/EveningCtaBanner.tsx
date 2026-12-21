"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useUiStore } from "@/store/useUiStore";
import { cn } from "@/lib/cn";
import Link from "next/link";

const easeCurve = [0.22, 1, 0.36, 1] as const;

interface EveningCtaBannerProps {
    phoneDisplay?: string;
    phoneHref?: string;
    className?: string;
}

export function EveningCtaBanner({
    phoneDisplay = "(843) 555-0147",
    phoneHref = "tel:+18435550147",
    className,
}: EveningCtaBannerProps) {
    const setBookingDrawerOpen = useUiStore((s) => s.setBookingDrawerOpen);

    return (
        <section
            aria-labelledby="evening-cta-heading"
            className={cn(
                "relative w-full overflow-hidden border-t border-black/10 bg-[#2f5742] py-14 text-white transition-colors duration-300 dark:border-white/10 dark:bg-[#16241d] sm:py-16 lg:py-20",
                className
            )}
        >
            {/* Subtle Diagonal Hatch Texture */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-[0.14]"
                style={{
                    backgroundImage:
                        "repeating-linear-gradient(125deg, rgba(255,255,255,0.22) 0px, rgba(255,255,255,0.22) 1px, transparent 1px, transparent 10px)",
                }}
            />

            {/* Soft Radial Depth */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_50%,rgba(255,255,255,0.08),transparent_60%)]"
            />

            <div className="relative mx-auto flex max-w-6xl flex-col justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.5, ease: easeCurve }}
                    className="max-w-xl"
                >
                    <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#c3d8c9]">
                        Plan Your Evening
                    </p>

                    <h2
                        id="evening-cta-heading"
                        className="mt-2.5 font-sans text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[2.75rem]"
                    >
                        Your table is waiting.
                    </h2>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#d4e3d8]">
                        Tell us the date, the guests and the occasion. We reply within one
                        business day with a menu written for your table.
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.5, delay: 0.08, ease: easeCurve }}
                    className="flex flex-wrap items-center gap-3.5"
                >
                    <Link href={"/contact"}
                        onClick={() => setBookingDrawerOpen(true)}
                        className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-medium text-[#18261e] shadow-sm transition hover:bg-[#e8f0ea] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white dark:bg-[#d8e6dc] dark:hover:bg-white"
                    >
                        <span>Plan Your Dinner</span>
                        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </Link>

                    <Link 
                        href={phoneHref}
                        className="group inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#244434]/80 px-6 py-3.5 text-sm font-medium text-white backdrop-blur-xs transition hover:border-white/50 hover:bg-[#1f3b2d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                        <span>Call {phoneDisplay}</span>
                        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </Link>
                </motion.div>
            </div>
        </section>
    );
}