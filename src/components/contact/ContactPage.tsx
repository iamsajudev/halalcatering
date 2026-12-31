"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
    ArrowUpRight,
    CheckCircle2,
    Clock,
    Mail,
    MapPin,
    Phone,
    Send,
    ShieldCheck,
} from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { MENU_CATEGORIES } from "@/data/menus";
import { SITE_META } from "@/data/navigation";
import { SERVICE_PACKAGES } from "@/data/services";
import { useSiteData } from "@/components/layout/SiteDataProvider";
import { ApiError, submitContact } from "@/lib/api";
import { cn } from "@/lib/cn";

interface ContactFormState {
    name: string;
    email: string;
    phone: string;
    eventDate: string;
    guestCount: string;
    serviceSlug: string;
    categorySlug: string;
    message: string;
}

const INITIAL_FORM: ContactFormState = {
    name: "",
    email: "",
    phone: "",
    eventDate: "",
    guestCount: "",
    serviceSlug: SERVICE_PACKAGES[0]?.slug ?? "",
    categorySlug: MENU_CATEGORIES[0]?.slug ?? "",
    message: "",
};

export default function ContactPage() {
    const siteData = useSiteData();
    const [form, setForm] = useState<ContactFormState>(INITIAL_FORM);
    const [submittedRef, setSubmittedRef] = useState<string | null>(null);
    const [submitting, setSubmitting] = useState(false);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);

    const brand = siteData?.site.brand || SITE_META.brand;
    const description = siteData?.site.description || SITE_META.description;
    const phoneDisplay = siteData?.site.phone_display || SITE_META.phoneDisplay;
    const phoneHref = siteData?.site.phone_href || SITE_META.phoneHref;
    const email = siteData?.site.email || SITE_META.email;
    const address = siteData?.site.address || SITE_META.address;
    const hours = siteData?.site.hours || SITE_META.hours;

    const servicesList = siteData?.services_summary?.length
        ? siteData.services_summary
        : SERVICE_PACKAGES.map((pkg) => ({ slug: pkg.slug, title: pkg.title }));
    const categoriesList = siteData?.categories_summary?.length
        ? siteData.categories_summary
        : MENU_CATEGORIES.map((cat) => ({ slug: cat.slug, title: cat.title }));

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setErrorMessage(null);
        setSubmitting(true);

        try {
            const response = await submitContact({
                name: form.name,
                email: form.email,
                phone: form.phone || undefined,
                event_date: form.eventDate || undefined,
                guest_count: form.guestCount ? Number(form.guestCount) : undefined,
                service_slug: form.serviceSlug || undefined,
                category_slug: form.categorySlug || undefined,
                message: form.message,
            });
            setSubmittedRef(response.reference_number);
        } catch (err) {
            if (err instanceof ApiError) {
                const firstFieldError = Object.values(err.errors)[0]?.[0];
                setErrorMessage(firstFieldError || err.message);
            } else {
                setErrorMessage(
                    "Unable to send your inquiry right now. Please try again."
                );
            }
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="bg-bg text-ink">
            <PageHeader
                eyebrow="Contact & Inquiries"
                title="Let's plan your table"
                subtitle="Share your event date, guest count, and dietary needs. Our hospitality team replies within one business day."
                breadcrumbs={[
                    { label: "Home", href: "/" },
                    { label: "Contact" },
                ]}
                imageSrc="/images/category/Themed-Menus.jpg"
                imageAlt="Halal Catering table setup"
            />

            <section className="mx-auto max-w-7xl py-10">
                <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
                    {/* Left Column: Direct Details & Standards */}
                    <div className="space-y-6 lg:col-span-5">
                        <div className="rounded-3xl border border-border/70 bg-surface/70 p-6 dark:border-white/10 dark:bg-[#121614] sm:p-8">
                            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#243d32] dark:text-[#7cc49b]">
                                Direct Hospitality Desk
                            </p>
                            <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-ink">
                                {brand}
                            </h2>
                            <p className="mt-2 text-sm leading-relaxed text-ink/75">
                                {description}
                            </p>

                            <div className="mt-6 space-y-4 border-t border-border/70 pt-6 text-sm dark:border-white/10">
                                <a
                                    href={phoneHref}
                                    className="group flex items-start gap-3.5 rounded-2xl border border-border/60 bg-bg/70 p-3.5 transition hover:border-[#243d32]/40 dark:border-white/10"
                                >
                                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#243d32] dark:text-[#7cc49b]" />
                                    <div>
                                        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                                            Phone
                                        </p>
                                        <p className="mt-0.5 font-medium text-ink group-hover:underline">
                                            {phoneDisplay}
                                        </p>
                                    </div>
                                </a>

                                <a
                                    href={`mailto:${email}`}
                                    className="group flex items-start gap-3.5 rounded-2xl border border-border/60 bg-bg/70 p-3.5 transition hover:border-[#243d32]/40 dark:border-white/10"
                                >
                                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#243d32] dark:text-[#7cc49b]" />
                                    <div>
                                        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                                            Email
                                        </p>
                                        <p className="mt-0.5 font-medium text-ink group-hover:underline">
                                            {email}
                                        </p>
                                    </div>
                                </a>

                                <div className="flex items-start gap-3.5 rounded-2xl border border-border/60 bg-bg/70 p-3.5 dark:border-white/10">
                                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#243d32] dark:text-[#7cc49b]" />
                                    <div>
                                        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                                            Kitchen &amp; Studio
                                        </p>
                                        <p className="mt-0.5 font-medium text-ink">
                                            {address}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3.5 rounded-2xl border border-border/60 bg-bg/70 p-3.5 dark:border-white/10">
                                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#243d32] dark:text-[#7cc49b]" />
                                    <div>
                                        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                                            Hours
                                        </p>
                                        <p className="mt-0.5 font-medium text-ink">
                                            {hours}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>


                    </div>

                    {/* Right Column: Proposal / Contact Form */}
                    <div className="lg:col-span-7">
                        <motion.div
                            initial={{ opacity: 0, y: 14 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4 }}
                            className="rounded-3xl border border-border/70 bg-surface/70 p-6 dark:border-white/10 dark:bg-[#121614] sm:p-8"
                        >
                            {submittedRef ? (
                                <div className="py-10 text-center">
                                    <CheckCircle2 className="mx-auto h-12 w-12 text-[#243d32] dark:text-[#7cc49b]" />
                                    <h2 className="mt-4 font-serif text-3xl font-medium text-ink">
                                        Inquiry received
                                    </h2>
                                    <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink/75">
                                        Thank you, {form.name || "guest"}. Reference{" "}
                                        <span className="font-mono font-semibold text-[#243d32] dark:text-[#7cc49b]">
                                            {submittedRef}
                                        </span>
                                        . We&apos;ve noted your request for{" "}
                                        <span className="font-medium text-ink">
                                            {form.guestCount || "your event"}
                                        </span>{" "}
                                        and will follow up at{" "}
                                        <span className="font-medium text-ink">
                                            {form.email || email}
                                        </span>
                                        .
                                    </p>
                                    <div className="mt-6 flex flex-wrap justify-center gap-3">
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setForm(INITIAL_FORM);
                                                setSubmittedRef(null);
                                                setErrorMessage(null);
                                            }}
                                            className="rounded-full bg-[#243d32] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-[#1a2e25] dark:bg-[#315946]"
                                        >
                                            Send Another Note
                                        </button>
                                        <Link
                                            href="/menus"
                                            className="rounded-full border border-border/70 bg-bg px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-ink transition hover:border-[#243d32]/40 dark:border-white/10"
                                        >
                                            Browse Menus
                                        </Link>
                                    </div>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-5">
                                    <div>
                                        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#243d32] dark:text-[#7cc49b]">
                                            Event Request
                                        </p>
                                        <h2 className="mt-1.5 font-serif text-3xl font-medium text-ink">
                                            Request a catering proposal
                                        </h2>
                                    </div>

                                    <div className="grid gap-4 sm:grid-cols-2">
                                        <label className="block space-y-1.5 text-xs font-medium text-ink/80">
                                            <span>Full Name *</span>
                                            <input
                                                type="text"
                                                required
                                                value={form.name}
                                                onChange={(e) =>
                                                    setForm((prev) => ({ ...prev, name: e.target.value }))
                                                }
                                                placeholder="Amina Rahman"
                                                className="w-full rounded-xl border border-border/80 bg-bg px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-[#243d32] focus:outline-none dark:border-white/10"
                                            />
                                        </label>

                                        <label className="block space-y-1.5 text-xs font-medium text-ink/80">
                                            <span>Email Address *</span>
                                            <input
                                                type="email"
                                                required
                                                value={form.email}
                                                onChange={(e) =>
                                                    setForm((prev) => ({ ...prev, email: e.target.value }))
                                                }
                                                placeholder="amina@example.com"
                                                className="w-full rounded-xl border border-border/80 bg-bg px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-[#243d32] focus:outline-none dark:border-white/10"
                                            />
                                        </label>
                                    </div>

                                    <div className="grid gap-4 sm:grid-cols-3">
                                        <label className="block space-y-1.5 text-xs font-medium text-ink/80">
                                            <span>Phone</span>
                                            <input
                                                type="tel"
                                                value={form.phone}
                                                onChange={(e) =>
                                                    setForm((prev) => ({ ...prev, phone: e.target.value }))
                                                }
                                                placeholder="(843) 555-0199"
                                                className="w-full rounded-xl border border-border/80 bg-bg px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-[#243d32] focus:outline-none dark:border-white/10"
                                            />
                                        </label>

                                        <label className="block space-y-1.5 text-xs font-medium text-ink/80">
                                            <span>Event Date</span>
                                            <input
                                                type="date"
                                                value={form.eventDate}
                                                onChange={(e) =>
                                                    setForm((prev) => ({
                                                        ...prev,
                                                        eventDate: e.target.value,
                                                    }))
                                                }
                                                className="w-full rounded-xl border border-border/80 bg-bg px-4 py-2.5 text-sm text-ink focus:border-[#243d32] focus:outline-none dark:border-white/10"
                                            />
                                        </label>

                                        <label className="block space-y-1.5 text-xs font-medium text-ink/80">
                                            <span>Estimated Guests</span>
                                            <input
                                                type="number"
                                                min={1}
                                                value={form.guestCount}
                                                onChange={(e) =>
                                                    setForm((prev) => ({
                                                        ...prev,
                                                        guestCount: e.target.value,
                                                    }))
                                                }
                                                placeholder="45"
                                                className="w-full rounded-xl border border-border/80 bg-bg px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-[#243d32] focus:outline-none dark:border-white/10"
                                            />
                                        </label>
                                    </div>

                                    <div className="grid gap-4 sm:grid-cols-2">
                                        <label className="block space-y-1.5 text-xs font-medium text-ink/80">
                                            <span>Service Format</span>
                                            <select
                                                value={form.serviceSlug}
                                                onChange={(e) =>
                                                    setForm((prev) => ({
                                                        ...prev,
                                                        serviceSlug: e.target.value,
                                                    }))
                                                }
                                                className="w-full rounded-xl border border-border/80 bg-bg px-4 py-2.5 text-sm text-ink focus:border-[#243d32] focus:outline-none dark:border-white/10"
                                            >
                                                {servicesList.map((pkg) => (
                                                    <option key={pkg.slug} value={pkg.slug}>
                                                        {pkg.title}
                                                    </option>
                                                ))}
                                            </select>
                                        </label>

                                        <label className="block space-y-1.5 text-xs font-medium text-ink/80">
                                            <span>Primary Menu Category</span>
                                            <select
                                                value={form.categorySlug}
                                                onChange={(e) =>
                                                    setForm((prev) => ({
                                                        ...prev,
                                                        categorySlug: e.target.value,
                                                    }))
                                                }
                                                className="w-full rounded-xl border border-border/80 bg-bg px-4 py-2.5 text-sm text-ink focus:border-[#243d32] focus:outline-none dark:border-white/10"
                                            >
                                                {categoriesList.map((category) => (
                                                    <option key={category.slug} value={category.slug}>
                                                        {category.title}
                                                    </option>
                                                ))}
                                            </select>
                                        </label>
                                    </div>

                                    <label className="block space-y-1.5 text-xs font-medium text-ink/80">
                                        <span>Venue, Dietary Notes &amp; Vision *</span>
                                        <textarea
                                            required
                                            rows={4}
                                            value={form.message}
                                            onChange={(e) =>
                                                setForm((prev) => ({ ...prev, message: e.target.value }))
                                            }
                                            placeholder="Tell us about your venue, timing, vegetarian/gluten-free guests, or favorite dishes..."
                                            className={cn(
                                                "w-full rounded-xl border border-border/80 bg-bg px-4 py-3 text-sm text-ink placeholder:text-ink-muted focus:border-[#243d32] focus:outline-none dark:border-white/10"
                                            )}
                                        />
                                    </label>

                                    {errorMessage && (
                                        <p className="rounded-xl border border-[#9b2c2c]/30 bg-[#9b2c2c]/10 px-4 py-2.5 text-xs font-medium text-[#9b2c2c] dark:border-[#f59e9e]/30 dark:bg-[#f59e9e]/10 dark:text-[#f59e9e]">
                                            {errorMessage}
                                        </p>
                                    )}

                                    <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                                        <p className="text-xs text-ink/65">
                                            Prefer to explore first?{" "}
                                            <Link
                                                href="/menus"
                                                className="font-semibold text-[#243d32] hover:underline dark:text-[#7cc49b]"
                                            >
                                                View all 9 categories
                                            </Link>
                                        </p>

                                        <button
                                            type="submit"
                                            disabled={submitting}
                                            className="group inline-flex items-center gap-2 rounded-full bg-[#243d32] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#f4f7f5] transition hover:bg-[#1a2e25] disabled:opacity-60 dark:bg-[#315946]"
                                        >
                                            <Send className="h-3.5 w-3.5" />
                                            <span>{submitting ? "Sending..." : "Send Inquiry"}</span>
                                            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                                        </button>
                                    </div>
                                </form>
                            )}
                        </motion.div>
                    </div>
                </div>
                <div className="rounded-2xl mt-10 border border-[#243d32]/25 bg-[#243d32]/10 p-5 dark:border-[#7cc49b]/25 dark:bg-[#7cc49b]/10">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#243d32] dark:text-[#bfe7cf]">
                        <ShieldCheck className="h-4 w-4" />
                        <span>100% Halal &amp; Allergen Care</span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-ink/80">
                        Every tray is prepared with verified Halal sourcing, separate
                        prep protocols, and clear dietary labels for guests.
                    </p>
                </div>
            </section>
        </div>
    );
}