"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { ArrowUpRight, Search, Sparkles, X } from "lucide-react";
import {
    MENU_COLLECTIONS,
    MENU_DISHES,
    type MenuCategoryId,
} from "@/data/menus";
import { cn } from "@/lib/cn";

type FilterKey = "all" | MenuCategoryId;

const FILTER_TABS: { key: FilterKey; label: string; hash?: string }[] = [
    { key: "all", label: "All Menus" },
    { key: "tasting", label: "Tasting Menus", hash: "#tasting" },
    { key: "sharing", label: "Sharing Tables", hash: "#sharing" },
    { key: "dietary", label: "Dietary & Halal", hash: "#dietary" },
];

export function MenusCatalog() {
    const searchParams = useSearchParams();
    const initialQuery = searchParams.get("q") ?? "";

    const [activeFilter, setActiveFilter] = useState<FilterKey>("all");
    const [searchTerm, setSearchTerm] = useState(initialQuery);

    useEffect(() => {
        setSearchTerm(initialQuery);
    }, [initialQuery]);

    useEffect(() => {
        const syncFromHash = () => {
            const hash = window.location.hash.replace("#", "");
            if (hash === "tasting" || hash === "sharing" || hash === "dietary") {
                setActiveFilter(hash);
            }
        };

        syncFromHash();
        window.addEventListener("hashchange", syncFromHash);
        return () => window.removeEventListener("hashchange", syncFromHash);
    }, []);

    const visibleCollections = useMemo(() => {
        if (activeFilter === "all") return MENU_COLLECTIONS;
        return MENU_COLLECTIONS.filter((c) => c.id === activeFilter);
    }, [activeFilter]);

    const filteredDishes = useMemo(() => {
        const q = searchTerm.trim().toLowerCase();
        return MENU_DISHES.filter((dish) => {
            const matchesCategory =
                activeFilter === "all" || dish.category === activeFilter;
            if (!matchesCategory) return false;
            if (!q) return true;
            return (
                dish.name.toLowerCase().includes(q) ||
                dish.description.toLowerCase().includes(q) ||
                dish.course.toLowerCase().includes(q) ||
                dish.dietaryTags.some((tag) => tag.toLowerCase().includes(q))
            );
        });
    }, [activeFilter, searchTerm]);

    return (
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
            {/* Filter & Search Bar */}
            <div className="flex flex-col gap-4 rounded-3xl border border-border/70 bg-surface/75 p-4 backdrop-blur-md dark:border-white/10 dark:bg-white/[0.03] md:flex-row md:items-center md:justify-between">
                <div className="flex flex-wrap items-center gap-2">
                    {FILTER_TABS.map((tab) => {
                        const isSelected = activeFilter === tab.key;
                        return (
                            <button
                                key={tab.key}
                                type="button"
                                onClick={() => {
                                    setActiveFilter(tab.key);
                                    if (tab.hash) {
                                        window.history.replaceState(null, "", `/menus${tab.hash}`);
                                    } else {
                                        window.history.replaceState(null, "", "/menus");
                                    }
                                }}
                                className={cn(
                                    "rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition",
                                    isSelected
                                        ? "bg-[#243d32] text-[#f4f7f5] shadow-sm dark:bg-[#315946]"
                                        : "border border-border/70 bg-bg/70 text-ink/75 hover:text-ink dark:border-white/10"
                                )}
                            >
                                {tab.label}
                            </button>
                        );
                    })}
                </div>

                <div className="relative w-full md:w-72">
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

            {/* Collection Anchors */}
            <div className="mt-12 space-y-10">
                {visibleCollections.map((col) => {
                    const sectionDishes = filteredDishes.filter(
                        (d) => d.category === col.id
                    );

                    return (
                        <section
                            key={col.id}
                            id={col.id}
                            className="scroll-mt-32 rounded-3xl border border-border/70 bg-surface/60 p-6 dark:border-white/10 dark:bg-white/[0.02] lg:p-8"
                        >
                            <div className="grid items-center gap-8 lg:grid-cols-12">
                                <div className="space-y-4 lg:col-span-7">
                                    <div className="flex flex-wrap items-center gap-2.5">
                                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#243d32]/20 bg-[#243d32]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#243d32] dark:border-[#7cc49b]/25 dark:bg-[#7cc49b]/12 dark:text-[#bfe7cf]">
                                            <Sparkles className="h-3 w-3" />
                                            {col.eyebrow}
                                        </span>
                                        <span className="text-xs text-ink-muted">
                                            {col.minimumGuests}
                                        </span>
                                    </div>

                                    <h2 className="font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl">
                                        {col.title}
                                    </h2>
                                    <p className="max-w-2xl text-sm leading-relaxed text-ink/80 sm:text-base">
                                        {col.subtitle}
                                    </p>

                                    <div className="flex flex-wrap items-center gap-4 pt-1">
                                        <span className="font-serif text-xl font-medium text-ink">
                                            {col.pricePerGuest}
                                        </span>
                                        <Link
                                            href="/#proposal"
                                            className="group inline-flex items-center gap-1.5 rounded-full bg-[#243d32] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#f4f7f5] transition hover:bg-[#1a2e25] dark:bg-[#315946]"
                                        >
                                            <span>Request Tasting</span>
                                            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                                        </Link>
                                    </div>
                                </div>

                                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-border/60 dark:border-white/10 lg:col-span-5">
                                    <Image
                                        src={col.imageSrc}
                                        alt={col.imageAlt}
                                        fill
                                        sizes="(max-width: 1024px) 100vw, 40vw"
                                        className="object-cover"
                                    />
                                </div>
                            </div>

                            {/* Dishes */}
                            <div className="mt-8 grid gap-4 border-t border-border/60 pt-6 dark:border-white/10 md:grid-cols-3">
                                {sectionDishes.length > 0 ? (
                                    sectionDishes.map((dish) => (
                                        <article
                                            key={dish.id}
                                            className="flex flex-col justify-between rounded-2xl border border-border/60 bg-bg/80 p-5 dark:border-white/10 dark:bg-[#121614]"
                                        >
                                            <div>
                                                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#243d32] dark:text-[#7cc49b]">
                                                    {dish.course}
                                                </p>
                                                <h3 className="mt-1.5 font-serif text-xl font-medium text-ink">
                                                    {dish.name}
                                                </h3>
                                                <p className="mt-2 text-sm leading-relaxed text-ink/75">
                                                    {dish.description}
                                                </p>
                                            </div>

                                            <div className="mt-4 flex flex-wrap gap-1.5">
                                                {dish.dietaryTags.map((tag) => (
                                                    <span
                                                        key={tag}
                                                        className="rounded-full border border-border/70 bg-surface px-2.5 py-0.5 text-[11px] text-ink/75 dark:border-white/10"
                                                    >
                                                        {tag}
                                                    </span>
                                                ))}
                                            </div>
                                        </article>
                                    ))
                                ) : (
                                    <p className="col-span-full py-6 text-center text-sm text-ink-muted">
                                        No dishes match &ldquo;{searchTerm}&rdquo; in this collection.
                                    </p>
                                )}
                            </div>
                        </section>
                    );
                })}
            </div>
        </div>
    );
}