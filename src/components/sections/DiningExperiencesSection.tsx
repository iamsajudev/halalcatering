"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Cake, Palmtree, UtensilsCrossed } from "lucide-react";
import { cn } from "@/lib/cn";

const easeCurve = [0.22, 1, 0.36, 1] as const;

export interface DiningExperienceItem {
  id: string;
  index: string;
  title: string;
  description: string;
  badge: string;
  href: string;
  image: string;
  icon: "dinner" | "celebration" | "villa";
}

const DEFAULT_EXPERIENCES: DiningExperienceItem[] = [
  {
    id: "dinner-parties",
    index: "01",
    title: "Dinner Parties",
    description:
      "Intimate meals at home, cooked and served by your private chef.",
    badge: "2–24 guests",
    href: "/services#private-dinners",
    image: "/images/experiences/1.jpg",
    icon: "dinner",
  },
  {
    id: "celebrations",
    index: "02",
    title: "Celebrations",
    description:
      "Birthdays, anniversaries and special occasions, planned around the people you love.",
    badge: "From $95 per guest",
    href: "/services#event-catering",
    image: "/images/experiences/2.jpg",
    icon: "celebration",
  },
  {
    id: "holiday-villa-dining",
    index: "03",
    title: "Holiday & Villa Dining",
    description:
      "Chef-cooked meals for guests staying in private villas and holiday homes.",
    badge: "Islands & resorts",
    href: "/services#weddings",
    image: "/images/experiences/3.jpg",
    icon: "villa",
  },
];

function ExperienceIcon({ type }: { type: DiningExperienceItem["icon"] }) {
  switch (type) {
    case "celebration":
      return <Cake className="h-4 w-4" />;
    case "villa":
      return <Palmtree className="h-4 w-4" />;
    case "dinner":
    default:
      return <UtensilsCrossed className="h-4 w-4" />;
  }
}

interface DiningExperiencesSectionProps {
  items?: DiningExperienceItem[];
  className?: string;
}

export function DiningExperiencesSection({
  items = DEFAULT_EXPERIENCES,
  className,
}: DiningExperiencesSectionProps) {
  return (
    <section
      aria-labelledby="dining-experiences-heading"
      className={cn(
        "w-full bg-bg py-16 text-ink transition-colors duration-300 sm:py-20 lg:py-24",
        className
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.5, ease: easeCurve }}
          className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12"
        >
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5c6d63] dark:text-[#8fa397]">
              <span className="h-px w-6 bg-[#5c6d63]/60 dark:bg-[#8fa397]/60" />
              <span>Dining Experiences</span>
            </div>
            <h2
              id="dining-experiences-heading"
              className="mt-4 font-sans text-3xl font-semibold leading-[1.1] tracking-tight text-[#17211b] sm:text-4xl lg:text-[2.75rem] dark:text-[#f2f5f3]"
            >
              Every evening, cooked for
              <br className="hidden sm:block" /> the occasion
            </h2>
          </div>

          <div className="lg:col-span-5 lg:pb-1">
            <p className="max-w-md text-sm leading-relaxed text-[#54645b] sm:text-base dark:text-[#a6b2ab]">
              Choose the kind of evening you are planning. Every menu is written
              for your guests, your space and the season.
            </p>
          </div>
        </motion.div>

        {/* 3-Column Experience Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.08,
                ease: easeCurve,
              }}
              className="group relative aspect-[4/5] overflow-hidden rounded-2xl border border-[#18221c]/10 bg-[#141a16] shadow-sm dark:border-white/10"
            >
              <Link
                href={item.href}
                className="relative flex h-full w-full flex-col justify-between p-5 sm:p-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2d6a4f] focus-visible:ring-offset-2"
              >
                {/* Background Photo */}
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* Bottom Gradient Overlay for Text Legibility */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/15 transition-opacity duration-300 group-hover:from-black/90"
                />

                {/* Top Row: Icon + Pill Badge */}
                <div className="relative z-10 flex items-center justify-between gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/45 text-white backdrop-blur-sm transition-colors duration-200 group-hover:bg-[#243d32]">
                    <ExperienceIcon type={item.icon} />
                  </span>

                  <span className="rounded-full bg-[#f7f9f7]/95 px-3.5 py-1.5 text-[11px] font-semibold text-[#18221c] shadow-sm backdrop-blur-sm dark:bg-[#141816]/90 dark:text-[#eef3f0]">
                    {item.badge}
                  </span>
                </div>

                {/* Bottom Row: Number, Title, Description & Link */}
                <div className="relative z-10 text-white">
                  <span className="text-[11px] font-semibold tracking-[0.16em] text-white/75">
                    {item.index}
                  </span>
                  <h3 className="mt-1.5 font-sans text-2xl font-semibold tracking-tight text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/85">
                    {item.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-white/95 transition-colors group-hover:text-[#9cdab7]">
                    <span>Explore Experience</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}