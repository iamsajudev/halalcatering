import Link from "next/link";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { FAQ_ITEMS, type FaqItem } from "@/data/faq";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { cn } from "@/lib/cn";

interface FaqSectionProps {
  items?: readonly FaqItem[];
  className?: string;
}

export function FaqSection({ items = FAQ_ITEMS, className }: FaqSectionProps) {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <section
      aria-labelledby="faq-heading"
      className={cn(
        "mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20",
        className
      )}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
        {/* Sticky Editorial Rail */}
        <aside className="space-y-5 rounded-3xl border border-border/70 bg-surface/70 p-6 dark:border-white/10 dark:bg-[#121614] lg:sticky lg:top-28 lg:col-span-4">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#243d32]/20 bg-[#243d32]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#243d32] dark:border-[#7cc49b]/25 dark:bg-[#7cc49b]/12 dark:text-[#bfe7cf]">
            <ShieldCheck className="h-3.5 w-3.5" />
            Answers & Planning
          </span>

          <h2
            id="faq-heading"
            className="font-serif text-3xl font-medium tracking-tight text-ink"
          >
            Common hospitality questions
          </h2>

          <p className="text-sm leading-relaxed text-ink/75">
            Need dates, custom headcounts, or Halal prep documentation for a
            venue? Send your brief and we will scope it directly.
          </p>

          <div className="flex flex-col gap-2.5 pt-2">
            <Link
              href="/contact"
              className="group inline-flex items-center justify-center gap-1.5 rounded-full bg-[#243d32] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#f4f7f5] transition hover:bg-[#1a2e25] dark:bg-[#315946]"
            >
              <span>Request a Proposal</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center justify-center rounded-full border border-border/70 bg-bg/70 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-ink transition hover:border-[#243d32]/40 dark:border-white/10"
            >
              Explore Services
            </Link>
          </div>
        </aside>

        {/* Interactive Questions */}
        <div className="lg:col-span-8">
          <FaqAccordion items={items} />
        </div>
      </div>
    </section>
  );
}