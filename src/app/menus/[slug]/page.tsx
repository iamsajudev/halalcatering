import { Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Sparkles, Users } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { EveningCtaBanner } from "@/components/sections/EveningCtaBanner";
import {
  MENU_COLLECTIONS,
  getMenuCollectionBySlug,
  getMenuDishesByCategory,
} from "@/data/menus";

interface MenuSlugPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return MENU_COLLECTIONS.map((collection) => ({
    slug: collection.slug,
  }));
}

async function MenuSlugContent({ params }: MenuSlugPageProps) {
  const { slug } = await params;
  const collection = getMenuCollectionBySlug(slug);

  if (!collection) {
    notFound();
  }

  const dishes = getMenuDishesByCategory(collection.id);
  const otherCollections = MENU_COLLECTIONS.filter(
    (item) => item.slug !== collection.slug
  );

  return (
    <div className="bg-bg text-ink">
      <PageHeader
        eyebrow={collection.eyebrow}
        title={collection.title}
        subtitle={collection.subtitle}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Menus", href: "/menus" },
          { label: collection.title },
        ]}
        imageSrc={collection.imageSrc}
        imageAlt={collection.imageAlt}
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border/70 pb-6 dark:border-white/10">
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/menus"
              className="inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-surface px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-ink/80 transition hover:text-ink dark:border-white/10"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>All Menus</span>
            </Link>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-surface/60 px-3.5 py-2 text-xs text-ink/75 dark:border-white/10">
              <Users className="h-3.5 w-3.5" />
              {collection.minimumGuests}
            </span>
          </div>

          <div className="flex items-center gap-4">
            <span className="font-serif text-2xl font-medium text-ink">
              {collection.pricePerGuest}
            </span>
            <Link
              href="/#proposal"
              className="group inline-flex items-center gap-1.5 rounded-full bg-[#243d32] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#f4f7f5] transition hover:bg-[#1a2e25] dark:bg-[#315946]"
            >
              <span>Request Proposal</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>

        <div className="mt-10 grid items-center gap-8 rounded-3xl border border-border/70 bg-surface/60 p-6 dark:border-white/10 dark:bg-white/[0.02] lg:grid-cols-12 lg:p-8">
          <div className="space-y-4 lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#243d32]/20 bg-[#243d32]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#243d32] dark:border-[#7cc49b]/25 dark:bg-[#7cc49b]/12 dark:text-[#bfe7cf]">
              <Sparkles className="h-3 w-3" />
              Curated Collection
            </span>
            <h2 className="font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl">
              {collection.title}
            </h2>
            <p className="text-sm leading-relaxed text-ink/80 sm:text-base">
              {collection.subtitle}
            </p>
          </div>

          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-border/60 dark:border-white/10 lg:col-span-5">
            <Image
              src={collection.imageSrc}
              alt={collection.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {dishes.map((dish) => (
            <article
              key={dish.id}
              className="flex flex-col justify-between rounded-2xl border border-border/70 bg-surface/80 p-5 dark:border-white/10 dark:bg-[#121614]"
            >
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#243d32] dark:text-[#7cc49b]">
                  {dish.course}
                </p>
                <h3 className="mt-1.5 font-serif text-xl font-medium text-ink">
                  {dish.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/75">
                  {dish.description}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {dish.dietaryTags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-border/70 bg-bg px-2.5 py-0.5 text-[11px] text-ink/75 dark:border-white/10"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14 border-t border-border/70 pt-10 dark:border-white/10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-muted">
            Also Explore
          </p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {otherCollections.map((other) => (
              <Link
                key={other.slug}
                href={`/menus/${other.slug}`}
                className="group flex items-center justify-between rounded-2xl border border-border/70 bg-surface/60 p-5 transition hover:border-[#243d32]/40 dark:border-white/10"
              >
                <div>
                  <h3 className="font-serif text-2xl font-medium text-ink">
                    {other.title}
                  </h3>
                  <p className="mt-1 text-sm text-ink/70">
                    {other.pricePerGuest}
                  </p>
                </div>
                <ArrowUpRight className="h-5 w-5 text-ink/60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <EveningCtaBanner />
    </div>
  );
}

export default function MenuSlugPage({ params }: MenuSlugPageProps) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="h-72 animate-pulse rounded-3xl bg-surface/70" />
        </div>
      }
    >
      <MenuSlugContent params={params} />
    </Suspense>
  );
}