"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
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
            "Amara's team wrote a cocktail menu around our product launch and poured for 180 guests without a single queue. Three people asked for their card before the night was over.",
        avatar: "/images/testimonial-1.jpg",
        rating: 5,
    },
    {
        id: "elena-rostova",
        name: "Elena Rostova",
        role: "Bride, Wild Dunes Resort",
        quote:
            "From the first tasting to the last plate cleared, every detail was considered. Our wedding dinner and cocktail hour ran on time and tasted like nothing our guests had eaten at a wedding before.",
        avatar: "/images/testimonial-2-BRS8aNI2.jpg",
        rating: 5,
        featured: true,
    },
    {
        id: "kathrine-katija",
        name: "Kathrine Katija",
        role: "Anniversary dinner, Mount Pleasant",
        quote:
            "Chef Julien planned seven courses around our wine cellar and our guests' allergies. Service was calm and invisible, and the kitchen was cleaner when they left than when they arrived.",
        avatar: "/images/testimonial-3-1.jpg",
        rating: 5,
    },
];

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
                "w-full border-b border-[#18221c]/10 bg-[#f4f3ed] py-20 text-[#18221c] transition-colors duration-300 dark:border-white/10 dark:bg-[#131815] dark:text-[#eef3f0] sm:py-24 lg:py-28",
                className
            )}
        >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Centered Header */}
                <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.35 }}
                    transition={{ duration: 0.5, ease: easeCurve }}
                    className="mx-auto max-w-2xl text-center"
                >
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#18221c]/12 bg-white px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#4c5e53] dark:border-white/12 dark:bg-[#1b221e] dark:text-[#9cb0a4]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#386641] dark:bg-[#7cc49b]" />
                        Verified Hosts
                    </span>

                    <h2
                        id="testimonials-heading"
                        className="mt-4 font-sans text-3xl font-semibold tracking-tight text-[#17211b] sm:text-4xl lg:text-[3rem] dark:text-white"
                    >
                        Loved by <span className="font-serif font-semibold">Our Guests</span>
                    </h2>

                    <p className="mt-3 text-sm leading-relaxed text-[#54645b] sm:text-base dark:text-[#a6b2ab]">
                        Hosts, couples and event planners on the dinners and bars we&apos;ve
                        served. Real words from real tables.
                    </p>
                </motion.div>

                {/* 3-Column Testimonial Cards */}
                <div className="mt-16 grid grid-cols-1 items-center gap-12 lg:grid-cols-3 lg:gap-7">
                    {testimonials.map((item, idx) => {
                        const isActive = activeIndex === idx;

                        return (
                            <motion.article
                                key={item.id}
                                initial={{ opacity: 0, y: 24 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.2 }}
                                transition={{
                                    duration: 0.55,
                                    delay: idx * 0.08,
                                    ease: easeCurve,
                                }}
                                onMouseEnter={() => setActiveIndex(idx)}
                                onClick={() => setActiveIndex(idx)}
                                className={cn(
                                    "relative cursor-pointer rounded-3xl px-6 pb-8 pt-14 text-center transition-all duration-300 sm:px-8",
                                    isActive
                                        ? "border border-[#243d32]/30 bg-[#1e2622] text-white shadow-[0_24px_54px_rgba(16,22,19,0.22)] dark:border-[#7cc49b]/25 dark:bg-[#222d27] lg:-translate-y-2 lg:py-16 lg:pt-16"
                                        : "border border-[#18221c]/8 bg-[#faf9f5] text-[#18221c] shadow-sm hover:border-[#18221c]/18 dark:border-white/10 dark:bg-[#19201c] dark:text-[#eef3f0]"
                                )}
                            >
                                {/* Overlapping Circular Portrait */}
                                <div
                                    className={cn(
                                        "absolute left-1/2 top-0 h-16 w-16 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full border-4 shadow-md transition-transform duration-300 sm:h-20 sm:w-20",
                                        isActive
                                            ? "scale-105 border-[#f4f3ed] dark:border-[#131815]"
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
                                            ? "text-[#7a783b]/70"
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
                                            ? "border-white/15"
                                            : "border-[#18221c]/12 dark:border-white/12"
                                    )}
                                />

                                <p
                                    className={cn(
                                        "text-xs font-medium",
                                        isActive
                                            ? "text-[#c4d1c9]"
                                            : "text-[#63736a] dark:text-[#96a89e]"
                                    )}
                                >
                                    {item.role}
                                </p>

                                {/* Star Rating */}
                                <div
                                    className="mt-3 flex items-center justify-center gap-1"
                                    aria-label={`${item.rating ?? 5} out of 5 stars`}
                                >
                                    {Array.from({ length: item.rating ?? 5 }).map((_, sIdx) => (
                                        <Star
                                            key={sIdx}
                                            className={cn(
                                                "h-3.5 w-3.5 fill-current",
                                                isActive
                                                    ? "text-[#9db8a6]"
                                                    : "text-[#2d6a4f] dark:text-[#7cc49b]"
                                            )}
                                        />
                                    ))}
                                </div>
                            </motion.article>
                        );
                    })}
                </div>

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

                    <a
                        href={phoneHref}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#b5d1be] px-3 py-1 text-xs font-semibold text-[#16231c] transition hover:bg-[#a1c4ad] dark:bg-[#2a5442] dark:text-white dark:hover:bg-[#356953]"
                    >
                        <Phone className="h-3 w-3" />
                        <span>{phoneDisplay}</span>
                    </a>
                </motion.div>
            </div>
        </section>
    );
}