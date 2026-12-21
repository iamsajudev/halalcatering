import { PageHeader } from "@/components/layout/PageHeader";
import { EveningCtaBanner } from "@/components/sections/EveningCtaBanner";
import { EventsSection } from "@/components/sections/EventsSection";

export default function EventsPage() {
    return (
        <div className="bg-bg text-ink">
            <PageHeader
                eyebrow="Events & Occasions"
                title="Gatherings crafted around Halal hospitality"
                subtitle="From intimate chef-hosted dinners to full-scale weddings and executive summits, we plan menus and service around your room."
                breadcrumbs={[
                    { label: "Home", href: "/" },
                    { label: "Events" },
                ]}
                imageSrc="/images/category/Party-Platters.jpg"
                imageAlt="Event catering spread"
            />

            <EventsSection />

            <EveningCtaBanner />
        </div>
    );
}