"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import {
    ArrowRight,
    Clock,
    Leaf,
    Sparkles,
    Users,
    Utensils,
    Wine,
} from "lucide-react";
import { cn } from "@/lib/cn";

const easeCurve = [0.22, 1, 0.36, 1] as const;

export interface MenuCourse {
    dish: string;
    notes: string;
}

export interface SampleMenuCard {
    id: string;
    tag: string;
    title: string;
    formatMeta: string;
    badges: { label: string; icon: "wine" | "leaf" | "users" | "sparkles" }[];
    image: string;
    courses: MenuCourse[];
    moreCoursesLabel: string;
    price: string;
    priceSubtext: string;
    href: string;
    medallionIcon: "utensils" | "users" | "leaf";
}

const DEFAULT_MENUS: SampleMenuCard[] = [
    {
        id: "seasonal-tasting",
        tag: "Most Booked",
        title: "Seasonal Tasting Menu",
        formatMeta: "Six courses · 4 to 16 guests",
        badges: [
            { label: "Wine pairing", icon: "wine" },
            { label: "Seasonal", icon: "leaf" },
        ],
        image: "/images/menus/seared-grouper-tasting-menu-course-768x576.jpg",
        courses: [
            { dish: "Benne seed crisp", notes: "pickled shrimp, dill, lemon" },
            { dish: "Bulls Bay oyster", notes: "cucumber mignonette, finger lime" },
            { dish: "She-crab bisque", notes: "sherry, chive, sweet corn" },
            { dish: "Seared grouper", notes: "Carolina Gold rice, brown butter, capers" },
        ],
        moreCoursesLabel: "+2 more courses",
        price: "From $165 per guest",
        priceSubtext: "Wine pairing from $75 per guest",
        href: "/menus#seasonal-tasting",
        medallionIcon: "utensils",
    },
    {
        id: "sharing-table",
        tag: "For Groups",
        title: "Sharing Table",
        formatMeta: "Family style · 8 to 40 guests",
        badges: [
            { label: "Kid friendly", icon: "users" },
            { label: "Family style", icon: "sparkles" },
        ],
        image: "/images/menus/family-style-sharing-table-shrimp-grits-768x576.jpg",
        courses: [
            { dish: "Warm sourdough", notes: "cultured butter, sea salt" },
            { dish: "Charred okra & tomato salad", notes: "herbs, lime, chili" },
            { dish: "Shrimp & grits", notes: "stone-ground grits, tasso gravy" },
            { dish: "Wood-grilled chicken", notes: "salsa verde, roasted potatoes" },
        ],
        moreCoursesLabel: "+2 more courses",
        price: "From $110 per guest",
        priceSubtext: "Served at the table on platters",
        href: "/menus#sharing-table",
        medallionIcon: "users",
    },
    {
        id: "plant-based-dinner",
        tag: "Fully Plant-Based",
        title: "Plant-Based Dinner",
        formatMeta: "Five courses · 2 to 16 guests",
        badges: [
            { label: "Vegan", icon: "leaf" },
            { label: "Gluten-free option", icon: "sparkles" },
        ],
        image: "/images/menus/plant-based-roasted-beets-course-768x576.jpg",
        courses: [
            { dish: "Heirloom tomato", notes: "chilled tomato water, basil oil" },
            { dish: "Roasted beets", notes: "cashew cream, pecan dukkah" },
            { dish: "Carolina Gold rice risotto", notes: "wild mushrooms, thyme" },
            { dish: "Grilled cabbage", notes: "white miso glaze, crispy shallots" },
        ],
        moreCoursesLabel: "+1 more course",
        price: "From $135 per guest",
        priceSubtext: "Gluten-free on request",
        href: "/menus#plant-based-dinner",
        medallionIcon: "leaf",
    },
];

function MedallionIcon({ type }: { type: SampleMenuCard["medallionIcon"] }) {
    switch (type) {
        case "users":
            return <Users className="h-4 w-4" />;
        case "leaf":
            return <Leaf className="h-4 w-4" />;
        case "utensils":
        default:
            return <Utensils className="h-4 w-4" />;
    }
}

function BadgeIcon({
    type,
}: {
    type: SampleMenuCard["badges"][number]["icon"];
}) {
    switch (type) {
        case "wine":
            return <Wine className="h-3 w-3" />;
        case "users":
            return <Users className="h-3 w-3" />;
        case "sparkles":
            return <Sparkles className="h-3 w-3" />;
        case "leaf":
        default:
            return <Leaf className="h-3 w-3" />;
    }
}

