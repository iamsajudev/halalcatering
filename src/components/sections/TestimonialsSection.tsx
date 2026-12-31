"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { Phone, Star } from "lucide-react";
import { cn } from "@/lib/cn";

const easeCurve = [0.22, 1, 0.36, 1] as const;

export interface GuestTestimonial {
    id: string;
    name: string;
    role: string;
    quote: string;
    avatar: string;
    rating?: number;
    featured?: boolean;
}

const DEFAULT_TESTIMONIALS: GuestTestimonial[] = [
    {
        id: "marcus-chen",
        name: "Marcus Chen",
        role: "Events Lead, Harbor & Vine",
        quote:
            "Amara's team wrote a mocktail menu around our product launch and poured for 180 guests without a single queue. Three people asked for their card before the night was over.",
        avatar: "/images/testimonial-1.jpg",
        rating: 5,
    },
    {
        id: "elena-rostova",
        name: "Elena Rostova",
        role: "Bride, Wild Dunes Resort",
        quote:
            "From the first tasting to the last plate cleared, every detail was considered. Our wedding dinner and mocktail reception ran on time and tasted like nothing our guests had eaten at a wedding before.",
        avatar: "/images/testimonial-2-BRS8aNI2.jpg",
        rating: 5,
        featured: true,
    },
    {
        id: "kathrine-katija",
        name: "Kathrine Katija",
        role: "Anniversary dinner, Mount Pleasant",
        quote:
            "Chef Julien planned seven courses around our private tasting and our guests' allergies. Service was calm and invisible, and the kitchen was cleaner when they left than when they arrived.",
        avatar: "/images/testimonial-3-1.jpg",
        rating: 5,
    },
];

const cardsVariants: Variants = {
    hidden: {},
    show: {
        transition: { staggerChildren: 0.1, delayChildren: 0.08 },
    },
};

const cardVariants: Variants = {
    hidden: { opacity: 0, y: 28 },
    show: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.55, ease: easeCurve },
    },
};

interface TestimonialsSectionProps {
    testimonials?: GuestTestimonial[];
    phoneDisplay?: string;
    phoneHref?: string;
    className?: string;
}

