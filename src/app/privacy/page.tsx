import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { EveningCtaBanner } from "@/components/sections/EveningCtaBanner";
import { PrivacyPolicySection } from "@/components/sections/PrivacyPolicySection";
import {
    PRIVACY_POLICY_META,
    PRIVACY_POLICY_SECTIONS,
} from "@/data/privacy-policy";

export const metadata: Metadata = {
    title: "Privacy Policy | Catering & Hospitality",
    description:
        "Learn how inquiry details, dietary preferences, cookies, and analytics are handled and how to submit privacy requests.",
};

export default function PrivacyPage() {
    return (
        <div className="bg-bg text-ink">
            <PageHeader
                eyebrow={PRIVACY_POLICY_META.eyebrow}
                title={PRIVACY_POLICY_META.title}
                subtitle={PRIVACY_POLICY_META.subtitle}
                breadcrumbs={[
                    { label: "Home", href: "/" },
                    { label: "Privacy Policy" },
                ]}
                imageSrc="/images/category/Party-Platters.jpg"
                imageAlt="Catering hospitality service"
            />

            <PrivacyPolicySection sections={PRIVACY_POLICY_SECTIONS} />

            <EveningCtaBanner />
        </div>
    );
}