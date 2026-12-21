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
import {
  ArrowUpRight,
  Cake,
  Coffee,
  CupSoda,
  Leaf,
  PartyPopper,
  Salad,
  Sparkles,
  Utensils,
  UtensilsCrossed,
} from "lucide-react";
import { cn } from "@/lib/cn";

const easeCurve = [0.22, 1, 0.36, 1] as const;

export type MenuCategoryIcon =
  | "breakfast"
  | "lunch"
  | "sides"
  | "platters"
  | "hors-doeuvres"
  | "themed"
  | "vegetarian"
  | "desserts"
  | "beverages";

export interface MenuCategoryItem {
  id: string;
  slug: string;
  index: string;
  title: string;
  itemCountLabel: string;
  description: string;
  href: string;
  image: string;
  icon: MenuCategoryIcon;
}

export const DEFAULT_MENU_CATEGORIES: MenuCategoryItem[] = [
  {
    id: "breakfast",
    slug: "breakfast",
    index: "01",
    title: "Breakfast Menu",
    itemCountLabel: "30+ items",
    description: "Artisanal pastries, shakshuka skillets, and morning spreads.",
    href: "/menus/breakfast",
    image: "/images/category/breakfast.webp",
    icon: "breakfast",
  },
  {
    id: "lunch",
    slug: "lunch",
    index: "02",
    title: "Lunch Menu",
    itemCountLabel: "25+ items",
    description: "Executive boxes, herb-roasted bowls, and crisp seasonal salads.",
    href: "/menus/lunch",
    image: "/images/category/Lunch-Menu.jpg",
    icon: "lunch",
  },
  {
    id: "specialty-sides",
    slug: "specialty-sides",
    index: "03",
    title: "Specialty Sides",
    itemCountLabel: "30+ items",
    description: "Saffron rice pilafs, charred brassicas, and whipped labneh.",
    href: "/menus/specialty-sides",
    image: "/images/category/Specialty-Sides.webp",
    icon: "sides",
  },
  {
    id: "party-platters",
    slug: "party-platters",
    index: "04",
    title: "Party Platters",
    itemCountLabel: "30+ items",
    description: "Generous mezze boards, skewers, and grazing tables for groups.",
    href: "/menus/party-platters",
    image: "/images/category/Party-Platters.jpg",
    icon: "platters",
  },
  {
    id: "hors-doeuvres",
    slug: "hors-doeuvres",
    index: "05",
    title: "Hors D'oeuvres",
    itemCountLabel: "25+ items",
    description: "Passed canapés, crisp tartlets, and bite-sized reception plates.",
    href: "/menus/hors-doeuvres",
    image: "/images/category/hors-doeuvres.webp",
    icon: "hors-doeuvres",
  },
  {
    id: "themed-menus",
    slug: "themed-menus",
    index: "06",
    title: "Themed Menus",
    itemCountLabel: "30+ items",
    description: "Levantine feasts, coastal grill nights, and heritage banquets.",
    href: "/menus/themed-menus",
    image: "/images/category/Themed-Menus.jpg",
    icon: "themed",
  },
  {
    id: "vegetarian-healthy",
    slug: "vegetarian-healthy",
    index: "07",
    title: "Vegetarian & Healthy",
    itemCountLabel: "30+ items",
    description: "Plant-forward compositions, cold-pressed greens, and ancient grains.",
    href: "/menus/vegetarian-healthy",
    image: "/images/category/Vegetarian & Healthy.jpg",
    icon: "vegetarian",
  },
  {
    id: "desserts",
    slug: "desserts",
    index: "08",
    title: "Desserts",
    itemCountLabel: "25+ items",
    description: "Pistachio baklava mille-feuille, rose tarts, and citrus mousses.",
    href: "/menus/desserts",
    image: "/images/category/Desserts.jpg",
    icon: "desserts",
  },
  {
    id: "beverages",
    slug: "beverages",
    index: "09",
    title: "Beverages",
    itemCountLabel: "30+ items",
    description: "Botanical mocktails, cardamom cold brew, and house infusions.",
    href: "/menus/beverages",
    image: "/images/category/Beverages.avif",
    icon: "beverages",
  },
];

