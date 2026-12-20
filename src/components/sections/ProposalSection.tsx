"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, type Resolver } from "react-hook-form";
import { motion } from "framer-motion";
import {
    Check,
    ChevronDown,
    Clock,
    Mail,
    Phone,
    Sparkles,
    Utensils,
} from "lucide-react";
import {
    bookingProposalSchema,
    type BookingProposalInput,
} from "@/lib/bookingSchema";
import { useBookingStore } from "@/store/useBookingStore";
import { cn } from "@/lib/cn";

const easeCurve = [0.22, 1, 0.36, 1] as const;

const OCCASIONS = [
    "Private Dinner",
    "Anniversary",
    "Birthday Celebration",
    "Wedding / Rehearsal",
    "Corporate / Launch",
    "Cocktail Party",
];

const GUEST_OPTIONS = [
    { label: "2–6 guests", value: 4 },
    { label: "8–12 guests", value: 10 },
    { label: "15–25 guests", value: 20 },
    { label: "30–60 guests", value: 40 },
    { label: "60+ guests", value: 80 },
];

const BUDGET_RANGES = [
    "$1,500 – $3,000",
    "$3,000 – $6,000",
    "$6,000 – $15,000",
    "$15,000 – $35,000",
    "$35,000+",
];

const EXPERIENCES = [
    "Seasonal Tasting Menu",
    "Sharing Table (Family Style)",
    "Plant-Based Dinner",
    "Cocktail Hour & Craft Bar",
    "Full-Service Event Catering",
];

function createReferenceCode(): string {
    const stamp = Date.now().toString(36).toUpperCase().slice(-5);
    return `SVR-${stamp}`;
}

interface ProposalSectionProps {
    backgroundImage?: string;
    phoneDisplay?: string;
    email?: string;
    className?: string;
}

