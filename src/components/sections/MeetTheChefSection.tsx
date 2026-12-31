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
  ArrowRight,
  ChefHat,
  Leaf,
  Quote,
  UtensilsCrossed,
} from "lucide-react";
import { cn } from "@/lib/cn";

const easeCurve = [0.22, 1, 0.36, 1] as const;

interface ChefStat {
  id: string;
  value: string;
  label: string;
  icon: "years" | "dinners" | "farms";
}

const DEFAULT_STATS: ChefStat[] = [
  { id: "years", value: "18", label: "years in kitchens", icon: "years" },
  {
    id: "dinners",
    value: "1,100+",
    label: "private dinners",
    icon: "dinners",
  },
  {
    id: "farms",
    value: "30",
    label: "local farms & fishermen",
    icon: "farms",
  },
];

const DEFAULT_EXPERIENCE = [
  "18 years in professional kitchens in Lyon, New York and Charleston",
  "Founded Halal Catering in 2012, with more than 1,100 private dinners cooked since",
  "ServSafe Food Protection Manager certified",
  "Menus for gluten-free, dairy-free, nut-free and plant-based guests",
];

function StatIcon({ type }: { type: ChefStat["icon"] }) {
  switch (type) {
    case "dinners":
      return <UtensilsCrossed className="h-4 w-4" />;
    case "farms":
      return <Leaf className="h-4 w-4" />;
    case "years":
    default:
      return <ChefHat className="h-4 w-4" />;
  }
}

const statsVariants: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};

const statCardVariants: Variants = {
  hidden: { opacity: 0, y: 16, scale: 0.97 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: easeCurve },
  },
};

const experienceVariants: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};

const experienceItemVariants: Variants = {
  hidden: { opacity: 0, x: -14 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.45, ease: easeCurve },
  },
};

interface MeetTheChefSectionProps {
  chefImage?: string;
  secondaryImage?: string;
  className?: string;
}