function CategoryIcon({ type }: { type: MenuCategoryIcon }) {
  const props = { className: "h-4 w-4" };
  switch (type) {
    case "breakfast":
      return <Coffee {...props} />;
    case "lunch":
      return <UtensilsCrossed {...props} />;
    case "sides":
      return <Utensils {...props} />;
    case "platters":
      return <PartyPopper {...props} />;
    case "hors-doeuvres":
      return <Sparkles {...props} />;
    case "vegetarian":
      return <Leaf {...props} />;
    case "desserts":
      return <Cake {...props} />;
    case "beverages":
      return <CupSoda {...props} />;
    case "themed":
    default:
      return <Salad {...props} />;
  }
}

const gridVariants: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.06,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 22, scale: 0.98 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.55, ease: easeCurve },
  },
};

function CategoryCard({
  item,
  prefersReducedMotion,
}: {
  item: MenuCategoryItem;
  prefersReducedMotion: boolean | null;
}) {
  const cardRef = useRef<HTMLElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 140, damping: 20, mass: 0.35 };
  const rotateX = useSpring(
    useTransform(mouseY, [-0.5, 0.5], [3, -3]),
    springConfig
  );
  const rotateY = useSpring(
    useTransform(mouseX, [-0.5, 0.5], [-3, 3]),
    springConfig
  );

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (prefersReducedMotion) return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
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
          : { rotateX, rotateY, transformPerspective: 900 }
      }
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3, ease: easeCurve }}
      className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#18221c]/12 bg-[#141a16] shadow-sm transition-shadow duration-300 hover:border-[#243d32]/40 hover:shadow-[0_22px_50px_-24px_rgba(16,22,19,0.5)] dark:border-white/10 dark:hover:border-[#7cc49b]/35"
    >
      <Link
        href={item.href}
        className="relative flex h-full w-full flex-col justify-between p-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2d6a4f] focus-visible:ring-offset-2"
      >
        <Image
          src={item.image}
          alt={item.title}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/20 transition-opacity duration-300 group-hover:from-black/92"
        />

        {/* Top row: Icon + Item count */}
        <div className="relative z-10 flex items-center justify-between gap-2">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/45 text-white backdrop-blur-sm transition-colors duration-200 group-hover:border-[#7cc49b]/50 group-hover:bg-[#243d32]">
            <CategoryIcon type={item.icon} />
          </span>

          <span className="rounded-full border border-white/15 bg-black/45 px-3 py-1 text-[11px] font-medium tracking-wide text-white/95 backdrop-blur-sm">
            {item.itemCountLabel}
          </span>
        </div>

        {/* Bottom row: Editorial title, short description, action */}
        <div className="relative z-10 text-white">
          <div className="flex items-baseline justify-between gap-3">
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#bfe7cf]">
              {item.index}
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-medium text-white/85 transition-colors group-hover:text-[#9cdab7]">
              <span>View menu</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>

          <h3 className="mt-1 font-serif text-2xl font-medium tracking-tight text-white">
            {item.title}
          </h3>
          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-white/80 sm:text-sm">
            {item.description}
          </p>
        </div>
      </Link>
    </motion.article>
  );
}

interface DiningExperiencesSectionProps {
  items?: MenuCategoryItem[];
  className?: string;
}

export function DiningExperiencesSection({
  items = DEFAULT_MENU_CATEGORIES,
  className,
}: DiningExperiencesSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="menu-categories-heading"
      className={cn(
        "w-full bg-bg py-16 text-ink transition-colors duration-300 sm:py-20 lg:py-24",
        className
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55, ease: easeCurve }}
          className="flex flex-col justify-between gap-4 border-b border-border/70 pb-8 dark:border-white/10 lg:flex-row lg:items-end"
        >
          <div>
            <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#243d32] dark:text-[#7cc49b]">
              <span className="h-px w-6 bg-current/60" />
              <span>Menu Categories</span>
            </div>
            <h2
              id="menu-categories-heading"
              className="mt-3 font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]"
            >
              Curated spreads for every table
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-ink/75">
            From morning spreads and grazing platters to plated desserts and
            botanical drinks — every category is prepared to Halal standards.
          </p>
        </motion.div>

        <motion.div
          variants={gridVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.12 }}
          className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {items.map((item) => (
            <CategoryCard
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