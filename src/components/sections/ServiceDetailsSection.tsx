import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import type { MenuCategory } from "@/data/menus";
import type { ServicePackage } from "@/data/services";
import { cn } from "@/lib/cn";

interface ServiceDetailsSectionProps {
  service: ServicePackage;
  otherServices: ServicePackage[];
  featuredCategories?: MenuCategory[];
  className?: string;
}

export function ServiceDetailsSection({
  service,
  otherServices,
  featuredCategories = [],
  className,
}: ServiceDetailsSectionProps) {
  const proposalHref =
    service.ctaHref && service.ctaHref.startsWith("/#")
      ? "/contact"
      : service.ctaHref || "/contact";

  return (
    <section
      className={cn(
        "mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20",
        className
      )}
    >
      {/* Top Bar */}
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
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#243d32]/20 bg-[#243d32]/10 px-3.5 py-2 text-xs font-medium text-[#243d32] dark:border-[#7cc49b]/25 dark:bg-[#7cc49b]/12 dark:text-[#bfe7cf]">
            <ShieldCheck className="h-3.5 w-3.5" />
            100% Halal Certified
          </span>
        </div>

        <div className="flex items-center gap-4">
          <span className="font-serif text-2xl font-medium text-ink">
            {service.startingPrice}
          </span>
          <Link
            href={proposalHref}
            className="group inline-flex items-center gap-1.5 rounded-full bg-[#243d32] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#f4f7f5] transition hover:bg-[#1a2e25] dark:bg-[#315946]"
          >
            <span>{service.ctaLabel}</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>

      {/* Main Service Details */}
      <div className="mt-10 grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-border/70 bg-surface dark:border-white/10 lg:col-span-6">
          <Image
            src={service.imageSrc}
            alt={service.imageAlt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        <div className="space-y-6 lg:col-span-6">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#243d32]/20 bg-[#243d32]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#243d32] dark:border-[#7cc49b]/25 dark:bg-[#7cc49b]/12 dark:text-[#bfe7cf]">
            <Sparkles className="h-3 w-3" />
            {service.eyebrow}
          </span>

          <div>
            <h2 className="font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl">
              {service.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink/80 sm:text-base">
              {service.subtitle}
            </p>
          </div>

          <div className="grid gap-4 rounded-2xl border border-border/70 bg-surface/70 p-5 dark:border-white/10 dark:bg-white/[0.03] sm:grid-cols-2">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                Starting Rate
              </p>
              <p className="mt-1 font-serif text-2xl font-medium text-ink">
                {service.startingPrice}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                Guest Capacity
              </p>
              <p className="mt-1 text-base font-medium text-ink">
                {service.guestRange}
              </p>
            </div>
          </div>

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

          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              href={proposalHref}
              className="inline-flex items-center gap-2 rounded-full bg-[#243d32] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#f4f7f5] transition hover:bg-[#1a2e25] dark:bg-[#315946]"
            >
              <span>{service.ctaLabel}</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              href="/menus"
              className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-surface px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-ink transition hover:border-[#243d32]/40 dark:border-white/10"
            >
              <span>Browse Menu Categories</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Pair With Menu Categories */}
      {featuredCategories.length > 0 && (
        <div className="mt-14 border-t border-border/70 pt-10 dark:border-white/10">
          <div className="flex items-end justify-between gap-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-muted">
              Pair With Menu Categories
            </p>
            <Link
              href="/menus"
              className="text-xs font-semibold text-[#243d32] hover:underline dark:text-[#7cc49b]"
            >
              View all categories
            </Link>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {featuredCategories.map((category) => (
              <Link
                key={category.id}
                href={category.href}
                className="group flex items-center justify-between rounded-2xl border border-border/70 bg-surface/60 p-4 transition hover:border-[#243d32]/40 dark:border-white/10"
              >
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#243d32] dark:text-[#7cc49b]">
                    {category.index}
                  </p>
                  <h3 className="mt-0.5 font-serif text-lg font-medium text-ink">
                    {category.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-ink/70">
                    {category.itemCountLabel}
                  </p>
                </div>
                <ArrowUpRight className="h-4 w-4 text-ink/60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink" />
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Other Hospitality Formats */}
      {otherServices.length > 0 && (
        <div className="mt-14 border-t border-border/70 pt-10 dark:border-white/10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-muted">
            Other Hospitality Formats
          </p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {otherServices.map((other) => (
              <Link
                key={other.slug}
                href={other.href ?? `/services/${other.slug}`}
                className="group flex items-center justify-between rounded-2xl border border-border/70 bg-surface/60 p-5 transition hover:border-[#243d32]/40 dark:border-white/10"
              >
                <div>
                  <h3 className="font-serif text-2xl font-medium text-ink">
                    {other.title}
                  </h3>
                  <p className="mt-1 text-sm text-ink/70">
                    {other.startingPrice} · {other.guestRange}
                  </p>
                </div>
                <ArrowUpRight className="h-5 w-5 text-ink/60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink" />
              </Link>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}