export function ProposalSection({
    backgroundImage = "/images/proposal-toast-bg.jpg",
    phoneDisplay = "(843) 555-0147",
    email = "hello@savrio.com",
    className,
}: ProposalSectionProps) {
    const draft = useBookingStore((s) => s.draft);
    const updateDraft = useBookingStore((s) => s.updateDraft);
    const [submittedReference, setSubmittedReference] = useState<string | null>(
        null
    );

    const resolver = zodResolver(
        bookingProposalSchema
    ) as unknown as Resolver<BookingProposalInput>;

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm<BookingProposalInput>({
        resolver,
        defaultValues: {
            name: draft.customerName || "",
            email: draft.email || "",
            eventDate: draft.eventDate || "",
            venue: draft.venue || "",
            occasion: draft.occasion || "",
            guestCount: draft.guestCount || 12,
            budgetRange: draft.budgetRange || "",
            experience: draft.experience || "",
            dietaryNotes: draft.dietaryNotes || "",
        },
    });

    useEffect(() => {
        reset((prev) => ({
            ...prev,
            name: draft.customerName || prev.name,
            email: draft.email || prev.email,
            eventDate: draft.eventDate || prev.eventDate,
            guestCount: draft.guestCount || prev.guestCount,
            venue: draft.venue || prev.venue,
            experience: draft.experience || prev.experience,
            occasion: draft.occasion || prev.occasion,
            budgetRange: draft.budgetRange || prev.budgetRange,
            dietaryNotes: draft.dietaryNotes || prev.dietaryNotes,
        }));
    }, [
        draft.customerName,
        draft.email,
        draft.eventDate,
        draft.guestCount,
        draft.venue,
        draft.experience,
        draft.occasion,
        draft.budgetRange,
        draft.dietaryNotes,
        reset,
    ]);

    const onSubmit = async (values: BookingProposalInput) => {
        updateDraft({
            customerName: values.name,
            email: values.email,
            eventDate: values.eventDate,
            venue: values.venue,
            occasion: values.occasion,
            guestCount: values.guestCount,
            budgetRange: values.budgetRange,
            experience: values.experience,
            dietaryNotes: values.dietaryNotes ?? "",
            notes: values.dietaryNotes ?? "",
        });
        await new Promise((resolve) => setTimeout(resolve, 450));
        setSubmittedReference(createReferenceCode());
    };

    return (
        <section
            id="proposal"
            aria-labelledby="proposal-heading"
            className={cn(
                "relative w-full overflow-hidden bg-[#3c1922] py-20 text-white dark:bg-[#231016] sm:py-24 lg:py-28",
                className
            )}
        >
            <Image
                src={backgroundImage}
                alt=""
                fill
                sizes="100vw"
                className="object-cover object-center opacity-45"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#4d1824]/90 via-[#38141d]/85 to-[#220c12]/92"
            />

            <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.55, ease: easeCurve }}
                    className="lg:col-span-5"
                >
                    <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#e7cfd5]">
                        Request a Proposal
                    </p>

                    <h2
                        id="proposal-heading"
                        className="mt-3 font-sans text-4xl font-semibold leading-[1.06] tracking-tight text-white sm:text-5xl"
                    >
                        Tell us what you&apos;re celebrating.
                    </h2>

                    <p className="mt-4 max-w-md text-sm leading-relaxed text-white/80">
                        Share the details of your evening and we will send a tailored menu
                        proposal, a clear quote and the next steps to hold your date.
                    </p>

                    <ul className="mt-7 space-y-3 text-sm text-white/90">
                        <li className="flex items-center gap-3">
                            <Clock className="h-4 w-4 text-[#e7cfd5]" />
                            <span>Reply within one business day</span>
                        </li>
                        <li className="flex items-center gap-3">
                            <Utensils className="h-4 w-4 text-[#e7cfd5]" />
                            <span>Menus written for your guests</span>
                        </li>
                        <li className="flex items-center gap-3">
                            <Sparkles className="h-4 w-4 text-[#e7cfd5]" />
                            <span>Every dietary need handled</span>
                        </li>
                    </ul>

                    <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-white/15 pt-5 text-xs text-white/85">
                        <a
                            href="tel:+18435550147"
                            className="inline-flex items-center gap-1.5 hover:text-white"
                        >
                            <Phone className="h-3.5 w-3.5" />
                            <span>{phoneDisplay}</span>
                        </a>
                        <span aria-hidden="true">·</span>
                        <a
                            href={`mailto:${email}`}
                            className="inline-flex items-center gap-1.5 hover:text-white"
                        >
                            <Mail className="h-3.5 w-3.5" />
                            <span>{email}</span>
                        </a>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.55, delay: 0.08, ease: easeCurve }}
                    className="lg:col-span-7"
                >
                    <div className="rounded-3xl border border-black/10 bg-[#f6f3eb] p-6 text-[#18221c] shadow-[0_28px_70px_rgba(0,0,0,0.45)] dark:border-white/10 dark:bg-[#19201c] dark:text-[#eef3f0] sm:p-8 lg:p-9">
                        {submittedReference ? (
                            <div className="py-8 text-center">
                                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#243d32] text-white dark:bg-[#2f5241]">
                                    <Check className="h-6 w-6" />
                                </div>
                                <h3 className="mt-4 font-serif text-3xl font-medium text-[#17211b] dark:text-white">
                                    Proposal request received
                                </h3>
                                <p className="mt-2 text-sm text-[#54645b] dark:text-[#a6b2ab]">
                                    Reference{" "}
                                    <span className="font-mono font-semibold text-[#17211b] dark:text-white">
                                        {submittedReference}
                                    </span>
                                    . Our culinary coordinator will reply within one business day.
                                </p>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setSubmittedReference(null);
                                        reset();
                                    }}
                                    className="mt-6 inline-flex items-center justify-center rounded-full bg-[#4a1824] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#361019]"
                                >
                                    Send Another Inquiry
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit(onSubmit)} noValidate>
                                <h3 className="font-sans text-xl font-semibold tracking-tight text-[#17211b] dark:text-white">
                                    Your event details
                                </h3>
                                <p className="mt-1 text-xs text-[#64736a] dark:text-[#98a89f]">
                                    Takes about two minutes. Nothing is booked until you approve
                                    the menu.
                                </p>

                                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                                    <div>
                                        <label
                                            htmlFor="proposal-name"
                                            className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#53665b] dark:text-[#8fa397]"
                                        >
                                            Name
                                        </label>
                                        <input
                                            id="proposal-name"
                                            type="text"
                                            placeholder="Your name"
                                            {...register("name")}
                                            className="mt-1.5 h-11 w-full rounded-xl border border-[#18221c]/12 bg-white px-3.5 text-sm text-[#18221c] placeholder:text-[#8a978f] focus:border-[#4a1824] focus:outline-none dark:border-white/12 dark:bg-[#121714] dark:text-white dark:placeholder:text-[#78887f]"
                                        />
                                        {errors.name && (
                                            <p className="mt-1 text-xs text-[#9b2c2c] dark:text-[#f59e9e]">
                                                {errors.name.message}
                                            </p>
                                        )}
                                    </div>

                                    <div>
                                        <label
                                            htmlFor="proposal-email"
                                            className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#53665b] dark:text-[#8fa397]"
                                        >
                                            Email
                                        </label>
                                        <input
                                            id="proposal-email"
                                            type="email"
                                            placeholder="you@email.com"
                                            {...register("email")}
                                            className="mt-1.5 h-11 w-full rounded-xl border border-[#18221c]/12 bg-white px-3.5 text-sm text-[#18221c] placeholder:text-[#8a978f] focus:border-[#4a1824] focus:outline-none dark:border-white/12 dark:bg-[#121714] dark:text-white dark:placeholder:text-[#78887f]"
                                        />
                                        {errors.email && (
                                            <p className="mt-1 text-xs text-[#9b2c2c] dark:text-[#f59e9e]">
                                                {errors.email.message}
                                            </p>
                                        )}
                                    </div>

                                    <div>
                                        <label
                                            htmlFor="proposal-date"
                                            className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#53665b] dark:text-[#8fa397]"
                                        >
                                            Event Date
                                        </label>
                                        <input
                                            id="proposal-date"
                                            type="date"
                                            {...register("eventDate")}
                                            className="mt-1.5 h-11 w-full rounded-xl border border-[#18221c]/12 bg-white px-3.5 text-sm text-[#18221c] [color-scheme:light] focus:border-[#4a1824] focus:outline-none dark:border-white/12 dark:bg-[#121714] dark:text-white dark:[color-scheme:dark]"
                                        />
                                        {errors.eventDate && (
                                            <p className="mt-1 text-xs text-[#9b2c2c] dark:text-[#f59e9e]">
                                                {errors.eventDate.message}
                                            </p>
                                        )}
                                    </div>

                                    <div>
                                        <label
                                            htmlFor="proposal-venue"
                                            className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#53665b] dark:text-[#8fa397]"
                                        >
                                            Location
                                        </label>
                                        <input
                                            id="proposal-venue"
                                            type="text"
                                            placeholder="Home, villa or venue"
                                            {...register("venue")}
                                            className="mt-1.5 h-11 w-full rounded-xl border border-[#18221c]/12 bg-white px-3.5 text-sm text-[#18221c] placeholder:text-[#8a978f] focus:border-[#4a1824] focus:outline-none dark:border-white/12 dark:bg-[#121714] dark:text-white dark:placeholder:text-[#78887f]"
                                        />
                                        {errors.venue && (
                                            <p className="mt-1 text-xs text-[#9b2c2c] dark:text-[#f59e9e]">
                                                {errors.venue.message}
                                            </p>
                                        )}
                                    </div>

                                    <div>
                                        <label
                                            htmlFor="proposal-occasion"
                                            className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#53665b] dark:text-[#8fa397]"
                                        >
                                            Occasion
                                        </label>
                                        <div className="relative mt-1.5">
                                            <select
                                                id="proposal-occasion"
                                                {...register("occasion")}
                                                className="h-11 w-full appearance-none rounded-xl border border-[#18221c]/12 bg-white pl-3.5 pr-9 text-sm text-[#18221c] [color-scheme:light] focus:border-[#4a1824] focus:outline-none dark:border-white/12 dark:bg-[#121714] dark:text-white dark:[color-scheme:dark]"
                                            >
                                                <option value="">Choose an occasion</option>
                                                {OCCASIONS.map((occ) => (
                                                    <option key={occ} value={occ}>
                                                        {occ}
                                                    </option>
                                                ))}
                                            </select>
                                            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64736a]" />
                                        </div>
                                        {errors.occasion && (
                                            <p className="mt-1 text-xs text-[#9b2c2c] dark:text-[#f59e9e]">
                                                {errors.occasion.message}
                                            </p>
                                        )}
                                    </div>

                                    <div>
                                        <label
                                            htmlFor="proposal-guests"
                                            className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#53665b] dark:text-[#8fa397]"
                                        >
                                            Guest Count
                                        </label>
                                        <div className="relative mt-1.5">
                                            <select
                                                id="proposal-guests"
                                                {...register("guestCount", { valueAsNumber: true })}
                                                className="h-11 w-full appearance-none rounded-xl border border-[#18221c]/12 bg-white pl-3.5 pr-9 text-sm text-[#18221c] [color-scheme:light] focus:border-[#4a1824] focus:outline-none dark:border-white/12 dark:bg-[#121714] dark:text-white dark:[color-scheme:dark]"
                                            >
                                                {GUEST_OPTIONS.map((opt) => (
                                                    <option key={opt.value} value={opt.value}>
                                                        {opt.label}
                                                    </option>
                                                ))}
                                            </select>
                                            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64736a]" />
                                        </div>
                                    </div>

                                    <div>
                                        <label
                                            htmlFor="proposal-budget"
                                            className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#53665b] dark:text-[#8fa397]"
                                        >
                                            Budget Range
                                        </label>
                                        <div className="relative mt-1.5">
                                            <select
                                                id="proposal-budget"
                                                {...register("budgetRange")}
                                                className="h-11 w-full appearance-none rounded-xl border border-[#18221c]/12 bg-white pl-3.5 pr-9 text-sm text-[#18221c] [color-scheme:light] focus:border-[#4a1824] focus:outline-none dark:border-white/12 dark:bg-[#121714] dark:text-white dark:[color-scheme:dark]"
                                            >
                                                <option value="">Approximate budget</option>
                                                {BUDGET_RANGES.map((range) => (
                                                    <option key={range} value={range}>
                                                        {range}
                                                    </option>
                                                ))}
                                            </select>
                                            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64736a]" />
                                        </div>
                                        {errors.budgetRange && (
                                            <p className="mt-1 text-xs text-[#9b2c2c] dark:text-[#f59e9e]">
                                                {errors.budgetRange.message}
                                            </p>
                                        )}
                                    </div>

                                    <div>
                                        <label
                                            htmlFor="proposal-experience"
                                            className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#53665b] dark:text-[#8fa397]"
                                        >
                                            Preferred Dining Experience
                                        </label>
                                        <div className="relative mt-1.5">
                                            <select
                                                id="proposal-experience"
                                                {...register("experience")}
                                                className="h-11 w-full appearance-none rounded-xl border border-[#18221c]/12 bg-white pl-3.5 pr-9 text-sm text-[#18221c] [color-scheme:light] focus:border-[#4a1824] focus:outline-none dark:border-white/12 dark:bg-[#121714] dark:text-white dark:[color-scheme:dark]"
                                            >
                                                <option value="">Choose an experience</option>
                                                {EXPERIENCES.map((exp) => (
                                                    <option key={exp} value={exp}>
                                                        {exp}
                                                    </option>
                                                ))}
                                            </select>
                                            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64736a]" />
                                        </div>
                                        {errors.experience && (
                                            <p className="mt-1 text-xs text-[#9b2c2c] dark:text-[#f59e9e]">
                                                {errors.experience.message}
                                            </p>
                                        )}
                                    </div>
                                </div>

                                <div className="mt-4">
                                    <label
                                        htmlFor="proposal-dietary"
                                        className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#53665b] dark:text-[#8fa397]"
                                    >
                                        Dietary Requests &amp; Additional Details
                                    </label>
                                    <textarea
                                        id="proposal-dietary"
                                        rows={4}
                                        placeholder="Allergies, dietary needs, the mood of the evening, anything we should know"
                                        {...register("dietaryNotes")}
                                        className="mt-1.5 w-full rounded-xl border border-[#18221c]/12 bg-white p-3.5 text-sm text-[#18221c] placeholder:text-[#8a978f] focus:border-[#4a1824] focus:outline-none dark:border-white/12 dark:bg-[#121714] dark:text-white dark:placeholder:text-[#78887f]"
                                    />
                                </div>

                                <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                                    <p className="text-[11px] leading-snug text-[#64736a] dark:text-[#98a89f]">
                                        We reply within one business day with a tailored menu
                                        proposal. Dates are confirmed once availability is checked.
                                    </p>

                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="inline-flex shrink-0 items-center justify-center rounded-xl bg-[#4a1824] px-5 py-3 text-xs font-semibold text-white shadow-sm transition hover:bg-[#361019] disabled:opacity-60 dark:bg-[#6e2436] dark:hover:bg-[#822c41]"
                                    >
                                        {isSubmitting ? "Sending..." : "Request a Dining Proposal"}
                                    </button>
                                </div>
                            </form>
                        )}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}