"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import {
    FAQ_CATEGORIES,
    type FaqCategory,
    type FaqItem,
} from "@/data/faq";
import { cn } from "@/lib/cn";

const easeCurve = [0.22, 1, 0.36, 1] as const;

interface FaqAccordionProps {
    items: readonly FaqItem[];
    className?: string;
}

export function FaqAccordion({ items, className }: FaqAccordionProps) {
    const prefersReducedMotion = useReducedMotion();
    const [activeCategory, setActiveCategory] = useState<"All" | FaqCategory>(
        "All"
    );
    const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

    const visibleItems = useMemo(() => {
        if (activeCategory === "All") return items;
        return items.filter((item) => item.category === activeCategory);
    }, [items, activeCategory]);

    const handleCategoryChange = (category: "All" | FaqCategory) => {
        setActiveCategory(category);
        const nextList =
            category === "All"
                ? items
                : items.filter((item) => item.category === category);
        setOpenId(nextList[0]?.id ?? null);
    };

    return (
        <div className={cn("space-y-8", className)}>
            {/* Category Filter Pills */}
            <div
                role="tablist"
                aria-label="FAQ categories"
                className="flex flex-wrap gap-2"
            >
                {(["All", ...FAQ_CATEGORIES] as const).map((category) => {
                    const isActive = activeCategory === category;
                    return (
                        <button
                            key={category}
                            type="button"
                            role="tab"
                            aria-selected={isActive}
                            onClick={() => handleCategoryChange(category)}
                            className={cn(
                                "rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#243d32] focus-visible:ring-offset-2",
                                isActive
                                    ? "border-[#243d32] bg-[#243d32] text-[#f4f7f5] dark:border-[#7cc49b]/40 dark:bg-[#315946]"
                                    : "border-border/70 bg-surface/70 text-ink/75 hover:border-[#243d32]/40 hover:text-ink dark:border-white/10 dark:bg-[#141916]"
                            )}
                        >
                            {category}
                        </button>
                    );
                })}
            </div>

            {/* Accordion List */}
            <div className="space-y-3">
                {visibleItems.map((item) => {
                    const isOpen = openId === item.id;
                    const panelId = `faq-panel-${item.id}`;
                    const buttonId = `faq-trigger-${item.id}`;

                    return (
                        <div
                            key={item.id}
                            className="overflow-hidden rounded-2xl border border-border/70 bg-surface/70 transition-colors dark:border-white/10 dark:bg-[#121614]"
                        >
                            <button
                                id={buttonId}
                                type="button"
                                aria-expanded={isOpen}
                                aria-controls={panelId}
                                onClick={() => setOpenId(isOpen ? null : item.id)}
                                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#243d32]"
                            >
                                <div className="space-y-1">
                                    <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#243d32] dark:text-[#7cc49b]">
                                        {item.category}
                                    </span>
                                    <span className="block font-serif text-xl font-medium text-ink">
                                        {item.question}
                                    </span>
                                </div>
                                <ChevronDown
                                    className={cn(
                                        "h-5 w-5 shrink-0 text-ink/65 transition-transform duration-300",
                                        isOpen && "rotate-180 text-ink"
                                    )}
                                />
                            </button>

                            <AnimatePresence initial={false}>
                                {isOpen && (
                                    <motion.div
                                        id={panelId}
                                        role="region"
                                        aria-labelledby={buttonId}
                                        initial={
                                            prefersReducedMotion ? false : { height: 0, opacity: 0 }
                                        }
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={
                                            prefersReducedMotion
                                                ? { opacity: 0 }
                                                : { height: 0, opacity: 0 }
                                        }
                                        transition={{ duration: 0.28, ease: easeCurve }}
                                        className="overflow-hidden"
                                    >
                                        <div className="border-t border-border/60 px-6 pb-6 pt-4 text-sm leading-relaxed text-ink/80 dark:border-white/10 sm:text-base">
                                            {item.answer}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}