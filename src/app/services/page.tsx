import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Check, ShieldCheck, Users } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { EveningCtaBanner } from "@/components/sections/EveningCtaBanner";
import { SERVICE_PACKAGES } from "@/data/services";
import {
  buildPageMetadata,
  fetchPage,
  fetchServices,
  mapApiServiceToStorefront,
} from "@/lib/api";

export async function generateMetadata(): Promise<Metadata> {
  const pageData = await fetchPage("services");
  const seo = pageData && pageData !== "not_found" ? pageData.seo : undefined;
  return buildPageMetadata(seo, {
    title: "Catering & Chef Services",
    description:
      "Full-service banquets, executive drop-offs, and private chef progressions prepared with certified Halal standards.",
  });
}

async function ServicesListContent() {
  const apiData = await fetchServices();
  const packages = apiData?.packages?.length
    ? apiData.packages.map(mapApiServiceToStorefront)
    : SERVICE_PACKAGES;

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border/70 pb-6 dark:border-white/10">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#243d32]/20 bg-[#243d32]/10 px-3.5 py-2 text-xs font-medium text-[#243d32] dark:border-[#7cc49b]/25 dark:bg-[#7cc49b]/12 dark:text-[#bfe7cf]">
          <ShieldCheck className="h-3.5 w-3.5" />
          100% Halal Certified
        </span>

        <Link
          href="/contact"
          className="group inline-flex items-center gap-1.5 rounded-full bg-[#243d32] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#f4f7f5] transition hover:bg-[#1a2e25] dark:bg-[#315946]"
        >
          <span>Request Proposal</span>
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {packages.map((service) => (
          <article
            key={service.slug}
            className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-border/70 bg-surface/70 transition hover:border-[#243d32]/45 dark:border-white/10 dark:bg-[#121614]"
          >
            <div>
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface">
                <Image
                  src={service.imageSrc}
                  alt={service.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 rounded-full bg-black/60 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-sm">
                  {service.eyebrow}
                </span>
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between gap-2 text-xs text-ink/70">
                  <span className="inline-flex items-center gap-1.5">
                    <Users className="h-3.5 w-3.5 text-[#243d32] dark:text-[#7cc49b]" />
                    {service.guestRange}
                  </span>
                  <span className="font-serif text-lg font-medium text-ink">
                    {service.startingPrice}
                  </span>
                </div>

                <h2 className="mt-3 font-serif text-2xl font-medium text-ink">
                  {service.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink/80">
                  {service.subtitle}
                </p>

                <ul className="mt-4 space-y-2 text-sm text-ink/85">
                  {service.highlights.slice(0, 3).map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#243d32] dark:text-[#7cc49b]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="border-t border-border/70 px-6 py-4 dark:border-white/10">
              <Link
                href={service.href ?? `/services/${service.slug}`}
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#243d32] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#f4f7f5] transition hover:bg-[#1a2e25] dark:bg-[#315946]"
              >
                <span>View Service Details</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default function ServicesPage() {
  return (
    <div className="bg-bg text-ink">
      <PageHeader
        eyebrow="Hospitality Formats"
        title="Catering & Chef Services"
        subtitle="Full-service banquets, executive drop-offs, and private chef progressions—all prepared with certified Halal standards."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services" },
        ]}
        imageSrc="/images/category/Party-Platters.jpg"
        imageAlt="Catering service formats"
      />

      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-4 py-16 text-sm text-ink-muted sm:px-6 lg:px-8">
            Loading services...
          </div>
        }
      >
        <ServicesListContent />
      </Suspense>

      <EveningCtaBanner />
    </div>
  );
}
