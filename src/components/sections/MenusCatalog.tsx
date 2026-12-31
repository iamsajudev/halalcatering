"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { ArrowRight, ArrowUpRight, Leaf, Search, Sparkles, Users, X } from "lucide-react";
import {
    CATERING_PRODUCTS,
    MENU_CATEGORIES,
    type CateringProduct,
    type MenuCategory,
    type MenuCategorySlug,
} from "@/data/menus";
import { cn } from "@/lib/cn";

type FilterKey = "all" | MenuCategorySlug;

interface MenusCatalogProps {
    categories?: MenuCategory[];
    products?: CateringProduct[];
}

export function MenusCatalog({
    categories = MENU_CATEGORIES,
    products = CATERING_PRODUCTS,
}: MenusCatalogProps) {
    const searchParams = useSearchParams();
    const initialQuery = searchParams.get("q") ?? "";

    const [activeFilter, setActiveFilter] = useState<FilterKey>("all");
    const [searchState, setSearchState] = useState({
        sourceQuery: initialQuery,
        value: initialQuery,
    });
    const searchTerm =
        searchState.sourceQuery === initialQuery
            ? searchState.value
            : initialQuery;
    const setSearchTerm = (value: string) => {
        setSearchState({ sourceQuery: initialQuery, value });
    };

    useEffect(() => {
        const syncFromHash = () => {
            const hash = window.location.hash.replace("#", "") as MenuCategorySlug;
            if (categories.some((cat) => cat.slug === hash)) {
                setActiveFilter(hash);
            }
        };

        syncFromHash();
        window.addEventListener("hashchange", syncFromHash);
        return () => window.removeEventListener("hashchange", syncFromHash);
    }, [categories]);

    const visibleCategories = useMemo(() => {
        if (activeFilter === "all") return categories;
        return categories.filter((category) => category.slug === activeFilter);
    }, [activeFilter, categories]);

    const filteredProducts = useMemo(() => {
        const q = searchTerm.trim().toLowerCase();
        return products.filter((product) => {
            const matchesCategory =
                activeFilter === "all" || product.categorySlug === activeFilter;
            if (!matchesCategory) return false;
            if (!q) return true;
            return (
                product.name.toLowerCase().includes(q) ||
                product.description.toLowerCase().includes(q) ||
                product.category.toLowerCase().includes(q) ||
                product.course.toLowerCase().includes(q) ||
                product.dietaryTags.some((tag) => tag.toLowerCase().includes(q))
            );
        });
    }, [activeFilter, products, searchTerm]);

    return (
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
            {/* Filter & Search Bar */}
            <div className="flex flex-col gap-4 rounded-3xl border border-border/70 bg-surface/75 p-4 backdrop-blur-md dark:border-white/10 dark:bg-white/[0.03] lg:flex-row lg:items-center lg:justify-between">
                <div className="flex flex-wrap items-center gap-2">
                    <button
                        type="button"
                        onClick={() => {
                            setActiveFilter("all");
                            window.history.replaceState(null, "", "/menus");
                        }}
                        className={cn(
                            "rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition",
                            activeFilter === "all"
                                ? "bg-[#243d32] text-[#f4f7f5] shadow-sm dark:bg-[#315946]"
                                : "border border-border/70 bg-bg/70 text-ink/75 hover:text-ink dark:border-white/10"
                        )}
                    >
                        All Categories
                    </button>

                    {categories.map((category) => {
                        const isSelected = activeFilter === category.slug;
                        return (
                            <button
                                key={category.id}
                                type="button"
                                onClick={() => {
                                    setActiveFilter(category.slug);
                                    window.history.replaceState(null, "", `/menus#${category.slug}`);
                                }}
                                className={cn(
                                    "rounded-full px-3.5 py-2 text-xs font-semibold tracking-[0.06em] transition",
                                    isSelected
                                        ? "bg-[#243d32] text-[#f4f7f5] shadow-sm dark:bg-[#315946]"
                                        : "border border-border/70 bg-bg/70 text-ink/75 hover:text-ink dark:border-white/10"
                                )}
                            >
                                {category.title}
                            </button>
                        );
                    })}
                </div>

                <div className="relative w-full shrink-0 lg:w-72">
                    <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
                    <input
                        type="search"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        placeholder="Filter dishes, halal, vegan..."
                        className="w-full rounded-full border border-border/80 bg-bg py-2 pl-10 pr-9 text-sm text-ink placeholder:text-ink-muted focus:border-[#243d32] focus:outline-none dark:border-white/10"
                    />
                    {searchTerm && (
                        <button
                            type="button"
                            onClick={() => setSearchTerm("")}
                            aria-label="Clear menu filter"
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-muted hover:text-ink"
                        >
                            <X className="h-3.5 w-3.5" />
                        </button>
                    )}
                </div>
            </div>

            {/* Category Sections */}
            <div className="mt-12 space-y-10">
                {visibleCategories.map((category) => {
                    const sectionProducts = filteredProducts.filter(
                        (product) => product.categorySlug === category.slug
                    );

                    return (
                        <section
                            key={category.id}
                            id={category.slug}
                            className="scroll-mt-32 rounded-3xl border border-border/70 bg-surface/60 p-6 dark:border-white/10 dark:bg-white/[0.02] lg:p-8"
                        >
                            <div className="grid items-center gap-8 lg:grid-cols-12">
                                <div className="space-y-4 lg:col-span-7">
                                    <div className="flex flex-wrap items-center gap-2.5">
                                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#243d32]/20 bg-[#243d32]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#243d32] dark:border-[#7cc49b]/25 dark:bg-[#7cc49b]/12 dark:text-[#bfe7cf]">
                                            <Sparkles className="h-3 w-3" />
                                            Category {category.index}
                                        </span>
                                        <span className="text-xs text-ink-muted">
                                            {category.itemCountLabel}
                                        </span>
                                    </div>

                                    <h2 className="font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl">
                                        {category.title}
                                    </h2>
                                    <p className="max-w-2xl text-sm leading-relaxed text-ink/80 sm:text-base">
                                        {category.description}
                                    </p>

                                    <div className="flex flex-wrap items-center gap-3 pt-1">
                                        <Link
                                            href={category.href}
                                            className="group inline-flex items-center gap-1.5 rounded-full bg-[#243d32] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#f4f7f5] transition hover:bg-[#1a2e25] dark:bg-[#315946]"
                                        >
                                            <span>Open Category Page</span>
                                            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                                        </Link>
                                        <Link
                                            href="/#proposal"
                                            className="inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-bg px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-ink transition hover:border-[#243d32]/40 dark:border-white/10"
                                        >
                                            <span>Request Proposal</span>
                                        </Link>
                                    </div>
                                </div>

                                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-border/60 dark:border-white/10 lg:col-span-5">
                                    <Image
                                        src={category.image}
                                        alt={category.title}
                                        fill
                                        sizes="(max-width: 1024px) 100vw, 40vw"
                                        className="object-cover"
                                    />
                                </div>
                            </div>

                            {/* Category Products Grid */}
                            <div className="mt-8 grid gap-4 border-t border-border/60 pt-6 dark:border-white/10 sm:grid-cols-2 lg:grid-cols-3">
                                {sectionProducts.length > 0 ? (
                                    sectionProducts.map((product) => (
                                        <Link
                                            key={product.id}
                                            href={`/products/${product.slug}`}
                                            className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-border/60 bg-bg/85 transition hover:border-[#243d32]/45 dark:border-white/10 dark:bg-[#121614]"
                                        >
                                            <div>
                                                <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface">
                                                    <Image
                                                        src={product.image}
                                                        alt={product.name}
                                                        fill
                                                        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                                                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                                                    />
                                                    {product.tag && (
                                                        <span className="absolute left-3 top-3 rounded-full bg-black/60 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-sm">
                                                            {product.tag}
                                                        </span>
                                                    )}
                                                </div>

                                                <div className="p-5">
                                                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#243d32] dark:text-[#7cc49b]">
                                                        {product.course}
                                                    </p>
                                                    <h3 className="mt-1.5 font-serif text-xl font-medium text-ink">
                                                        {product.name}
                                                    </h3>
                                                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink/75">
                                                        {product.description}
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="space-y-3 border-t border-border/60 px-5 py-4 dark:border-white/10">
                                                <div className="flex flex-wrap gap-1.5">
                                                    {product.dietaryTags.map((tag) => (
                                                        <span
                                                            key={tag}
                                                            className="inline-flex items-center gap-1 rounded-full border border-border/70 bg-surface px-2.5 py-0.5 text-[11px] text-ink/75 dark:border-white/10"
                                                        >
                                                            {tag.toLowerCase().includes("vegan") ||
                                                                tag.toLowerCase().includes("veg") ? (
                                                                <Leaf className="h-2.5 w-2.5 text-[#243d32] dark:text-[#7cc49b]" />
                                                            ) : null}
                                                            {tag}
                                                        </span>
                                                    ))}
                                                </div>

                                                <div className="flex items-center justify-between">
                                                    <div>
                                                        <p className="text-sm font-semibold text-ink">
                                                            {product.price}
                                                        </p>
                                                        <p className="flex items-center gap-1 text-[11px] text-ink/65">
                                                            <Users className="h-3 w-3" />
                                                            <span>{product.serves}</span>
                                                        </p>
                                                    </div>
                                                    <span className="inline-flex items-center gap-1 rounded-full bg-[#243d32] px-3 py-1.5 text-[11px] font-semibold text-white transition group-hover:bg-[#1a2e25] dark:bg-[#315946]">
                                                        <span>View</span>
                                                        <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                                                    </span>
                                                </div>
                                            </div>
                                        </Link>
                                    ))
                                ) : (
                                    <div className="col-span-full flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-border/70 py-8 text-center dark:border-white/10">
                                        <p className="text-sm text-ink-muted">
                                            {searchTerm
                                                ? `No products match "${searchTerm}" in ${category.title}.`
                                                : `No products added under ${category.title} yet.`}
                                        </p>
                                        <Link
                                            href={category.href}
                                            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#243d32] hover:underline dark:text-[#7cc49b]"
                                        >
                                            <span>View {category.title} page</span>
                                            <ArrowUpRight className="h-3.5 w-3.5" />
                                        </Link>
                                    </div>
                                )}
                            </div>
                        </section>
                    );
                })}
            </div>
        </div>
    );
}