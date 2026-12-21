import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Leaf,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import type { CateringProduct, MenuCategory } from "@/data/menus";
import { cn } from "@/lib/cn";

interface MenuCategorySectionProps {
  category: MenuCategory;
  products: CateringProduct[];
  recommendedProducts: CateringProduct[];
  otherCategories: MenuCategory[];
  className?: string;
}

export function MenuCategorySection({
  category,
  products,
  recommendedProducts,
  otherCategories,
  className,
}: MenuCategorySectionProps) {
  const courses = Array.from(new Set(products.map((item) => item.course)));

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
            href="/menus"
            className="inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-surface px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-ink/80 transition hover:text-ink dark:border-white/10"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>All Categories</span>
          </Link>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-surface/60 px-3.5 py-2 text-xs text-ink/75 dark:border-white/10">
            <Users className="h-3.5 w-3.5" />
            {category.itemCountLabel}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#243d32]/20 bg-[#243d32]/10 px-3.5 py-2 text-xs font-medium text-[#243d32] dark:border-[#7cc49b]/25 dark:bg-[#7cc49b]/12 dark:text-[#bfe7cf]">
            <ShieldCheck className="h-3.5 w-3.5" />
            100% Halal Certified
          </span>
        </div>

        <Link
          href="/contact"
          className="group inline-flex items-center gap-1.5 rounded-full bg-[#243d32] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#f4f7f5] transition hover:bg-[#1a2e25] dark:bg-[#315946]"
        >
          <span>Request Proposal</span>
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>

      {/* Category Intro Banner */}
      <div className="mt-10 grid items-center gap-8 rounded-3xl border border-border/70 bg-surface/60 p-6 dark:border-white/10 dark:bg-white/[0.02] lg:grid-cols-12 lg:p-8">
        <div className="space-y-4 lg:col-span-7">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#243d32]/20 bg-[#243d32]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#243d32] dark:border-[#7cc49b]/25 dark:bg-[#7cc49b]/12 dark:text-[#bfe7cf]">
            <Sparkles className="h-3 w-3" />
            {products.length} {products.length === 1 ? "Product" : "Products"} in{" "}
            {category.title}
          </span>
          <h2 className="font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl">
            {category.title}
          </h2>
          <p className="text-sm leading-relaxed text-ink/80 sm:text-base">
            {category.description}
          </p>
          {courses.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-1">
              {courses.map((course) => (
                <span
                  key={course}
                  className="rounded-full border border-border/70 bg-bg px-3 py-1 text-[11px] font-medium text-ink/80 dark:border-white/10"
                >
                  {course}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-border/60 dark:border-white/10 lg:col-span-5">
          <Image
            src={category.image}
            alt={category.title}
            fill
            sizes="(max-width: 1024px) 100vw, 40vw"
            className="object-cover"
          />
        </div>
      </div>

      {/* Category Products Grid */}
      {products.length > 0 ? (
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <Link
              key={product.id}
              href={`/products/${product.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border/70 bg-surface/80 transition hover:border-[#243d32]/45 hover:shadow-[0_18px_40px_-22px_rgba(0,0,0,0.65)] dark:border-white/10 dark:bg-[#121614] dark:hover:border-[#7cc49b]/35"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/10"
                />
                <span className="absolute left-3 top-3 rounded-full bg-black/60 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-sm">
                  {product.tag}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#243d32] dark:text-[#7cc49b]">
                    {product.course}
                  </p>
                  <h3 className="mt-1.5 font-serif text-2xl font-medium text-ink">
                    {product.name}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink/75">
                    {product.description}
                  </p>
                </div>

                <div className="mt-4 space-y-3 border-t border-border/70 pt-3.5 dark:border-white/10">
                  <div className="flex flex-wrap gap-1.5">
                    {product.dietaryTags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1 rounded-full border border-border/70 bg-bg px-2.5 py-0.5 text-[11px] text-ink/75 dark:border-white/10"
                      >
                        {tag.toLowerCase().includes("vegan") ||
                        tag.toLowerCase().includes("veg") ? (
                          <Leaf className="h-2.5 w-2.5 text-[#243d32] dark:text-[#7cc49b]" />
                        ) : null}
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold text-ink">
                        {product.price}
                      </p>
                      <p className="text-[11px] text-ink/65">
                        {product.serves}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#243d32] px-3 py-1.5 text-[11px] font-semibold text-white transition group-hover:bg-[#1a2e25] dark:bg-[#315946]">
                      <span>View Details</span>
                      <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="mt-10 rounded-2xl border border-border/70 bg-surface/60 p-8 text-center dark:border-white/10">
          <p className="text-sm text-ink/75">
            No products added under {category.title} yet.
          </p>
          <Link
            href="/menus"
            className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#243d32] px-5 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-white dark:bg-[#315946]"
          >
            <span>Browse All Categories</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      )}

      {/* Recommended Pairings */}
      {recommendedProducts.length > 0 && (
        <div className="mt-14 border-t border-border/70 pt-10 dark:border-white/10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-muted">
            Pair With Your Order
          </p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {recommendedProducts.map((item) => (
              <Link
                key={item.id}
                href={`/products/${item.slug}`}
                className="group overflow-hidden rounded-2xl border border-border/70 bg-surface/60 transition hover:border-[#243d32]/40 dark:border-white/10"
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

      {/* Other Categories */}
      {otherCategories.length > 0 && (
        <div className="mt-14 border-t border-border/70 pt-10 dark:border-white/10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-muted">
            Also Explore Categories
          </p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {otherCategories.map((other) => (
              <Link
                key={other.slug}
                href={other.href}
                className="group flex items-center justify-between rounded-2xl border border-border/70 bg-surface/60 p-5 transition hover:border-[#243d32]/40 dark:border-white/10"
              >
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#243d32] dark:text-[#7cc49b]">
                    {other.index}
                  </p>
                  <h3 className="mt-0.5 font-serif text-xl font-medium text-ink">
                    {other.title}
                  </h3>
                  <p className="mt-1 text-xs text-ink/70">
                    {other.itemCountLabel}
                  </p>
                </div>
                <ArrowUpRight className="h-5 w-5 text-ink/60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink" />
              </Link>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}