const gridVariants: Variants = {
    hidden: {},
    show: {
        transition: { staggerChildren: 0.12, delayChildren: 0.08 },
    },
};

const cardVariants: Variants = {
    hidden: { opacity: 0, y: 26, scale: 0.98 },
    show: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: { duration: 0.6, ease: easeCurve },
    },
};

const coursesVariants: Variants = {
    hidden: {},
    show: {
        transition: { staggerChildren: 0.06, delayChildren: 0.05 },
    },
};

const courseItemVariants: Variants = {
    hidden: { opacity: 0, x: -8 },
    show: {
        opacity: 1,
        x: 0,
        transition: { duration: 0.4, ease: easeCurve },
    },
};

interface SampleMenusSectionProps {
    menus?: SampleMenuCard[];
    className?: string;
}

export function SampleMenusSection({
    menus = DEFAULT_MENUS,
    className,
}: SampleMenusSectionProps) {
    const prefersReducedMotion = useReducedMotion();

    return (
        <section
            id="menus"
            aria-labelledby="sample-menus-heading"
            className={cn(
                "relative w-full overflow-hidden border-b border-border bg-[#f5f4ef] py-16 text-[#18221c] transition-colors duration-300 dark:border-white/10 dark:bg-[#000] dark:text-[#eef3f0] sm:py-20 lg:py-28",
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
                            className="absolute left-1/4 top-10 h-72 w-72 rounded-full bg-[#2d6a4f]/6 blur-3xl dark:bg-[#7cc49b]/8"
                            animate={{ y: [0, -18, 0] }}
                            transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
                        />
                        <motion.div
                            className="absolute bottom-10 right-1/4 h-80 w-80 rounded-full bg-[#7cc49b]/6 blur-3xl dark:bg-[#2d6a4f]/10"
                            animate={{ y: [0, 16, 0] }}
                            transition={{ duration: 19, repeat: Infinity, ease: "easeInOut" }}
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
                    <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#5c6d63] dark:text-[#8fa397]">
                        <motion.span
                            className="h-1.5 w-1.5 rounded-full bg-current"
                            animate={
                                prefersReducedMotion
                                    ? undefined
                                    : { opacity: [0.4, 1, 0.4], scale: [1, 1.25, 1] }
                            }
                            transition={{
                                duration: 2.4,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                        />
                        Sample Menus
                    </p>
                    <motion.h2
                        id="sample-menus-heading"
                        initial={{ opacity: 0, y: 14 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.55, delay: 0.1, ease: easeCurve }}
                        className="mt-3 font-sans text-3xl font-semibold tracking-tight text-[#17211b] sm:text-4xl lg:text-[2.75rem] dark:text-white"
                    >
                        A taste of what we cook
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.18, ease: easeCurve }}
                        className="mt-3 text-sm leading-relaxed text-[#54645b] sm:text-base dark:text-[#a6b2ab]"
                    >
                        Three menus our hosts ask for most. Each one is a starting point; we
                        write the final menu around your guests, the season and the
                        occasion.
                    </motion.p>
                </motion.div>

                {/* 3-Column Menu Cards */}
                <motion.div
                    variants={gridVariants}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.15 }}
                    className="mt-12 grid grid-cols-1 gap-7 lg:grid-cols-3"
                >
                    {menus.map((menu) => (
                        <motion.article
                            key={menu.id}
                            variants={cardVariants}
                            whileHover={
                                prefersReducedMotion ? undefined : { y: -6 }
                            }
                            transition={{ duration: 0.35, ease: easeCurve }}
                            className="group flex flex-col overflow-hidden rounded-3xl border border-[#18221c]/10 bg-white shadow-xs transition-shadow duration-300 hover:shadow-[0_24px_60px_-24px_rgba(16,22,19,0.35)] dark:border-white/10 dark:bg-[#1b221e] dark:hover:shadow-[0_28px_70px_-28px_rgba(0,0,0,0.7)]"
                        >
                            {/* Top Photo + Overlapping Medallion */}
                            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#1a221d]">
                                <Image
                                    src={menu.image}
                                    alt={menu.title}
                                    fill
                                    sizes="(min-width: 1024px) 33vw, 100vw"
                                    className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.07]"
                                />
                                <div
                                    aria-hidden="true"
                                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent transition-opacity duration-500 group-hover:from-black/50"
                                />

                                <motion.span
                                    className="absolute bottom-3.5 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-[#2d6a4f] text-white shadow-md dark:border-[#1b221e]"
                                    whileHover={
                                        prefersReducedMotion
                                            ? undefined
                                            : { rotate: 10, scale: 1.1 }
                                    }
                                    transition={{ type: "spring", stiffness: 300, damping: 18 }}
                                >
                                    <MedallionIcon type={menu.medallionIcon} />
                                </motion.span>
                            </div>

                            {/* Card Body */}
                            <div className="flex flex-1 flex-col p-6">
                                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#5c6d63] dark:text-[#8fa397]">
                                    {menu.tag}
                                </span>

                                <h3 className="mt-1.5 font-sans text-2xl font-semibold tracking-tight text-[#17211b] dark:text-white">
                                    {menu.title}
                                </h3>

                                <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#54645b] dark:text-[#a6b2ab]">
                                    <Clock className="h-3.5 w-3.5 text-[#2d6a4f] dark:text-[#7cc49b]" />
                                    <span>{menu.formatMeta}</span>
                                </p>

                                {/* Dietary / Style Pills */}
                                <div className="mt-3.5 flex flex-wrap gap-2">
                                    {menu.badges.map((badge) => (
                                        <motion.span
                                            key={badge.label}
                                            className="inline-flex items-center gap-1.5 rounded-full border border-[#18221c]/12 bg-[#f5f6f3] px-3 py-1 text-[11px] font-medium text-[#2b3a31] dark:border-white/10 dark:bg-white/[0.05] dark:text-[#cfd9d3]"
                                            whileHover={
                                                prefersReducedMotion
                                                    ? undefined
                                                    : { y: -1 }
                                            }
                                            transition={{ duration: 0.2, ease: easeCurve }}
                                        >
                                            <BadgeIcon type={badge.icon} />
                                            <span>{badge.label}</span>
                                        </motion.span>
                                    ))}
                                </div>

                                {/* Courses List */}
                                <motion.ul
                                    variants={coursesVariants}
                                    initial="hidden"
                                    whileInView="show"
                                    viewport={{ once: true, amount: 0.2 }}
                                    className="mt-6 flex-1 space-y-3 border-t border-[#18221c]/10 pt-5 dark:border-white/10"
                                >
                                    {menu.courses.map((course) => (
                                        <motion.li
                                            key={course.dish}
                                            variants={courseItemVariants}
                                            className="leading-snug"
                                        >
                                            <p className="text-sm font-semibold text-[#18221c] dark:text-[#eef3f0]">
                                                {course.dish}
                                            </p>
                                            <p className="text-xs text-[#69786f] dark:text-[#98a89f]">
                                                {course.notes}
                                            </p>
                                        </motion.li>
                                    ))}
                                    <li className="pt-1 text-xs font-medium italic text-[#5c6d63] dark:text-[#8fa397]">
                                        {menu.moreCoursesLabel}
                                    </li>
                                </motion.ul>

                                {/* Pricing & CTA */}
                                <div className="mt-6 flex items-end justify-between gap-4 border-t border-[#18221c]/10 pt-5 dark:border-white/10">
                                    <div>
                                        <p className="text-sm font-semibold text-[#17211b] dark:text-white">
                                            {menu.price}
                                        </p>
                                        <p className="text-xs text-[#69786f] dark:text-[#98a89f]">
                                            {menu.priceSubtext}
                                        </p>
                                    </div>

                                    <Link
                                        href={menu.href}
                                        className="group/link inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-[#18221c] transition hover:text-[#2d6a4f] dark:text-[#eef3f0] dark:hover:text-[#7cc49b]"
                                    >
                                        <span className="relative">
                                            View Sample Menu
                                            <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-current transition-all duration-300 group-hover/link:w-full" />
                                        </span>
                                        <motion.span
                                            className="inline-flex"
                                            animate={
                                                prefersReducedMotion
                                                    ? undefined
                                                    : { x: [0, 3, 0] }
                                            }
                                            transition={{
                                                duration: 1.8,
                                                repeat: Infinity,
                                                ease: "easeInOut",
                                            }}
                                        >
                                            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/link:translate-x-1" />
                                        </motion.span>
                                    </Link>
                                </div>
                            </div>
                        </motion.article>
                    ))}
                </motion.div>

                {/* Footer Disclaimer */}
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true, amount: 0.6 }}
                    transition={{ duration: 0.5, delay: 0.15, ease: easeCurve }}
                    className="mx-auto mt-10 max-w-2xl text-center text-xs text-[#69786f] dark:text-[#8fa397]"
                >
                    Dishes change with the season and with what our farmers and fishermen
                    bring in. Allergies and dietary requests are discussed with you before
                    your booking is confirmed.
                </motion.p>
            </div>
        </section>
    );
}