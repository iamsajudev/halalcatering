import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { EveningCtaBanner } from "@/components/sections/EveningCtaBanner";
import { TermsSection } from "@/components/sections/TermsSection";
import { TERMS_META, TERMS_SECTIONS } from "@/data/terms";

export const metadata: Metadata = {
    title: "Terms of Service | Catering & Hospitality",
    description:
        "Review website usage terms, proposal and booking conditions, venue responsibilities, and allergen disclosures.",
};

export default function TermsPage() {
    return (
        <div className="bg-bg text-ink">
            <PageHeader
                eyebrow={TERMS_META.eyebrow}
                title={TERMS_META.title}
                subtitle={TERMS_META.subtitle}
                breadcrumbs={[
                    { label: "Home", href: "/" },
                    { label: "Terms of Service" },
                ]}
                imageSrc="/images/category/Party-Platters.jpg"
                imageAlt="Catering hospitality service"
            />

            <TermsSection sections={TERMS_SECTIONS} />

            <EveningCtaBanner />
        </div>
    );
}