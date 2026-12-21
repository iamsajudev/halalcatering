import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Leaf,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import type { CateringProduct, MenuCategory } from "@/data/menus";
import { cn } from "@/lib/cn";

interface ProductDetailsSectionProps {
  product: CateringProduct;
  category?: MenuCategory;
  relatedProducts: CateringProduct[];
  className?: string;
}

const INCLUDED_ITEMS = [
  "Prepared fresh to order using verified Halal ingredients",
  "Clear allergen & dietary labeling on every tray",
  "Food-safe insulated delivery & optional chafing setup",
];

export function ProductDetailsSection({
  product,
  category,
  relatedProducts,
  className,
}: ProductDetailsSectionProps) {
  return (
    <section
      className={cn(
        "mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20",
        className
      )}
    >
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border/70 pb-6 dark:border-white/10">
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href={`/menus/${product.categorySlug}`}
            className="inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-surface px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-ink/80 transition hover:text-ink dark:border-white/10"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to {product.category}</span>
          </Link>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-surface/60 px-3.5 py-2 text-xs text-ink/75 dark:border-white/10">
            <Users className="h-3.5 w-3.5" />
            {product.serves}
          </span>
        </div>

        <div className="flex items-center gap-4">
          <span className="font-serif text-2xl font-medium text-ink">
            {product.price}
          </span>
          <Link
            href="/contact"
            className="group inline-flex items-center gap-1.5 rounded-full bg-[#243d32] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#f4f7f5] transition hover:bg-[#1a2e25] dark:bg-[#315946]"
          >
            <span>Request Quote</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>

      {/* Main Showcase */}
      <div className="mt-10 grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-border/70 bg-surface dark:border-white/10 lg:col-span-6">
          <Image
            src={product.image}
            alt={product.name}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
          <span className="absolute left-4 top-4 rounded-full bg-black/60 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-sm">
            {product.tag}
          </span>
        </div>

        <div className="space-y-6 lg:col-span-6">
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href={`/menus/${product.categorySlug}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#243d32]/20 bg-[#243d32]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#243d32] transition hover:border-[#243d32]/40 dark:border-[#7cc49b]/25 dark:bg-[#7cc49b]/12 dark:text-[#bfe7cf]"
            >
              <Sparkles className="h-3 w-3" />
              {product.category}
            </Link>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-surface/60 px-3 py-1 text-[11px] font-medium text-ink/80 dark:border-white/10">
              <ShieldCheck className="h-3.5 w-3.5 text-[#243d32] dark:text-[#7cc49b]" />
              100% Halal Certified
            </span>
          </div>

          <div>
            <h2 className="font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl">
              {product.name}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink/80 sm:text-base">
              {product.description}
            </p>
            {category && (
              <p className="mt-2 text-xs text-ink/65">{category.description}</p>
            )}
          </div>

          {/* Dietary Tags */}
          <div className="flex flex-wrap gap-2">
            {product.dietaryTags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-surface px-3 py-1 text-xs font-medium text-ink/85 dark:border-white/10"
              >
                {tag.toLowerCase().includes("vegan") ||
                tag.toLowerCase().includes("veg") ? (
                  <Leaf className="h-3.5 w-3.5 text-[#243d32] dark:text-[#7cc49b]" />
                ) : null}
                {tag}
              </span>
            ))}
          </div>

          {/* Pricing & Portion */}
          <div className="grid gap-4 rounded-2xl border border-border/70 bg-surface/70 p-5 dark:border-white/10 dark:bg-white/[0.03] sm:grid-cols-2">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                Pricing
              </p>
              <p className="mt-1 font-serif text-2xl font-medium text-ink">
                {product.price}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                Portion / Serving
              </p>
              <p className="mt-1 text-base font-medium text-ink">
                {product.serves}
              </p>
            </div>
          </div>

          {/* Inclusions */}
          <div className="space-y-3 rounded-2xl border border-border/70 bg-surface/50 p-5 dark:border-white/10 dark:bg-white/[0.02]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
              Included With Order
            </p>
            <ul className="space-y-2.5 text-sm text-ink/85">
              {INCLUDED_ITEMS.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#243d32] dark:text-[#7cc49b]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#243d32] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#f4f7f5] transition hover:bg-[#1a2e25] dark:bg-[#315946]"
            >
              <span>Add to Event Proposal</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              href={`/menus/${product.categorySlug}`}
              className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-surface px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-ink transition hover:border-[#243d32]/40 dark:border-white/10"
            >
              <span>Explore {product.category}</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="mt-16 border-t border-border/70 pt-10 dark:border-white/10">
          <div className="flex items-end justify-between gap-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-muted">
              More From {product.category} &amp; Beyond
            </p>
            <Link
              href="/menus"
              className="text-xs font-semibold text-[#243d32] hover:underline dark:text-[#7cc49b]"
            >
              View all categories
            </Link>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {relatedProducts.map((item) => (
              <Link
                key={item.id}
                href={`/products/${item.slug}`}
                className="group overflow-hidden rounded-2xl border border-border/70 bg-surface/70 transition hover:border-[#243d32]/40 dark:border-white/10"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#243d32] dark:text-[#7cc49b]">
                    {item.category}
                  </p>
                  <h3 className="mt-1 line-clamp-1 font-serif text-lg font-medium text-ink">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-xs text-ink/75">{item.price}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}