"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import {
  ArrowUpRight,
  Calendar,
  Check,
  MapPin,
  Sparkles,
  Users,
} from "lucide-react";
import { MENU_CATEGORIES } from "@/data/menus";
import { SERVICE_PACKAGES } from "@/data/services";
import { cn } from "@/lib/cn";

export type EventFormat = "all" | "private" | "corporate" | "celebrations";

export interface EventExperience {
  id: string;
  slug: string;
  format: Exclude<EventFormat, "all">;
  eyebrow: string;
  title: string;
  subtitle: string;
  guests: string;
  startingAt: string;
  setting: string;
  image: string;
  imageAlt: string;
  highlights: string[];
  recommendedCategorySlug: string;
  serviceHref: string;
}

const DEFAULT_EVENT_EXPERIENCES: EventExperience[] = [
  {
    id: "evt-weddings",
    slug: "nikah-and-wedding-banquets",
    format: "celebrations",
    eyebrow: "Weddings & Nikah",
    title: "Nikah & Wedding Banquets",
    subtitle:
      "Multi-course Halal receptions, live carving stations, grazing boards, and attentive floor service.",
    guests: "60 – 350 guests",
    startingAt: "From $95 / guest",
    setting: "Ballrooms, estates & gardens",
    image: "/images/category/Party-Platters.jpg",
    imageAlt: "Wedding banquet platters and reception spread",
    highlights: [
      "Custom Halal tasting & menu pairing",
      "Dedicated captains, servers & buffet styling",
      "Dietary-labeled trays for every guest",
    ],
    recommendedCategorySlug: "party-platters",
    serviceHref: "/services/weddings",
  },
  {
    id: "evt-corporate",
    slug: "executive-summits-and-lunches",
    format: "corporate",
    eyebrow: "Corporate Hospitality",
    title: "Executive Summits & Team Lunches",
    subtitle:
      "Punctual morning boxes, hot Mediterranean trays, and boardroom refreshments built for busy schedules.",
    guests: "12 – 180 guests",
    startingAt: "From $24 / guest",
    setting: "Offices, studios & hotels",
    image: "/images/category/Lunch-Menu.jpg",
    imageAlt: "Executive corporate lunch catering spread",
    highlights: [
      "On-time setup before your first session",
      "Individual boxes & family-style platters",
      "Vegetarian, vegan & allergen-clear options",
    ],
    recommendedCategorySlug: "lunch",
    serviceHref: "/services/private-dinners",
  },
  {
    id: "evt-private-dining",
    slug: "intimate-private-dinners",
    format: "private",
    eyebrow: "Private Dining",
    title: "Intimate Chef-Hosted Dinners",
    subtitle:
      "Candlelit table progressions, hearth-roasted mains, and bespoke pairings in your home or gallery.",
    guests: "6 – 24 guests",
    startingAt: "From $135 / guest",
    setting: "Residences, lofts & courtyards",
    image: "/images/category/Themed-Menus.jpg",
    imageAlt: "Intimate private dinner table setup",
    highlights: [
      "Menu tailored to your guest list",
      "Plated or communal sharing presentation",
      "Optional table styling & cleanup",
    ],
    recommendedCategorySlug: "themed-menus",
    serviceHref: "/services/chefs-table",
  },
  {
    id: "evt-iftar-galas",
    slug: "iftar-and-community-galas",
    format: "celebrations",
    eyebrow: "Seasonal Gatherings",
    title: "Iftar, Eid & Community Galas",
    subtitle:
      "Generous heritage spreads, dates & botanical coolers, warm mains, and pistachio sweets.",
    guests: "30 – 300 guests",
    startingAt: "From $68 / guest",
    setting: "Centers, venues & courtyards",
    image: "/images/category/Desserts.jpg",
    imageAlt: "Festive dessert and celebration spread",
    highlights: [
      "Pre-sunset staging & synchronized service",
      "Large-format chafing & beverage stations",
      "Scalable portions for multi-generational tables",
    ],
    recommendedCategorySlug: "desserts",
    serviceHref: "/services/private-dinners",
  },
];

const FILTER_TABS: { id: EventFormat; label: string }[] = [
  { id: "all", label: "All Events" },
  { id: "celebrations", label: "Weddings & Galas" },
  { id: "corporate", label: "Corporate" },
  { id: "private", label: "Private Dining" },
];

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

interface EventsSectionProps {
  events?: EventExperience[];
  categories?: typeof MENU_CATEGORIES;
  packages?: typeof SERVICE_PACKAGES;
  className?: string;
}

