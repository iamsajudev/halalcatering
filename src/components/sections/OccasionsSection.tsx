"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";

const easeCurve = [0.22, 1, 0.36, 1] as const;

export interface OccasionCard {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  href: string;
}

const DEFAULT_OCCASIONS: OccasionCard[] = [
  {
    id: "private-dinner",
    title: "Private Dinner",
    subtitle: "Dinners & Date Nights",
    image: "/images/occasions/private-dinner.jpg",
    href: "/services#private-dinners",
  },
  {
    id: "cocktail-lounges",
    title: "Cocktail Lounges",
    subtitle: "Aperitifs & Late Pours",
    image: "/images/occasions/cocktail-lounges.jpg",
    href: "/services#cocktail-bars",
  },
  {
    id: "weddings",
    title: "Weddings",
    subtitle: "Rehearsals & Receptions",
    image: "/images/occasions/weddings.jpg",
    href: "/services#weddings",
  },
  {
    id: "celebrations",
    title: "Celebrations",
    subtitle: "Birthdays & Holidays",
    image: "/images/occasions/celebrations.jpg",
    href: "/services#event-catering",
  },
];

interface OccasionsSectionProps {
  occasions?: OccasionCard[];
  className?: string;
}

export function OccasionsSection({
  occasions = DEFAULT_OCCASIONS,
  className,
}: OccasionsSectionProps) {
  return (
    <section
      id="occasions"
      aria-labelledby="occasions-heading"
      className={cn(
        "w-full border-b border-border bg-[#f6f5f0] py-16 text-[#18221c] transition-colors duration-300 dark:border-white/10 dark:bg-[#131815] dark:text-[#eef3f0] sm:py-20 lg:py-28",
        className
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.5, ease: easeCurve }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#18221c]/12 bg-white px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#4c5e53] dark:border-white/12 dark:bg-[#1b221e] dark:text-[#9cb0a4]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#386641] dark:bg-[#7cc49b]" />
            Occasions We Cook For
          </span>

          <h2
            id="occasions-heading"
            className="mt-4 font-sans text-3xl font-semibold tracking-tight text-[#17211b] sm:text-4xl lg:text-[2.75rem] dark:text-white"
          >
            A menu for every{" "}
            <span className="font-serif font-medium">occasion</span>
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-[#54645b] sm:text-base dark:text-[#a6b2ab]">
            From candlelit dinners for two to company celebrations — menus and
            service designed around the moment.
          </p>
        </motion.div>

        {/* 4-Column Occasion Cards */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {occasions.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.07,
                ease: easeCurve,
              }}
              className="group relative aspect-[3/4] overflow-hidden rounded-2xl border border-[#18221c]/10 bg-[#141a16] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(16,22,19,0.22)] dark:border-white/10 dark:hover:shadow-[0_20px_40px_rgba(0,0,0,0.5)]"
            >
              <Link
                href={item.href}
                className="relative flex h-full w-full flex-col justify-end p-5 text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2d6a4f] focus-visible:ring-offset-2"
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent transition-opacity duration-300 group-hover:from-black/90"
                />

                <div className="relative z-10 text-white">
                  <h3 className="font-sans text-xl font-semibold tracking-tight text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs text-white/80">{item.subtitle}</p>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>

        {/* Centered CTA */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.45, delay: 0.15, ease: easeCurve }}
          className="mt-10 flex justify-center"
        >
          <Link
            href="/services"
            className="group inline-flex items-center gap-2 rounded-full bg-[#243d32] px-6 py-3 text-sm font-medium text-white shadow-sm transition hover:bg-[#1a2e25] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#243d32] focus-visible:ring-offset-2 dark:bg-[#2f5241] dark:hover:bg-[#3b6652]"
          >
            <span>See Services</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}