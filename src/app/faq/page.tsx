import { Suspense } from "react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { EveningCtaBanner } from "@/components/sections/EveningCtaBanner";
import { FaqSection } from "@/components/sections/FaqSection";
import { FAQ_ITEMS } from "@/data/faq";
import { buildPageMetadata, fetchPage } from "@/lib/api";

export async function generateMetadata(): Promise<Metadata> {
  const pageData = await fetchPage("faq");
  const seo = pageData && pageData !== "not_found" ? pageData.seo : undefined;
  return buildPageMetadata(seo, {
    title: "FAQ",
    description:
      "Answers on Halal certification, dietary accommodations, booking lead times, deposits, and service formats.",
  });
}

async function FaqContent() {
  const pageData = await fetchPage("faq");
  const apiFaqs =
    pageData && pageData !== "not_found" && pageData.faqs?.length
      ? pageData.faqs.map((faq) => ({
          id: String(faq.id),
          category: faq.category as (typeof FAQ_ITEMS)[number]["category"],
          question: faq.question,
          answer: faq.answer,
        }))
      : FAQ_ITEMS;

  return <FaqSection items={apiFaqs} />;
}

export default function FaqPage() {
  return (
    <div className="bg-bg text-ink">
      <PageHeader
        eyebrow="Frequently Asked Questions"
        title="Planning With Clarity"
        subtitle="Everything you need to know before locking dates, menus, and service formats."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "FAQ" },
        ]}
        imageSrc="/images/category/Party-Platters.jpg"
        imageAlt="Catering setup and hospitality details"
      />

      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-4 py-16 text-sm text-ink-muted sm:px-6 lg:px-8">
            Loading FAQs...
          </div>
        }
      >
        <FaqContent />
      </Suspense>

      <EveningCtaBanner />
    </div>
  );
}
