import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { EveningCtaBanner } from "@/components/sections/EveningCtaBanner";
import { FaqSection } from "@/components/sections/FaqSection";
import { FAQ_ITEMS } from "@/data/faq";

export const metadata: Metadata = {
  title: "FAQ | Catering & Hospitality",
  description:
    "Answers on Halal certification, dietary accommodations, booking lead times, deposits, and service formats.",
};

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

      <FaqSection items={FAQ_ITEMS} />

      <EveningCtaBanner />
    </div>
  );
}