import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check, Sparkles, Users } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { EveningCtaBanner } from "@/components/sections/EveningCtaBanner";
import {
    SERVICE_PACKAGES,
    getServicePackageBySlug,
} from "@/data/services";

interface ServiceSlugPageProps {
    params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
    return SERVICE_PACKAGES.map((pkg) => ({ slug: pkg.slug }));
}

export default async function ServiceSlugPage({ params }: ServiceSlugPageProps) {
    const { slug } = await params;
    const service = getServicePackageBySlug(slug);

    if (!service) {
        notFound();
    }

    const otherServices = SERVICE_PACKAGES.filter(
        (item) => item.slug !== service.slug
    );

    return (
        <div className="bg-bg text-ink">
            <PageHeader
                eyebrow={service.eyebrow}
                title={service.title}
                subtitle={service.subtitle}
                breadcrumbs={[
                    { label: "Home", href: "/" },
                    { label: "Services", href: "/services" },
                    { label: service.title },
                ]}
                imageSrc={service.imageSrc}
                imageAlt={service.imageAlt}
            />

            <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border/70 pb-6 dark:border-white/10">
                    <div className="flex flex-wrap items-center gap-3">
                        <Link
                            href="/services"
                            className="inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-surface px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-ink/80 transition hover:text-ink dark:border-white/10"
                        >
                            <ArrowLeft className="h-3.5 w-3.5" />
                            <span>All Services</span>
                        </Link>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-surface/60 px-3.5 py-2 text-xs text-ink/75 dark:border-white/10">
                            <Users className="h-3.5 w-3.5" />
                            {service.guestRange}
                        </span>
                    </div>

                    <div className="flex items-center gap-4">
                        <span className="font-serif text-2xl font-medium text-ink">
                            {service.startingPrice}
                        </span>
                        <Link
                            href={service.ctaHref}
                            className="group inline-flex items-center gap-1.5 rounded-full bg-[#243d32] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#f4f7f5] transition hover:bg-[#1a2e25] dark:bg-[#315946]"
                        >
                            <span>{service.ctaLabel}</span>
                            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </Link>
                    </div>
                </div>

                <div className="mt-10 grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-border/70 bg-surface dark:border-white/10 lg:col-span-6">
                        <Image
                            src={service.imageSrc}
                            alt={service.imageAlt}
                            fill
                            sizes="(max-width: 1024px) 100vw, 50vw"
                            className="object-cover"
                        />
                    </div>

                    <div className="space-y-6 lg:col-span-6">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#243d32]/20 bg-[#243d32]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#243d32] dark:border-[#7cc49b]/25 dark:bg-[#7cc49b]/12 dark:text-[#bfe7cf]">
                            <Sparkles className="h-3 w-3" />
                            {service.eyebrow}
                        </span>

                        <h2 className="font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl">
                            {service.title}
                        </h2>
                        <p className="text-sm leading-relaxed text-ink/80 sm:text-base">
                            {service.subtitle}
                        </p>

                        <div className="grid gap-6 rounded-2xl border border-border/70 bg-surface/70 p-5 dark:border-white/10 dark:bg-white/[0.03] sm:grid-cols-2">
                            <div>
                                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                                    Highlights
                                </p>
                                <ul className="mt-3 space-y-2.5 text-sm text-ink/85">
                                    {service.highlights.map((item) => (
                                        <li key={item} className="flex items-start gap-2">
                                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#243d32] dark:text-[#7cc49b]" />
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div>
                                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                                    Included
                                </p>
                                <ul className="mt-3 space-y-2 text-sm text-ink/75">
                                    {service.included.map((item) => (
                                        <li
                                            key={item}
                                            className="rounded-xl border border-border/60 bg-bg/70 px-3 py-2 dark:border-white/10"
                                        >
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-14 border-t border-border/70 pt-10 dark:border-white/10">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-muted">
                        Other Hospitality Formats
                    </p>
                    <div className="mt-4 grid gap-4 sm:grid-cols-2">
                        {otherServices.map((other) => (
                            <Link
                                key={other.slug}
                                href={`/services/${other.slug}`}
                                className="group flex items-center justify-between rounded-2xl border border-border/70 bg-surface/60 p-5 transition hover:border-[#243d32]/40 dark:border-white/10"
                            >
                                <div>
                                    <h3 className="font-serif text-2xl font-medium text-ink">
                                        {other.title}
                                    </h3>
                                    <p className="mt-1 text-sm text-ink/70">
                                        {other.startingPrice}
                                    </p>
                                </div>
                                <ArrowUpRight className="h-5 w-5 text-ink/60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink" />
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            <EveningCtaBanner />
        </div>
    );
}