export function TestimonialsSection({
    testimonials = DEFAULT_TESTIMONIALS,
    phoneDisplay = "(843) 555-0147",
    phoneHref = "tel:+18435550147",
    className,
}: TestimonialsSectionProps) {
    const prefersReducedMotion = useReducedMotion();
    const defaultFeaturedIdx = Math.max(
        0,
        testimonials.findIndex((t) => t.featured)
    );
    const [activeIndex, setActiveIndex] = useState(defaultFeaturedIdx);

    return (
        <section
            id="testimonials"
            aria-labelledby="testimonials-heading"
            className={cn(
                "relative w-full overflow-hidden border-b border-[#18221c]/10 bg-[#f4f3ed] py-20 text-[#18221c] transition-colors duration-300 dark:border-white/10 dark:bg-[#131815] dark:text-[#eef3f0] sm:py-24 lg:py-28",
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
                            className="absolute -left-24 top-1/4 h-72 w-72 rounded-full bg-[#2d6a4f]/8 blur-3xl dark:bg-[#7cc49b]/6"
                            animate={{ y: [0, -18, 0] }}
                            transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
                        />
                        <motion.div
                            className="absolute -right-20 bottom-1/4 h-80 w-80 rounded-full bg-[#7cc49b]/8 blur-3xl dark:bg-[#2d6a4f]/8"
                            animate={{ y: [0, 16, 0] }}
                            transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
                        />
                    </>
                )}
            </motion.div>

            <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Centered Header */}
                <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.35 }}
                    transition={{ duration: 0.55, ease: easeCurve }}
                    className="mx-auto max-w-2xl text-center"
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
                        Verified Hosts
                    </motion.span>

                    <motion.h2
                        id="testimonials-heading"
                        initial={{ opacity: 0, y: 14 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.55, delay: 0.1, ease: easeCurve }}
                        className="mt-4 font-sans text-3xl font-semibold tracking-tight text-[#17211b] sm:text-4xl lg:text-[3rem] dark:text-white"
                    >
                        Loved by <span className="font-serif font-semibold">Our Guests</span>
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.18, ease: easeCurve }}
                        className="mt-3 text-sm leading-relaxed text-[#54645b] sm:text-base dark:text-[#a6b2ab]"
                    >
                        Hosts, couples and event planners on the dinners and bars we&apos;ve
                        served. Real words from real tables.
                    </motion.p>
                </motion.div>

                {/* 3-Column Testimonial Cards */}
                <motion.div
                    variants={cardsVariants}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.15 }}
                    className="mt-16 grid grid-cols-1 items-center gap-12 lg:grid-cols-3 lg:gap-7"
                >
                    {testimonials.map((item, idx) => {
                        const isActive = activeIndex === idx;

                        return (
                            <motion.article
                                key={item.id}
                                variants={cardVariants}
                                onMouseEnter={() => setActiveIndex(idx)}
                                onClick={() => setActiveIndex(idx)}
                                whileHover={
                                    prefersReducedMotion ? undefined : { y: -4 }
                                }
                                transition={{ duration: 0.3, ease: easeCurve }}
                                className={cn(
                                    "relative cursor-pointer rounded-3xl px-6 pb-8 pt-14 text-center transition-all duration-300 sm:px-8",
                                    isActive
                                        ? "border border-[#7cc49b]/40 bg-gradient-to-b from-[#1f2a24] to-[#1a221e] text-white shadow-[0_28px_60px_-20px_rgba(0,0,0,0.6)] dark:border-[#7cc49b]/40 dark:from-[#243029] dark:to-[#1c2620] lg:-translate-y-2 lg:py-16 lg:pt-16"
                                        : "border border-[#18221c]/8 bg-[#faf9f5] text-[#18221c] shadow-sm hover:border-[#18221c]/18 dark:border-white/10 dark:bg-[#19201c] dark:text-[#eef3f0] dark:hover:border-white/20"
                                )}
                            >
                                {/* Overlapping Circular Portrait */}
                                <div
                                    className={cn(
                                        "absolute left-1/2 top-0 h-16 w-16 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full border-4 shadow-md transition-all duration-300 sm:h-20 sm:w-20",
                                        isActive
                                            ? "scale-110 border-[#f4f3ed] ring-2 ring-[#7cc49b]/50 dark:border-[#131815] dark:ring-[#7cc49b]/50"
                                            : "border-[#f4f3ed] dark:border-[#131815]"
                                    )}
                                >
                                    <Image
                                        src={item.avatar}
                                        alt={item.name}
                                        fill
                                        sizes="80px"
                                        className="object-cover"
                                    />
                                </div>

                                {/* Decorative Quote Glyph */}
                                <span
                                    aria-hidden="true"
                                    className={cn(
                                        "pointer-events-none absolute right-5 top-4 select-none font-serif text-6xl leading-none transition-colors duration-300",
                                        isActive
                                            ? "text-[#7cc49b]/30"
                                            : "text-[#e5e2b5]/90 dark:text-[#3b4735]/70"
                                    )}
                                >
                                    &ldquo;
                                </span>

                                <h3
                                    className={cn(
                                        "relative z-10 font-sans text-lg font-semibold tracking-tight",
                                        isActive ? "text-white" : "text-[#17211b] dark:text-white"
                                    )}
                                >
                                    {item.name}
                                </h3>

                                <p
                                    className={cn(
                                        "relative z-10 mt-4 text-sm leading-relaxed",
                                        isActive
                                            ? "text-[#dce4df]"
                                            : "text-[#54645b] dark:text-[#a8b5ad]"
                                    )}
                                >
                                    {item.quote}
                                </p>

                                <div
                                    className={cn(
                                        "my-6 border-t border-dashed",
                                        isActive
                                            ? "border-white/20"
                                            : "border-[#18221c]/12 dark:border-white/12"
                                    )}
                                />

                                <p
                                    className={cn(
                                        "text-xs font-medium",
                                        isActive
                                            ? "text-[#a8c5b2]"
                                            : "text-[#63736a] dark:text-[#96a89e]"
                                    )}
                                >
                                    {item.role}
                                </p>

                                {/* Star Rating — bright on active, muted on inactive */}
                                <div
                                    className="mt-3 flex items-center justify-center gap-1"
                                    aria-label={`${item.rating ?? 5} out of 5 stars`}
                                >
                                    {Array.from({ length: item.rating ?? 5 }).map((_, sIdx) => (
                                        <Star
                                            key={sIdx}
                                            className={cn(
                                                "h-3.5 w-3.5 fill-current transition-colors duration-300",
                                                isActive
                                                    ? "text-[#7cc49b]"
                                                    : "text-[#5c6d63] dark:text-[#5c6d63]"
                                            )}
                                        />
                                    ))}
                                </div>
                            </motion.article>
                        );
                    })}
                </motion.div>

                {/* Bottom Host Strip & Call CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.6 }}
                    transition={{ duration: 0.45, delay: 0.14, ease: easeCurve }}
                    className="mt-14 flex flex-wrap items-center justify-center gap-2.5 text-xs text-[#54645b] sm:text-sm dark:text-[#a6b2ab]"
                >
                    <div className="flex -space-x-2">
                        {testimonials.map((t) => (
                            <div
                                key={`mini-${t.id}`}
                                className="relative h-6 w-6 overflow-hidden rounded-full ring-2 ring-[#f4f3ed] dark:ring-[#131815]"
                            >
                                <Image
                                    src={t.avatar}
                                    alt={t.name}
                                    fill
                                    sizes="24px"
                                    className="object-cover"
                                />
                            </div>
                        ))}
                    </div>

                    <span>Plan your event with us today. Call</span>

                    <motion.a
                        href={phoneHref}
                        whileHover={
                            prefersReducedMotion ? undefined : { scale: 1.05, y: -1 }
                        }
                        whileTap={{ scale: 0.97 }}
                        transition={{ duration: 0.2, ease: easeCurve }}
                        className="group/phone relative inline-flex items-center gap-1.5 overflow-hidden rounded-full bg-[#b5d1be] px-3 py-1 text-xs font-semibold text-[#16231c] transition hover:bg-[#a1c4ad] dark:bg-[#2a5442] dark:text-white dark:hover:bg-[#356953]"
                    >
                        <Phone className="relative z-10 h-3 w-3" />
                        <span className="relative z-10">{phoneDisplay}</span>
                        {!prefersReducedMotion && (
                            <motion.span
                                aria-hidden="true"
                                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                                initial={{ x: "-120%" }}
                                whileHover={{ x: "120%" }}
                                transition={{ duration: 0.7, ease: "easeInOut" }}
                            />
                        )}
                    </motion.a>
                </motion.div>
            </div>
        </section>
    );
}