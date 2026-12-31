"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  Sparkles,
  UtensilsCrossed,
} from "lucide-react";
import { cn } from "@/lib/cn";

const easeCurve = [0.22, 1, 0.36, 1] as const;

const HIGHLIGHTS = [
  "Seasonal Tasting Menus",
  "Artisanal Mocktail & Tea Pairings",
  "Table Service & Full Clean-Up",
];

const highlightVariants: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};

const highlightItemVariants: Variants = {
  hidden: { opacity: 0, x: -12 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.45, ease: easeCurve },
  },
};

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
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  // Subtle parallax for the primary collage image
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const primaryY = useTransform(scrollYProgress, [0, 1], ["-2.5%", "2.5%"]);
  const secondaryY = useTransform(scrollYProgress, [0, 1], ["2%", "-2%"]);

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-labelledby="about-heading"
      className={cn(
        "relative w-full overflow-hidden bg-[#f6f5f0] py-16 text-[#18221c] transition-colors duration-300 dark:bg-[#131815] dark:text-[#eef3f0] sm:py-20 lg:py-28",
        className
      )}
    >
      {/* Ambient glow orbs */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.1, ease: easeCurve }}
      >
        {!prefersReducedMotion && (
          <>
            <motion.div
              className="absolute -left-24 top-1/4 h-72 w-72 rounded-full bg-[#2d6a4f]/8 blur-3xl dark:bg-[#7cc49b]/8"
              animate={{ y: [0, -18, 0] }}
              transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute -right-20 bottom-1/4 h-80 w-80 rounded-full bg-[#7cc49b]/8 blur-3xl dark:bg-[#2d6a4f]/10"
              animate={{ y: [0, 16, 0] }}
              transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
            />
          </>
        )}
      </motion.div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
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
              <motion.div
                className="relative aspect-[4/5] w-[78%] overflow-hidden rounded-3xl border border-[#18221c]/10 bg-[#1a221d] shadow-lg dark:border-white/10"
                style={
                  prefersReducedMotion ? undefined : { y: primaryY }
                }
              >
                <Image
                  src={platingImage}
                  alt="Chef finishing a plated course with tweezers"
                  fill
                  sizes="(min-width: 1024px) 28vw, 75vw"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
              </motion.div>

              {/* Floating Stat Badge */}
              <motion.div
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: 0.16, ease: easeCurve }}
                className="absolute right-0 top-10 z-10 flex items-center gap-3 rounded-2xl border border-[#18221c]/10 bg-white px-4 py-3 shadow-xl dark:border-white/12 dark:bg-[#1c241f] sm:top-14 sm:px-5"
              >
                <motion.span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#b8d3c2]/50 text-[#244a3a] dark:bg-[#2a5442]/50 dark:text-[#9cdab7]"
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { rotate: [0, 6, 0] }
                  }
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <UtensilsCrossed className="h-4 w-4" />
                </motion.span>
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
                style={
                  prefersReducedMotion ? undefined : { y: secondaryY }
                }
                className="absolute bottom-0 right-2 aspect-[4/3] w-[56%] overflow-hidden rounded-2xl border-4 border-[#f6f5f0] bg-[#18201b] shadow-2xl dark:border-[#131815] sm:right-4"
              >
                <Image
                  src={servingImage}
                  alt="Private chef serving guests at a dinner party"
                  fill
                  sizes="(min-width: 1024px) 24vw, 55vw"
                  className="object-cover transition-transform duration-700 hover:scale-105"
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
              <motion.span
                className="inline-flex items-center gap-2 rounded-full border border-[#18221c]/12 bg-white px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#4c5e53] dark:border-white/12 dark:bg-[#1b221e] dark:text-[#9cb0a4]"
                whileHover={
                  prefersReducedMotion ? undefined : { y: -1 }
                }
                transition={{ duration: 0.25, ease: easeCurve }}
              >
                <motion.span
                  className="h-1.5 w-1.5 rounded-full bg-[#386641] dark:bg-[#7cc49b]"
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { opacity: [0.5, 1, 0.5], scale: [1, 1.25, 1] }
                  }
                  transition={{
                    duration: 2.4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
                About Us
              </motion.span>

              <motion.h2
                id="about-heading"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: 0.12, ease: easeCurve }}
                className="mt-4 font-sans text-3xl font-semibold leading-[1.1] tracking-tight text-[#17211b] sm:text-4xl lg:text-[2.75rem] dark:text-white"
              >
                A private chef for the
                <br />
                evenings that matter
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2, ease: easeCurve }}
                className="mt-4 max-w-xl text-sm leading-relaxed text-[#54645b] sm:text-base dark:text-[#a8b5ad]"
              >
                We cook seasonal Lowcountry menus in our clients&apos; homes,
                rentals and venues. You choose the date and the guests; we bring
                the chef, the menu, the service and the calm.
              </motion.p>
            </motion.div>

            {/* Featured Callout Card */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: 0.1, ease: easeCurve }}
              whileHover={prefersReducedMotion ? undefined : { y: -4 }}
              className="group mt-7 rounded-2xl border border-[#18221c]/10 bg-white p-5 shadow-xs transition-shadow duration-300 hover:shadow-[0_16px_40px_-20px_rgba(16,22,19,0.25)] dark:border-white/10 dark:bg-[#1b221e] dark:hover:shadow-[0_16px_40px_-20px_rgba(0,0,0,0.6)] sm:p-6"
            >
              <div className="flex items-center gap-3.5">
                <motion.span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#b8d3c2]/55 text-[#244a3a] dark:bg-[#2a5442]/55 dark:text-[#9cdab7]"
                  whileHover={
                    prefersReducedMotion
                      ? undefined
                      : { rotate: 12, scale: 1.08 }
                  }
                  transition={{ type: "spring", stiffness: 300, damping: 18 }}
                >
                  <Sparkles className="h-4 w-4" />
                </motion.span>
                <h3 className="font-serif text-xl font-medium text-[#17211b] dark:text-white">
                  Cooked Fresh, Served at Home
                </h3>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-[#54645b] dark:text-[#a8b5ad]">
                Every menu is written for one table &amp; cooked on the night
                from ingredients we bought that morning.
              </p>

              <p className="mt-3 flex items-center gap-2 text-xs font-medium text-[#2d6a4f] dark:text-[#86b89c]">
                <motion.span
                  className="h-1.5 w-1.5 rounded-full bg-current"
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { opacity: [0.5, 1, 0.5] }
                  }
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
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
                <motion.ul
                  variants={highlightVariants}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.25 }}
                  className="space-y-2.5"
                >
                  {HIGHLIGHTS.map((item) => (
                    <motion.li
                      key={item}
                      variants={highlightItemVariants}
                      className="flex items-center gap-2.5 text-sm font-medium text-[#243229] dark:text-[#dce4df]"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#4f8a68] dark:text-[#7cc49b]" />
                      <span>{item}</span>
                    </motion.li>
                  ))}
                </motion.ul>

                <motion.div
                  whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ duration: 0.25, ease: easeCurve }}
                >
                  <Link
                    href="/about"
                    className="group/btn relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-[#a8c5b2] px-6 py-3 text-sm font-medium text-[#16231c] transition hover:bg-[#95b7a1] dark:bg-[#2a5442] dark:text-white dark:hover:bg-[#356953]"
                  >
                    <span className="relative z-10">More About Us</span>
                    <ArrowUpRight className="relative z-10 h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                    {/* Shine sweep */}
                    {!prefersReducedMotion && (
                      <motion.span
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                        initial={{ x: "-120%" }}
                        whileHover={{ x: "120%" }}
                        transition={{ duration: 0.7, ease: "easeInOut" }}
                      />
                    )}
                  </Link>
                </motion.div>
              </div>

              <motion.div
                className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#18221c]/10 bg-[#1a221d] shadow-sm dark:border-white/10 sm:w-52 sm:shrink-0"
                whileHover={
                  prefersReducedMotion ? undefined : { scale: 1.03, rotate: 1 }
                }
                transition={{ duration: 0.35, ease: easeCurve }}
              >
                <Image
                  src={tableImage}
                  alt="Candlelit private dining table setting"
                  fill
                  sizes="208px"
                  className="object-cover transition-transform duration-500 hover:scale-105"
                />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}