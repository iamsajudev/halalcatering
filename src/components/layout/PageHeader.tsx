"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/cn";

const easeCurve = [0.22, 1, 0.36, 1] as const;

export interface BreadcrumbItem {
    label: string;
    href?: string;
}

interface PageHeaderProps {
    eyebrow?: string;
    title: string;
    subtitle?: string;
    breadcrumbs: BreadcrumbItem[];
    imageSrc: string;
    imageAlt?: string;
    className?: string;
}

export function PageHeader({
    eyebrow,
    title,
    subtitle,
    breadcrumbs,
    imageSrc,
    imageAlt = "",
    className,
}: PageHeaderProps) {
    const prefersReducedMotion = useReducedMotion();

    return (
        <section
            className={cn(
                "relative w-full overflow-hidden border-b border-[#18221c]/10 bg-[#f6f5f0] text-white dark:border-white/10 dark:bg-[#0f1411]",
                className
            )}
        >
            {/* Background image */}
            <Image
                src={imageSrc}
                alt={imageAlt}
                fill
                sizes="100vw"
                priority
                className="object-cover object-center scale-[1.02] transition-transform duration-700"
            />

            {/* Editorial scrim: crisp contrast in both light and dark themes */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#121c16]/90 via-[#121c16]/72 to-[#121c16]/40 dark:from-[#0b0f0d]/92 dark:via-[#0b0f0d]/75 dark:to-[#0b0f0d]/45"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#f6f5f0]/30 via-transparent to-black/35 dark:from-[#131815]/75 dark:via-transparent dark:to-black/45"
            />

            {/* Subtle diagonal editorial rule */}
            <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-[0.05] dark:opacity-[0.07]"
                style={{
                    backgroundImage:
                        "repeating-linear-gradient(45deg, rgba(255,255,255,1) 0px, rgba(255,255,255,1) 1px, transparent 1px, transparent 16px)",
                }}
                animate={
                    prefersReducedMotion
                        ? undefined
                        : { backgroundPosition: ["0px 0px", "32px 32px"] }
                }
                transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
            />

            {/* Ambient forest/sage glow */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#7cc49b]/15 blur-3xl dark:bg-[#2d6a4f]/25"
            />

            {/* Content */}
            <div className="relative mx-auto flex min-h-[290px] max-w-7xl flex-col justify-end px-4 py-14 sm:min-h-[330px] sm:px-6 lg:min-h-[390px] lg:px-8">
                <div className="max-w-3xl">
                    {/* Breadcrumb + optional eyebrow */}
                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, ease: easeCurve }}
                        className="flex flex-wrap items-center gap-2.5"
                    >
                        <nav
                            aria-label="Breadcrumb"
                            className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-[#121c16]/65 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#e6efe9] backdrop-blur-md dark:border-white/12 dark:bg-white/[0.06]"
                        >
                            <motion.span
                                className="h-1.5 w-1.5 rounded-full bg-[#7cc49b]"
                                animate={
                                    prefersReducedMotion
                                        ? undefined
                                        : { opacity: [0.55, 1, 0.55], scale: [1, 1.25, 1] }
                                }
                                transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                            />
                            {breadcrumbs.map((crumb, idx) => (
                                <span key={crumb.label} className="inline-flex items-center gap-2">
                                    {crumb.href ? (
                                        <Link
                                            href={crumb.href}
                                            className="text-white/75 transition-colors hover:text-white"
                                        >
                                            {crumb.label}
                                        </Link>
                                    ) : (
                                        <span className="text-white">{crumb.label}</span>
                                    )}
                                    {idx < breadcrumbs.length - 1 && (
                                        <span aria-hidden="true" className="text-white/35">
                                            /
                                        </span>
                                    )}
                                </span>
                            ))}
                        </nav>

                        {eyebrow && (
                            <span className="rounded-full border border-[#7cc49b]/30 bg-[#243d32]/65 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#bfe7cf] backdrop-blur-md">
                                {eyebrow}
                            </span>
                        )}
                    </motion.div>

                    {/* Editorial Title */}
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1, ease: easeCurve }}
                        className="mt-5 font-serif text-4xl font-medium leading-[1.04] tracking-tight text-white sm:text-5xl lg:text-6xl"
                    >
                        {title}
                    </motion.h1>

                    {/* Subtitle */}
                    {subtitle && (
                        <motion.p
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.55, delay: 0.18, ease: easeCurve }}
                            className="mt-4 max-w-xl font-sans text-sm leading-relaxed text-white/80 sm:text-base"
                        >
                            {subtitle}
                        </motion.p>
                    )}
                </div>
            </div>

            {/* Bottom hairline accent */}
            <div
                aria-hidden="true"
                className="h-px w-full bg-gradient-to-r from-transparent via-[#7cc49b]/40 to-transparent"
            />
        </section>
    );
}