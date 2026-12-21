import Link from "next/link";
import {
    ArrowUpRight,
    Calendar,
    Check,
    FileText,
    Lock,
} from "lucide-react";
import {
    PRIVACY_HIGHLIGHTS,
    PRIVACY_POLICY_META,
    PRIVACY_POLICY_SECTIONS,
    type PrivacyPolicySectionItem,
} from "@/data/privacy-policy";
import { cn } from "@/lib/cn";

interface PrivacyPolicySectionProps {
    sections?: readonly PrivacyPolicySectionItem[];
    className?: string;
}

export function PrivacyPolicySection({
    sections = PRIVACY_POLICY_SECTIONS,
    className,
}: PrivacyPolicySectionProps) {
    return (
        <section
            aria-labelledby="privacy-policy-heading"
            className={cn(
                "mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20",
                className
            )}
        >
            {/* Top Summary Strip */}
            <div className="grid gap-4 md:grid-cols-3">
                {PRIVACY_HIGHLIGHTS.map((card) => (
                    <div
                        key={card.label}
                        className="rounded-2xl border border-border/70 bg-surface/70 p-5 dark:border-white/10 dark:bg-[#121614]"
                    >
                        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#243d32] dark:text-[#7cc49b]">
                            {card.label}
                        </p>
                        <p className="mt-1.5 font-serif text-2xl font-medium text-ink">
                            {card.value}
                        </p>
                        <p className="mt-1.5 text-sm leading-relaxed text-ink/75">
                            {card.note}
                        </p>
                    </div>
                ))}
            </div>

            {/* Main Layout */}
            <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
                {/* Sticky Table of Contents & Controls */}
                <aside className="space-y-6 rounded-3xl border border-border/70 bg-surface/70 p-6 dark:border-white/10 dark:bg-[#121614] lg:sticky lg:top-28 lg:col-span-4">
                    <div className="flex items-center justify-between gap-2 border-b border-border/60 pb-4 dark:border-white/10">
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-ink">
                            <FileText className="h-3.5 w-3.5 text-[#243d32] dark:text-[#7cc49b]" />
                            Contents
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs text-ink/65">
                            <Calendar className="h-3.5 w-3.5" />
                            {PRIVACY_POLICY_META.effectiveDate}
                        </span>
                    </div>

                    <nav aria-label="Privacy policy sections" className="space-y-1.5">
                        {sections.map((section) => (
                            <a
                                key={section.id}
                                href={`#${section.id}`}
                                className="group flex items-baseline gap-3 rounded-xl px-3 py-2 text-sm text-ink/80 transition hover:bg-bg/80 hover:text-ink dark:hover:bg-white/[0.04]"
                            >
                                <span className="font-mono text-xs text-[#243d32] dark:text-[#7cc49b]">
                                    {section.number}
                                </span>
                                <span className="line-clamp-1">{section.title}</span>
                            </a>
                        ))}
                    </nav>

                    <div className="rounded-2xl border border-[#243d32]/20 bg-[#243d32]/8 p-4 dark:border-[#7cc49b]/20 dark:bg-[#7cc49b]/8">
                        <div className="flex items-start gap-2.5">
                            <Lock className="mt-0.5 h-4 w-4 shrink-0 text-[#243d32] dark:text-[#7cc49b]" />
                            <p className="text-xs leading-relaxed text-ink/80">
                                Avoid sending payment card numbers or sensitive government IDs in
                                open inquiry forms.
                            </p>
                        </div>
                    </div>

                    <div className="flex flex-col gap-2.5">
                        <Link
                            href={PRIVACY_POLICY_META.contactHref}
                            className="group inline-flex items-center justify-center gap-1.5 rounded-full bg-[#243d32] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#f4f7f5] transition hover:bg-[#1a2e25] dark:bg-[#315946]"
                        >
                            <span>{PRIVACY_POLICY_META.contactLabel}</span>
                            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </Link>
                        <Link
                            href="/refund-policy"
                            className="inline-flex items-center justify-center rounded-full border border-border/70 bg-bg/70 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-ink transition hover:border-[#243d32]/40 dark:border-white/10"
                        >
                            View Refund Policy
                        </Link>
                    </div>
                </aside>

                {/* Clauses */}
                <div className="space-y-6 lg:col-span-8">
                    <h2 id="privacy-policy-heading" className="sr-only">
                        Privacy Policy Clauses
                    </h2>

                    {sections.map((section) => (
                        <article
                            key={section.id}
                            id={section.id}
                            className="scroll-mt-28 rounded-3xl border border-border/70 bg-surface/70 p-6 dark:border-white/10 dark:bg-[#121614] sm:p-8"
                        >
                            <div className="flex items-center gap-3">
                                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#243d32]/25 bg-[#243d32]/10 font-mono text-xs font-semibold text-[#243d32] dark:border-[#7cc49b]/30 dark:bg-[#7cc49b]/12 dark:text-[#bfe7cf]">
                                    {section.number}
                                </span>
                                <h3 className="font-serif text-2xl font-medium tracking-tight text-ink sm:text-3xl">
                                    {section.title}
                                </h3>
                            </div>

                            <p className="mt-4 text-sm leading-relaxed text-ink/85 sm:text-base">
                                {section.summary}
                            </p>

                            <ul className="mt-5 space-y-3 border-t border-border/60 pt-5 text-sm leading-relaxed text-ink/80 dark:border-white/10">
                                {section.points.map((point) => (
                                    <li key={point} className="flex items-start gap-2.5">
                                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#243d32] dark:text-[#7cc49b]" />
                                        <span>{point}</span>
                                    </li>
                                ))}
                            </ul>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}