"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowRight, ArrowUpRight, Leaf, Sparkles, Users } from "lucide-react";
import { cn } from "@/lib/cn";
import {
    CATERING_PRODUCTS,
    MENU_CATEGORIES,
    type CateringProduct,
} from "@/data/menus";

const easeCurve = [0.22, 1, 0.36, 1] as const;

const gridVariants: Variants = {
    hidden: {},
    show: {
        transition: { staggerChildren: 0.06, delayChildren: 0.05 },
    },
};

const cardVariants: Variants = {
    hidden: { opacity: 0, y: 18 },
    show: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.45, ease: easeCurve },
    },
};

interface SimpleMenusSectionProps {
    products?: CateringProduct[];
    categories?: { id: string; slug: string; title: string }[];
    className?: string;
}

export function SimpleMenusSection({
    products = CATERING_PRODUCTS,
    categories = MENU_CATEGORIES,
    className,
}: SimpleMenusSectionProps) {
    const prefersReducedMotion = useReducedMotion();
    const [selectedCategory, setSelectedCategory] = useState<string>("all");

    const visibleProducts = useMemo(() => {
        const filtered =
            selectedCategory === "all"
                ? products
                : products.filter((item) => item.categorySlug === selectedCategory);
        return filtered.slice(0, 8);
    }, [products, selectedCategory]);

    return (
        <section
            id="menus-overview"
            aria-labelledby="simple-menus-heading"
            className={cn(
                "w-full border-b border-border/70 bg-bg py-16 text-ink dark:border-white/10 sm:py-20 lg:py-24",
                className
            )}
        >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="flex flex-col justify-between gap-4 border-b border-border/70 pb-8 dark:border-white/10 lg:flex-row lg:items-end">
                    <div>
                        <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#243d32] dark:text-[#7cc49b]">
                            <Sparkles className="h-3.5 w-3.5" />
                            <span>Category Products</span>
                        </p>
                        <h2
                            id="simple-menus-heading"
                            className="mt-2.5 font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl"
                        >
                            Signature dishes from our categories
                        </h2>
                    </div>

                    <Link
                        href="/menus"
                        className="group inline-flex w-fit items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#243d32] transition hover:text-ink dark:text-[#7cc49b] dark:hover:text-white"
                    >
                        <span>All Categories</span>
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                </div>

                {/* Category Filter Pills */}
                <div className="mt-6 flex flex-wrap gap-2">
                    <button
                        type="button"
                        onClick={() => setSelectedCategory("all")}
                        className={cn(
                            "rounded-full border px-3.5 py-1.5 text-xs font-medium transition",
                            selectedCategory === "all"
                                ? "border-[#243d32] bg-[#243d32] text-white dark:border-[#7cc49b] dark:bg-[#315946]"
                                : "border-border/70 bg-surface/60 text-ink/75 hover:text-ink dark:border-white/10"
                        )}
                    >
                        All Products
                    </button>
                    {categories.map((category) => (
                        <button
                            key={category.id}
                            type="button"
                            onClick={() => setSelectedCategory(category.slug)}
                            className={cn(
                                "rounded-full border px-3.5 py-1.5 text-xs font-medium transition",
                                selectedCategory === category.slug
                                    ? "border-[#243d32] bg-[#243d32] text-white dark:border-[#7cc49b] dark:bg-[#315946]"
                                    : "border-border/70 bg-surface/60 text-ink/75 hover:text-ink dark:border-white/10"
                            )}
                        >
                            {category.title}
                        </button>
                    ))}
                </div>

                {/* 4 + 4 (8-Product) Full-Card Grid */}
                <motion.div
                    key={selectedCategory}
                    variants={gridVariants}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.1 }}
                    className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
                >
                    {visibleProducts.map((product) => (
                        <motion.article
                            key={product.id}
                            variants={cardVariants}
                            whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                            transition={{ duration: 0.26, ease: easeCurve }}
                            className="group overflow-hidden rounded-2xl border border-border/70 bg-surface/60 transition hover:border-[#243d32]/45 hover:shadow-[0_18px_40px_-22px_rgba(0,0,0,0.65)] dark:border-white/10 dark:bg-[#121614] dark:hover:border-[#7cc49b]/35"
                        >
                            <Link
                                href={`/products/${product.slug}`}
                                className="flex h-full flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2d6a4f]"
                            >
                                <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface">
                                    <Image
                                        src={product.image}
                                        alt={product.name}
                                        fill
                                        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                                    />
                                    <div
                                        aria-hidden="true"
                                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/10"
                                    />
                                    <span className="absolute left-3 top-3 rounded-full bg-black/60 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-sm">
                                        {product.tag}
                                    </span>
                                </div>

                                <div className="flex flex-1 flex-col p-4">
                                    <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#243d32] dark:text-[#7cc49b]">
                                        {product.category}
                                    </span>

                                    <h3 className="mt-1 line-clamp-1 font-serif text-xl font-medium text-ink">
                                        {product.name}
                                    </h3>

                                    <p className="mt-1.5 line-clamp-2 flex-1 text-xs leading-relaxed text-ink/75">
                                        {product.description}
                                    </p>

                                    <div className="mt-3 flex flex-wrap gap-1.5">
                                        {product.dietaryTags.slice(0, 2).map((tag) => (
                                            <span
                                                key={tag}
                                                className="inline-flex items-center gap-1 rounded-full border border-border/70 bg-bg px-2 py-0.5 text-[10px] font-medium text-ink/80 dark:border-white/10"
                                            >
                                                {tag.toLowerCase().includes("vegan") ||
                                                    tag.toLowerCase().includes("veg") ? (
                                                    <Leaf className="h-2.5 w-2.5 text-[#243d32] dark:text-[#7cc49b]" />
                                                ) : null}
                                                {tag}
                                            </span>
                                        ))}
                                    </div>

                                    <div className="mt-4 flex items-end justify-between gap-2 border-t border-border/70 pt-3 dark:border-white/10">
                                        <div>
                                            <p className="text-sm font-semibold text-ink">
                                                {product.price}
                                            </p>
                                            <p className="mt-0.5 flex items-center gap-1 text-[11px] text-ink/65">
                                                <Users className="h-3 w-3" />
                                                <span>{product.serves}</span>
                                            </p>
                                        </div>

                                        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#243d32] px-3 py-1.5 text-[11px] font-semibold text-white transition group-hover:bg-[#1a2e25] dark:bg-[#315946] dark:group-hover:bg-[#3d6f57]">
                                            <span>View</span>
                                            <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        </motion.article>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}