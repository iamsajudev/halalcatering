"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type Variants,
} from "framer-motion";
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

const gridVariants: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.08,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 28, scale: 0.98 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: easeCurve },
  },
};

interface DiningExperiencesSectionProps {
  items?: DiningExperienceItem[];
  className?: string;
}

/* Individual card with subtle 3D tilt on pointer move */
function ExperienceCard({
  item,
  prefersReducedMotion,
}: {
  item: DiningExperienceItem;
  prefersReducedMotion: boolean | null;
}) {
  const cardRef = useRef<HTMLElement>(null);

  // Motion values for pointer-based tilt
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Springs smooth the tilt
  const springConfig = { stiffness: 120, damping: 18, mass: 0.4 };
  const rotateX = useSpring(
    useTransform(mouseY, [-0.5, 0.5], [4, -4]),
    springConfig
  );
  const rotateY = useSpring(
    useTransform(mouseX, [-0.5, 0.5], [-4, 4]),
    springConfig
  );

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (prefersReducedMotion) return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.article
      ref={cardRef}
      variants={cardVariants}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={
        prefersReducedMotion
          ? undefined
          : {
              rotateX,
              rotateY,
              transformPerspective: 900,
            }
      }
      whileHover={{ y: -6 }}
      transition={{ duration: 0.35, ease: easeCurve }}
      className="group relative aspect-[4/5] overflow-hidden rounded-2xl border border-[#18221c]/10 bg-[#141a16] shadow-sm transition-shadow duration-300 hover:shadow-[0_24px_60px_-24px_rgba(16,22,19,0.45)] dark:border-white/10 dark:hover:shadow-[0_28px_70px_-28px_rgba(0,0,0,0.7)]"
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
          className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.07]"
        />

        {/* Bottom Gradient Overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/15 transition-all duration-500 group-hover:from-black/92 group-hover:via-black/35"
        />

        {/* Top Row: Icon + Pill Badge */}
        <div className="relative z-10 flex items-center justify-between gap-3">
          <motion.span
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/45 text-white backdrop-blur-sm transition-colors duration-200 group-hover:bg-[#243d32]"
            whileHover={{ rotate: 8, scale: 1.08 }}
            transition={{ type: "spring", stiffness: 300, damping: 18 }}
          >
            <ExperienceIcon type={item.icon} />
          </motion.span>

          <motion.span
            className="relative overflow-hidden rounded-full bg-[#f7f9f7]/95 px-3.5 py-1.5 text-[11px] font-semibold text-[#18221c] shadow-sm backdrop-blur-sm dark:bg-[#141816]/90 dark:text-[#eef3f0]"
            whileHover={{ y: -1 }}
            transition={{ duration: 0.25, ease: easeCurve }}
          >
            <span className="relative z-10">{item.badge}</span>
            {/* Shine sweep on hover */}
            {!prefersReducedMotion && (
              <motion.span
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                initial={{ x: "-120%" }}
                whileHover={{ x: "120%" }}
                transition={{ duration: 0.7, ease: "easeInOut" }}
              />
            )}
          </motion.span>
        </div>

        {/* Bottom Row: Number, Title, Description & Link */}
        <div className="relative z-10 text-white">
          <motion.span
            className="inline-block text-[11px] font-semibold tracking-[0.16em] text-white/75"
            animate={
              prefersReducedMotion ? undefined : { y: [0, -2, 0] }
            }
            transition={{
              duration: 3.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            {item.index}
          </motion.span>
          <h3 className="mt-1.5 font-sans text-2xl font-semibold tracking-tight text-white">
            {item.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-white/85">
            {item.description}
          </p>
          <motion.span
            className="mt-4 inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-white/95 transition-colors group-hover:text-[#9cdab7]"
            whileHover={{ x: 2 }}
            transition={{ duration: 0.25, ease: easeCurve }}
          >
            <span>Explore Experience</span>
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
              <ArrowRight className="h-3.5 w-3.5" />
            </motion.span>
          </motion.span>
        </div>
      </Link>
    </motion.article>
  );
}

export function DiningExperiencesSection({
  items = DEFAULT_EXPERIENCES,
  className,
}: DiningExperiencesSectionProps) {
  const prefersReducedMotion = useReducedMotion();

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
          transition={{ duration: 0.55, ease: easeCurve }}
          className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12"
        >
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5c6d63] dark:text-[#8fa397]">
              <motion.span
                className="h-px w-6 origin-left bg-[#5c6d63]/60 dark:bg-[#8fa397]/60"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1, ease: easeCurve }}
              />
              <span>Dining Experiences</span>
            </div>
            <motion.h2
              id="dining-experiences-heading"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15, ease: easeCurve }}
              className="mt-4 font-sans text-3xl font-semibold leading-[1.1] tracking-tight text-[#17211b] sm:text-4xl lg:text-[2.75rem] dark:text-[#f2f5f3]"
            >
              Every evening, cooked for
              <br className="hidden sm:block" /> the occasion
            </motion.h2>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.22, ease: easeCurve }}
            className="lg:col-span-5 lg:pb-1"
          >
            <p className="max-w-md text-sm leading-relaxed text-[#54645b] sm:text-base dark:text-[#a6b2ab]">
              Choose the kind of evening you are planning. Every menu is written
              for your guests, your space and the season.
            </p>
          </motion.div>
        </motion.div>

        {/* 3-Column Experience Cards */}
        <motion.div
          variants={gridVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {items.map((item) => (
            <ExperienceCard
              key={item.id}
              item={item}
              prefersReducedMotion={prefersReducedMotion}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}