export function EventsSection({
  events = DEFAULT_EVENT_EXPERIENCES,
  categories = MENU_CATEGORIES,
  packages = SERVICE_PACKAGES,
  className,
}: EventsSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [selectedFormat, setSelectedFormat] = useState<EventFormat>("all");

  const filteredEvents = useMemo(() => {
    if (selectedFormat === "all") return events;
    return events.filter((evt) => evt.format === selectedFormat);
  }, [events, selectedFormat]);

  const featuredCategories = categories.slice(0, 6);

  return (
    <section
      className={cn(
        "mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20",
        className
      )}
    >
      {/* Top Filter & Booking Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border/70 pb-6 dark:border-white/10">
        <div className="flex flex-wrap gap-2">
          {FILTER_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSelectedFormat(tab.id)}
              className={cn(
                "rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition",
                selectedFormat === tab.id
                  ? "border-[#243d32] bg-[#243d32] text-white dark:border-[#7cc49b] dark:bg-[#315946]"
                  : "border-border/70 bg-surface/60 text-ink/75 hover:text-ink dark:border-white/10"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <Link
          href="/contact"
          className="group inline-flex items-center gap-1.5 rounded-full bg-[#243d32] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#f4f7f5] transition hover:bg-[#1a2e25] dark:bg-[#315946]"
        >
          <Calendar className="h-3.5 w-3.5" />
          <span>Plan Your Event</span>
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>

      {/* Event Cards */}
      <motion.div
        key={selectedFormat}
        variants={gridVariants}
        initial="hidden"
        animate="show"
        className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2"
      >
        {filteredEvents.map((event) => (
          <motion.article
            key={event.id}
            variants={cardVariants}
            whileHover={prefersReducedMotion ? undefined : { y: -4 }}
            transition={{ duration: 0.28, ease: easeCurve }}
            className="group flex flex-col overflow-hidden rounded-3xl border border-border/70 bg-surface/70 transition hover:border-[#243d32]/45 dark:border-white/10 dark:bg-[#121614]"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface">
              <Image
                src={event.image}
                alt={event.imageAlt}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <span className="absolute left-4 top-4 rounded-full bg-black/60 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-sm">
                {event.eyebrow}
              </span>
            </div>

            <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-ink/70">
                  <span className="inline-flex items-center gap-1.5">
                    <Users className="h-3.5 w-3.5 text-[#243d32] dark:text-[#7cc49b]" />
                    {event.guests}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-[#243d32] dark:text-[#7cc49b]" />
                    {event.setting}
                  </span>
                </div>

                <h2 className="mt-3 font-serif text-2xl font-medium text-ink sm:text-3xl">
                  {event.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink/80">
                  {event.subtitle}
                </p>

                <ul className="mt-4 space-y-2 text-sm text-ink/85">
                  {event.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#243d32] dark:text-[#7cc49b]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border/70 pt-4 dark:border-white/10">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                    Estimate
                  </p>
                  <p className="font-serif text-xl font-medium text-ink">
                    {event.startingAt}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  <Link
                    href={`/menus/${event.recommendedCategorySlug}`}
                    className="rounded-full border border-border/70 bg-bg px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-ink transition hover:border-[#243d32]/40 dark:border-white/10"
                  >
                    Sample Menu
                  </Link>
                  <Link
                    href={event.serviceHref}
                    className="inline-flex items-center gap-1 rounded-full bg-[#243d32] px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-white transition hover:bg-[#1a2e25] dark:bg-[#315946]"
                  >
                    <span>Service Format</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </motion.article>
        ))}
      </motion.div>

      {/* Service Packages Strip */}
      <div className="mt-16 border-t border-border/70 pt-10 dark:border-white/10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#243d32] dark:text-[#7cc49b]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>How We Serve</span>
            </p>
            <h2 className="mt-1 font-serif text-2xl font-medium text-ink sm:text-3xl">
              Hospitality formats
            </h2>
          </div>
          <Link
            href="/services"
            className="text-xs font-semibold uppercase tracking-[0.14em] text-[#243d32] hover:underline dark:text-[#7cc49b]"
          >
            All services
          </Link>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {packages.map((pkg) => (
            <Link
              key={pkg.slug}
              href={pkg.href ?? `/services/${pkg.slug}`}
              className="group flex items-center justify-between rounded-2xl border border-border/70 bg-surface/60 p-5 transition hover:border-[#243d32]/40 dark:border-white/10"
            >
              <div>
                <h3 className="font-serif text-xl font-medium text-ink">
                  {pkg.title}
                </h3>
                <p className="mt-1 text-xs text-ink/70">
                  {pkg.startingPrice} · {pkg.guestRange}
                </p>
              </div>
              <ArrowUpRight className="h-4 w-4 text-ink/60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink" />
            </Link>
          ))}
        </div>
      </div>

      {/* Category Menus */}
      <div className="mt-14 border-t border-border/70 pt-10 dark:border-white/10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-muted">
            Popular Menu Categories
          </p>
          <Link
            href="/menus"
            className="text-xs font-semibold text-[#243d32] hover:underline dark:text-[#7cc49b]"
          >
            Browse all 9 categories
          </Link>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featuredCategories.map((category) => (
            <Link
              key={category.id}
              href={category.href}
              className="group flex items-center justify-between rounded-2xl border border-border/70 bg-surface/60 p-5 transition hover:border-[#243d32]/40 dark:border-white/10"
            >
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#243d32] dark:text-[#7cc49b]">
                  {category.index}
                </p>
                <h3 className="mt-0.5 font-serif text-xl font-medium text-ink">
                  {category.title}
                </h3>
                <p className="mt-1 text-xs text-ink/70">
                  {category.itemCountLabel}
                </p>
              </div>
              <ArrowUpRight className="h-5 w-5 text-ink/60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}