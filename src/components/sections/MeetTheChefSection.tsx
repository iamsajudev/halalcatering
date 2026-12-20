"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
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
  "Founded Savrio in 2012, with more than 1,100 private dinners cooked since",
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
  return (
    <section
      aria-labelledby="meet-the-chef-heading"
      className={cn(
        "relative w-full overflow-hidden border-y border-border bg-[#eef2ef] py-16 text-[#18221c] transition-colors duration-300 dark:border-white/10 dark:bg-[#19221d] dark:text-[#eef3f0] sm:py-20 lg:py-28",
        className
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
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
              <Image
                src={chefImage}
                alt="Julien Marchetti, Executive Chef & Founder"
                fill
                sizes="(min-width: 1024px) 42vw, 90vw"
                className="object-cover object-top"
              />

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
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#243d32] text-white">
                <ChefHat className="h-4 w-4" />
              </span>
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
                <span className="h-px w-6 bg-[#5c6d63]/60 dark:bg-[#8fa397]/60" />
                <span>Meet the Chef</span>
              </div>

              <h2
                id="meet-the-chef-heading"
                className="mt-4 font-sans text-3xl font-semibold tracking-tight text-[#17211b] sm:text-4xl lg:text-[2.75rem] dark:text-white"
              >
                Julien Marchetti
              </h2>
              <p className="mt-1 font-serif text-lg italic text-[#3f594c] dark:text-[#9cb3a6]">
                Executive Chef &amp; Founder
              </p>

              <div className="mt-5 max-w-2xl space-y-3 text-sm leading-relaxed text-[#4b5b52] sm:text-base dark:text-[#b4c0b9]">
                <p>
                  Julien cooks seasonal Lowcountry food with French technique:
                  shrimp from Shem Creek, greens from Johns Island and sauces
                  made the slow way. His menus are generous rather than fussy,
                  built around what is best that week and the people at your
                  table.
                </p>
                <p>
                  He still cooks most Savrio dinners himself, and he calls every
                  host before a menu is written.
                </p>
              </div>
            </motion.div>

            {/* 3 Stat Cards */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: 0.1, ease: easeCurve }}
              className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-3"
            >
              {DEFAULT_STATS.map((stat) => (
                <div
                  key={stat.id}
                  className="rounded-2xl border border-[#18221c]/12 bg-white/75 p-4 backdrop-blur-xs dark:border-white/12 dark:bg-white/[0.04]"
                >
                  <span className="text-[#2d6a4f] dark:text-[#86b89c]">
                    <StatIcon type={stat.icon} />
                  </span>
                  <p className="mt-3 font-sans text-2xl font-semibold tracking-tight text-[#17211b] dark:text-white">
                    {stat.value}
                  </p>
                  <p className="mt-0.5 text-xs text-[#54645b] dark:text-[#98a89f]">
                    {stat.label}
                  </p>
                </div>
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
                <Quote className="mt-0.5 h-4 w-4 shrink-0 text-[#2d6a4f] dark:text-[#86b89c]" />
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
              <ul className="mt-3 divide-y divide-[#18221c]/12 border-t border-[#18221c]/12 dark:divide-white/10 dark:border-white/10">
                {DEFAULT_EXPERIENCE.map((item) => (
                  <li
                    key={item}
                    className="py-3 text-sm text-[#39483f] dark:text-[#c7d2cb]"
                  >
                    {item}
                  </li>
                ))}
              </ul>

              <Link
                href="/about#team"
                className="group mt-5 inline-flex items-center gap-2 text-sm font-medium text-[#18221c] transition hover:text-[#2d6a4f] dark:text-[#eef3f0] dark:hover:text-[#86b89c]"
              >
                <span>Meet Your Chef</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}