export function MeetTheChefSection({
  chefImage = "/images/experiences/chef-images.jpg",
  secondaryImage = "/images/experiences/ex-chef.jpg",
  className,
}: MeetTheChefSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  // Subtle parallax for the portrait image
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["-3%", "3%"]);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="meet-the-chef-heading"
      className={cn(
        "relative w-full overflow-hidden border-y border-border bg-[#eef2ef] py-16 text-[#18221c] transition-colors duration-300 dark:border-white/10 dark:bg-[#19221d] dark:text-[#eef3f0] sm:py-20 lg:py-28",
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
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute -right-20 bottom-1/4 h-80 w-80 rounded-full bg-[#7cc49b]/8 blur-3xl dark:bg-[#2d6a4f]/10"
              animate={{ y: [0, 18, 0] }}
              transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
            />
          </>
        )}
      </motion.div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Portrait + Floating Badges + Overlapping Market Photo */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: easeCurve }}
            className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-[#18221c]/10 bg-[#121814] shadow-xl dark:border-white/10">
              <motion.div
                className="absolute inset-0"
                style={prefersReducedMotion ? undefined : { y: imageY }}
              >
                <Image
                  src={chefImage}
                  alt="Julien Marchetti, Executive Chef & Founder"
                  fill
                  sizes="(min-width: 1024px) 42vw, 90vw"
                  className="object-cover object-top"
                />
              </motion.div>

              {/* Bottom-left pill */}
              <div className="absolute bottom-5 left-5 rounded-full border border-black/10 bg-[#f7f9f7]/95 px-4 py-1.5 text-xs font-medium text-[#18221c] shadow-md backdrop-blur-sm dark:border-white/15 dark:bg-[#f4f6f4] dark:text-[#18221c]">
                Cooking privately since 2012
              </div>
            </div>

            {/* Top-right floating rating badge */}
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 0.18, ease: easeCurve }}
              className="absolute right-4 top-5 flex items-center gap-2.5 rounded-2xl border border-black/10 bg-white/95 px-3.5 py-2.5 text-[#18221c] shadow-lg backdrop-blur-sm sm:-right-4"
            >
              <motion.span
                className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#243d32] text-white"
                animate={
                  prefersReducedMotion ? undefined : { rotate: [0, 6, 0] }
                }
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <ChefHat className="h-4 w-4" />
              </motion.span>
              <div className="leading-tight">
                <p className="text-sm font-bold">4.9 / 5</p>
                <p className="text-[10px] text-[#5c6d63]">from 380 hosts</p>
              </div>
            </motion.div>

            {/* Bottom-right overlapping secondary image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: 0.25, ease: easeCurve }}
              whileHover={
                prefersReducedMotion ? undefined : { scale: 1.04, rotate: 1.5 }
              }
              className="absolute -bottom-6 right-4 aspect-square w-28 overflow-hidden rounded-2xl border-4 border-[#eef2ef] bg-[#141a16] shadow-xl dark:border-[#19221d] sm:-bottom-8 sm:right-6 sm:w-36"
            >
              <Image
                src={secondaryImage}
                alt="Selecting seasonal produce at the local market"
                fill
                sizes="144px"
                className="object-cover"
              />
            </motion.div>
          </motion.div>

          {/* Right Column: Bio, Stats, Quote, Experience */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, ease: easeCurve }}
            >
              <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5c6d63] dark:text-[#8fa397]">
                <motion.span
                  className="h-px w-6 origin-left bg-[#5c6d63]/60 dark:bg-[#8fa397]/60"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.1, ease: easeCurve }}
                />
                <span>Meet the Chef</span>
              </div>

              <motion.h2
                id="meet-the-chef-heading"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: 0.15, ease: easeCurve }}
                className="mt-4 font-sans text-3xl font-semibold tracking-tight text-[#17211b] sm:text-4xl lg:text-[2.75rem] dark:text-white"
              >
                Julien Marchetti
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.22, ease: easeCurve }}
                className="mt-1 font-serif text-lg italic text-[#3f594c] dark:text-[#9cb3a6]"
              >
                Executive Chef &amp; Founder
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: 0.28, ease: easeCurve }}
                className="mt-5 max-w-2xl space-y-3 text-sm leading-relaxed text-[#4b5b52] sm:text-base dark:text-[#b4c0b9]"
              >
                <p>
                  Julien cooks seasonal Lowcountry food with French technique:
                  shrimp from Shem Creek, greens from Johns Island and sauces
                  made the slow way. His menus are generous rather than fussy,
                  built around what is best that week and the people at your
                  table.
                </p>
                <p>
                  He still cooks most Halal Catering dinners himself, and he calls every
                  host before a menu is written.
                </p>
              </motion.div>
            </motion.div>

            {/* 3 Stat Cards */}
            <motion.div
              variants={statsVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.25 }}
              className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-3"
            >
              {DEFAULT_STATS.map((stat) => (
                <motion.div
                  key={stat.id}
                  variants={statCardVariants}
                  whileHover={
                    prefersReducedMotion ? undefined : { y: -4 }
                  }
                  transition={{ duration: 0.3, ease: easeCurve }}
                  className="group rounded-2xl border border-[#18221c]/12 bg-white/75 p-4 backdrop-blur-xs transition-shadow duration-300 hover:shadow-[0_12px_32px_-16px_rgba(16,22,19,0.25)] dark:border-white/12 dark:bg-white/[0.04] dark:hover:shadow-[0_12px_32px_-16px_rgba(0,0,0,0.6)]"
                >
                  <motion.span
                    className="inline-flex text-[#2d6a4f] dark:text-[#86b89c]"
                    whileHover={
                      prefersReducedMotion
                        ? undefined
                        : { rotate: -8, scale: 1.1 }
                    }
                    transition={{ type: "spring", stiffness: 300, damping: 18 }}
                  >
                    <StatIcon type={stat.icon} />
                  </motion.span>
                  <p className="mt-3 font-sans text-2xl font-semibold tracking-tight text-[#17211b] dark:text-white">
                    {stat.value}
                  </p>
                  <p className="mt-0.5 text-xs text-[#54645b] dark:text-[#98a89f]">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </motion.div>

            {/* Quote Block */}
            <motion.blockquote
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: 0.16, ease: easeCurve }}
              className="mt-6 rounded-2xl border border-[#18221c]/10 bg-white/80 p-5 dark:border-white/10 dark:bg-white/[0.05]"
            >
              <div className="flex items-start gap-3">
                <motion.span
                  className="mt-0.5 inline-flex shrink-0 text-[#2d6a4f] dark:text-[#86b89c]"
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { scale: [1, 1.12, 1], opacity: [0.85, 1, 0.85] }
                  }
                  transition={{
                    duration: 3.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <Quote className="h-4 w-4" />
                </motion.span>
                <div>
                  <p className="font-serif text-lg italic leading-snug text-[#17211b] dark:text-[#f0f4f1]">
                    I cook the way I would for my own family: generous, seasonal
                    and never in a hurry.
                  </p>
                  <footer className="mt-2 text-xs font-medium text-[#5c6d63] dark:text-[#8fa397]">
                    Julien Marchetti
                  </footer>
                </div>
              </div>
            </motion.blockquote>

            {/* Experience List */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: 0.22, ease: easeCurve }}
              className="mt-8"
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5c6d63] dark:text-[#8fa397]">
                Experience
              </p>
              <motion.ul
                variants={experienceVariants}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.25 }}
                className="mt-3 divide-y divide-[#18221c]/12 border-t border-[#18221c]/12 dark:divide-white/10 dark:border-white/10"
              >
                {DEFAULT_EXPERIENCE.map((item) => (
                  <motion.li
                    key={item}
                    variants={experienceItemVariants}
                    className="py-3 text-sm text-[#39483f] dark:text-[#c7d2cb]"
                  >
                    {item}
                  </motion.li>
                ))}
              </motion.ul>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: 0.3, ease: easeCurve }}
              >
                <Link
                  href="/about#team"
                  className="group mt-5 inline-flex items-center gap-2 text-sm font-medium text-[#18221c] transition hover:text-[#2d6a4f] dark:text-[#eef3f0] dark:hover:text-[#86b89c]"
                >
                  <span className="relative">
                    Meet Your Chef
                    <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-current transition-all duration-300 group-hover:w-full" />
                  </span>
                  <motion.span
                    className="inline-flex"
                    animate={
                      prefersReducedMotion ? undefined : { x: [0, 3, 0] }
                    }
                    transition={{
                      duration: 1.8,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </motion.span>
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}