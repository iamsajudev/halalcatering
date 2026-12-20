"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Sparkles, UtensilsCrossed } from "lucide-react";
import { cn } from "@/lib/cn";

const easeCurve = [0.22, 1, 0.36, 1] as const;

const HIGHLIGHTS = [
  "Seasonal Tasting Menus",
  "Wine & Cocktail Pairings",
  "Table Service & Full Clean-Up",
];

interface AboutSectionProps {
  platingImage?: string;
  servingImage?: string;
  tableImage?: string;
  className?: string;
}

export function AboutSection({
  platingImage = "/images/about/private-chef-plating-scallops-home-kitchen.jpg",
  servingImage = "/images/about/candlelit-dining-room-table-set-for-guests.jpg",
  tableImage = "/images/about/private-chef-presenting-dish-to-hosts.jpg",
  className,
}: AboutSectionProps) {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className={cn(
        "w-full bg-[#f6f5f0] py-16 text-[#18221c] transition-colors duration-300 dark:bg-[#131815] dark:text-[#eef3f0] sm:py-20 lg:py-28",
        className
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Staggered Photo Collage + Floating Badge */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: easeCurve }}
            className="relative mx-auto w-full max-w-lg lg:col-span-6 lg:max-w-none"
          >
            <div className="relative pb-20 pr-6 sm:pb-24 sm:pr-12">
              {/* Primary Vertical Plating Photo */}
              <div className="relative aspect-[4/5] w-[78%] overflow-hidden rounded-3xl border border-[#18221c]/10 bg-[#1a221d] shadow-lg dark:border-white/10">
                <Image
                  src={platingImage}
                  alt="Chef finishing a plated course with tweezers"
                  fill
                  sizes="(min-width: 1024px) 28vw, 75vw"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>

              {/* Floating Stat Badge */}
              <motion.div
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: 0.16, ease: easeCurve }}
                className="absolute right-0 top-10 flex items-center gap-3 rounded-2xl border border-[#18221c]/10 bg-white px-4 py-3 shadow-xl dark:border-white/12 dark:bg-[#1c241f] sm:top-14 sm:px-5"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#b8d3c2]/50 text-[#244a3a] dark:bg-[#2a5442]/50 dark:text-[#9cdab7]">
                  <UtensilsCrossed className="h-4 w-4" />
                </span>
                <div className="leading-tight">
                  <p className="font-sans text-xl font-semibold text-[#17211b] dark:text-white">
                    25+
                  </p>
                  <p className="text-[11px] text-[#5c6d63] dark:text-[#9cb0a4]">
                    Years of Private Dining
                  </p>
                </div>
              </motion.div>

              {/* Overlapping Secondary Serving Photo */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55, delay: 0.24, ease: easeCurve }}
                className="absolute bottom-0 right-2 aspect-[4/3] w-[56%] overflow-hidden rounded-2xl border-4 border-[#f6f5f0] bg-[#18201b] shadow-2xl dark:border-[#131815] sm:right-4"
              >
                <Image
                  src={servingImage}
                  alt="Private chef serving guests at a dinner party"
                  fill
                  sizes="(min-width: 1024px) 24vw, 55vw"
                  className="object-cover"
                />
              </motion.div>
            </div>
          </motion.div>

          {/* Right Column: Editorial Copy, Callout Card, Checklist & CTA */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, ease: easeCurve }}
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-[#18221c]/12 bg-white px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#4c5e53] dark:border-white/12 dark:bg-[#1b221e] dark:text-[#9cb0a4]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#386641] dark:bg-[#7cc49b]" />
                About Us
              </span>

              <h2
                id="about-heading"
                className="mt-4 font-sans text-3xl font-semibold leading-[1.1] tracking-tight text-[#17211b] sm:text-4xl lg:text-[2.75rem] dark:text-white"
              >
                A private chef for the
                <br />
                evenings that matter
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#54645b] sm:text-base dark:text-[#a8b5ad]">
                We cook seasonal Lowcountry menus in our clients&apos; homes,
                rentals and venues. You choose the date and the guests; we bring
                the chef, the menu, the service and the calm.
              </p>
            </motion.div>

            {/* Featured Callout Card */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: 0.1, ease: easeCurve }}
              className="mt-7 rounded-2xl border border-[#18221c]/10 bg-white p-5 shadow-xs dark:border-white/10 dark:bg-[#1b221e] sm:p-6"
            >
              <div className="flex items-center gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#b8d3c2]/55 text-[#244a3a] dark:bg-[#2a5442]/55 dark:text-[#9cdab7]">
                  <Sparkles className="h-4 w-4" />
                </span>
                <h3 className="font-serif text-xl font-medium text-[#17211b] dark:text-white">
                  Cooked Fresh, Served at Home
                </h3>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-[#54645b] dark:text-[#a8b5ad]">
                Every menu is written for one table &amp; cooked on the night
                from ingredients we bought that morning.
              </p>

              <p className="mt-3 flex items-center gap-2 text-xs font-medium text-[#2d6a4f] dark:text-[#86b89c]">
                <span className="h-1.5 w-1.5 rounded-full bg-current" />
                <span>
                  We plan each dinner around your guests, their tastes and their
                  allergies.
                </span>
              </p>
            </motion.div>

            {/* Bottom Row: Checklist + CTA on Left, Table Thumbnail on Right */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: 0.18, ease: easeCurve }}
              className="mt-7 flex flex-col justify-between gap-6 sm:flex-row sm:items-end"
            >
              <div className="space-y-5">
                <ul className="space-y-2.5">
                  {HIGHLIGHTS.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-sm font-medium text-[#243229] dark:text-[#dce4df]"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#4f8a68] dark:text-[#7cc49b]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/about"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#a8c5b2] px-6 py-3 text-sm font-medium text-[#16231c] transition hover:bg-[#95b7a1] dark:bg-[#2a5442] dark:text-white dark:hover:bg-[#356953]"
                >
                  <span>More About Us</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>

              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#18221c]/10 bg-[#1a221d] shadow-sm dark:border-white/10 sm:w-52 sm:shrink-0">
                <Image
                  src={tableImage}
                  alt="Candlelit private dining table setting"
                  fill
                  sizes="208px"
                  className="object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}