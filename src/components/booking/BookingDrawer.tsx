"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, type Resolver } from "react-hook-form";
import { Check, ChevronDown, X } from "lucide-react";
import {
    bookingProposalSchema,
    type BookingProposalInput,
} from "@/lib/bookingSchema";
import { useUiStore } from "@/store/useUiStore";
import { useBookingStore } from "@/store/useBookingStore";
import { ApiError, submitProposal } from "@/lib/api";

const OCCASIONS = [
    "Private Dinner",
    "Anniversary",
    "Birthday Celebration",
    "Wedding / Rehearsal",
    "Corporate / Launch",
    "Cocktail Party",
];

const EXPERIENCES = [
    "Seasonal Tasting Menu",
    "Sharing Table (Family Style)",
    "Plant-Based Dinner",
    "Cocktail Hour & Craft Bar",
    "Full-Service Event Catering",
];

const BUDGET_RANGES = [
    "$1,500 – $3,000",
    "$3,000 – $6,000",
    "$6,000 – $15,000",
    "$15,000 – $35,000",
    "$35,000+",
];

export function BookingDrawer() {
    const isOpen = useUiStore((s) => s.bookingDrawerOpen);
    const setBookingDrawerOpen = useUiStore((s) => s.setBookingDrawerOpen);

    const draft = useBookingStore((s) => s.draft);
    const updateDraft = useBookingStore((s) => s.updateDraft);
    const resetDraft = useBookingStore((s) => s.resetDraft);

    const [submittedCode, setSubmittedCode] = useState<string | null>(null);
    const [submitError, setSubmitError] = useState<string | null>(null);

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
        if (!isOpen) return;
        reset({
            name: draft.customerName || "",
            email: draft.email || "",
            eventDate: draft.eventDate || "",
            venue: draft.venue || "",
            occasion: draft.occasion || "",
            guestCount: draft.guestCount || 12,
            budgetRange: draft.budgetRange || "",
            experience: draft.experience || "",
            dietaryNotes: draft.dietaryNotes || "",
        });
    }, [isOpen, draft, reset]);

    useEffect(() => {
        if (!isOpen) return;
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                setBookingDrawerOpen(false);
                setSubmittedCode(null);
            }
        };
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [isOpen, setBookingDrawerOpen]);

    const onSubmit = async (values: BookingProposalInput) => {
        setSubmitError(null);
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

        try {
            const response = await submitProposal({
                name: values.name,
                email: values.email,
                event_date: values.eventDate || undefined,
                venue: values.venue || undefined,
                event_type: values.occasion || undefined,
                occasion: values.occasion || undefined,
                guest_count: values.guestCount || undefined,
                budget_range: values.budgetRange || undefined,
                dietary_notes: values.dietaryNotes || undefined,
                selected_items: values.experience ? [values.experience] : undefined,
                inquiry_type: "booking_drawer",
            });
            setSubmittedCode(response.reference_number);
        } catch (err) {
            if (err instanceof ApiError) {
                const firstFieldError = Object.values(err.errors)[0]?.[0];
                setSubmitError(firstFieldError || err.message);
            } else {
                setSubmitError(
                    "Unable to submit your inquiry right now. Please try again."
                );
            }
        }
    };

    const handleClose = () => {
        setBookingDrawerOpen(false);
        setSubmittedCode(null);
        setSubmitError(null);
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div
                    className="fixed inset-0 z-50 flex justify-end"
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="booking-drawer-title"
                >
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={handleClose}
                        className="fixed inset-0 bg-black/60 backdrop-blur-xs"
                    />

                    {/* Panel */}
                    <motion.aside
                        initial={{ x: "100%" }}
                        animate={{ x: 0 }}
                        exit={{ x: "100%" }}
                        transition={{ type: "spring", stiffness: 360, damping: 36 }}
                        className="relative z-10 flex h-full w-full max-w-lg flex-col overflow-y-auto border-l border-border bg-[#f6f3eb] p-6 text-[#18221c] shadow-2xl dark:border-white/10 dark:bg-[#171e1a] dark:text-[#eef3f0] sm:p-8"
                    >
                        <div className="flex items-start justify-between gap-4 border-b border-[#18221c]/10 pb-5 dark:border-white/10">
                            <div>
                                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#53665b] dark:text-[#8fa397]">
                                    Halal Catering Inquiry
                                </p>
                                <h2
                                    id="booking-drawer-title"
                                    className="mt-1 font-serif text-3xl font-medium text-[#17211b] dark:text-white"
                                >
                                    Plan your evening
                                </h2>
                            </div>

                            <button
                                type="button"
                                onClick={handleClose}
                                aria-label="Close booking drawer"
                                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#18221c]/15 bg-white text-[#18221c] transition hover:bg-[#243d32] hover:text-white dark:border-white/15 dark:bg-[#202924] dark:text-white"
                            >
                                <X className="h-4 w-4" />
                            </button>
                        </div>

                        {submittedCode ? (
                            <div className="my-auto py-12 text-center">
                                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#243d32] text-white dark:bg-[#2f5241]">
                                    <Check className="h-6 w-6" />
                                </div>
                                <h3 className="mt-4 font-serif text-3xl font-medium">
                                    Inquiry sent
                                </h3>
                                <p className="mt-2 text-sm text-[#54645b] dark:text-[#a6b2ab]">
                                    Reference{" "}
                                    <span className="font-mono font-semibold">{submittedCode}</span>
                                    . We&apos;ll reply within one business day.
                                </p>
                                <div className="mt-6 flex items-center justify-center gap-3">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            resetDraft();
                                            setSubmittedCode(null);
                                            reset({
                                                name: "",
                                                email: "",
                                                eventDate: "",
                                                venue: "",
                                                occasion: "",
                                                guestCount: 12,
                                                budgetRange: "",
                                                experience: "",
                                                dietaryNotes: "",
                                            });
                                        }}
                                        className="rounded-full border border-[#18221c]/20 px-5 py-2.5 text-xs font-semibold dark:border-white/20"
                                    >
                                        New Draft
                                    </button>
                                    <button
                                        type="button"
                                        onClick={handleClose}
                                        className="rounded-full bg-[#243d32] px-5 py-2.5 text-xs font-semibold text-white"
                                    >
                                        Done
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <form
                                onSubmit={handleSubmit(onSubmit)}
                                noValidate
                                className="mt-6 flex flex-1 flex-col gap-4"
                            >
                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                    <div>
                                        <label
                                            htmlFor="drawer-name"
                                            className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#53665b] dark:text-[#8fa397]"
                                        >
                                            Name
                                        </label>
                                        <input
                                            id="drawer-name"
                                            type="text"
                                            placeholder="Your name"
                                            {...register("name")}
                                            className="mt-1.5 h-11 w-full rounded-xl border border-[#18221c]/12 bg-white px-3.5 text-sm dark:border-white/12 dark:bg-[#111613] dark:text-white"
                                        />
                                        {errors.name && (
                                            <p className="mt-1 text-xs text-[#9b2c2c] dark:text-[#f59e9e]">
                                                {errors.name.message}
                                            </p>
                                        )}
                                    </div>

                                    <div>
                                        <label
                                            htmlFor="drawer-email"
                                            className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#53665b] dark:text-[#8fa397]"
                                        >
                                            Email
                                        </label>
                                        <input
                                            id="drawer-email"
                                            type="email"
                                            placeholder="you@email.com"
                                            {...register("email")}
                                            className="mt-1.5 h-11 w-full rounded-xl border border-[#18221c]/12 bg-white px-3.5 text-sm dark:border-white/12 dark:bg-[#111613] dark:text-white"
                                        />
                                        {errors.email && (
                                            <p className="mt-1 text-xs text-[#9b2c2c] dark:text-[#f59e9e]">
                                                {errors.email.message}
                                            </p>
                                        )}
                                    </div>

                                    <div>
                                        <label
                                            htmlFor="drawer-date"
                                            className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#53665b] dark:text-[#8fa397]"
                                        >
                                            Event Date
                                        </label>
                                        <input
                                            id="drawer-date"
                                            type="date"
                                            {...register("eventDate")}
                                            className="mt-1.5 h-11 w-full rounded-xl border border-[#18221c]/12 bg-white px-3.5 text-sm [color-scheme:light] dark:border-white/12 dark:bg-[#111613] dark:text-white dark:[color-scheme:dark]"
                                        />
                                        {errors.eventDate && (
                                            <p className="mt-1 text-xs text-[#9b2c2c] dark:text-[#f59e9e]">
                                                {errors.eventDate.message}
                                            </p>
                                        )}
                                    </div>

                                    <div>
                                        <label
                                            htmlFor="drawer-guests"
                                            className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#53665b] dark:text-[#8fa397]"
                                        >
                                            Guests
                                        </label>
                                        <input
                                            id="drawer-guests"
                                            type="number"
                                            min={1}
                                            {...register("guestCount", { valueAsNumber: true })}
                                            className="mt-1.5 h-11 w-full rounded-xl border border-[#18221c]/12 bg-white px-3.5 text-sm dark:border-white/12 dark:bg-[#111613] dark:text-white"
                                        />
                                        {errors.guestCount && (
                                            <p className="mt-1 text-xs text-[#9b2c2c] dark:text-[#f59e9e]">
                                                {errors.guestCount.message}
                                            </p>
                                        )}
                                    </div>
                                </div>

                                <div>
                                    <label
                                        htmlFor="drawer-venue"
                                        className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#53665b] dark:text-[#8fa397]"
                                    >
                                        Location
                                    </label>
                                    <input
                                        id="drawer-venue"
                                        type="text"
                                        placeholder="Home, villa or venue"
                                        {...register("venue")}
                                        className="mt-1.5 h-11 w-full rounded-xl border border-[#18221c]/12 bg-white px-3.5 text-sm dark:border-white/12 dark:bg-[#111613] dark:text-white"
                                    />
                                    {errors.venue && (
                                        <p className="mt-1 text-xs text-[#9b2c2c] dark:text-[#f59e9e]">
                                            {errors.venue.message}
                                        </p>
                                    )}
                                </div>

                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                    <div className="relative">
                                        <label
                                            htmlFor="drawer-occasion"
                                            className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#53665b] dark:text-[#8fa397]"
                                        >
                                            Occasion
                                        </label>
                                        <select
                                            id="drawer-occasion"
                                            {...register("occasion")}
                                            className="mt-1.5 h-11 w-full appearance-none rounded-xl border border-[#18221c]/12 bg-white pl-3.5 pr-9 text-sm [color-scheme:light] dark:border-white/12 dark:bg-[#111613] dark:text-white dark:[color-scheme:dark]"
                                        >
                                            <option value="">Choose an occasion</option>
                                            {OCCASIONS.map((o) => (
                                                <option key={o} value={o}>
                                                    {o}
                                                </option>
                                            ))}
                                        </select>
                                        <ChevronDown className="pointer-events-none absolute bottom-3.5 right-3 h-4 w-4 text-[#64736a]" />
                                        {errors.occasion && (
                                            <p className="mt-1 text-xs text-[#9b2c2c] dark:text-[#f59e9e]">
                                                {errors.occasion.message}
                                            </p>
                                        )}
                                    </div>

                                    <div className="relative">
                                        <label
                                            htmlFor="drawer-budget"
                                            className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#53665b] dark:text-[#8fa397]"
                                        >
                                            Budget Range
                                        </label>
                                        <select
                                            id="drawer-budget"
                                            {...register("budgetRange")}
                                            className="mt-1.5 h-11 w-full appearance-none rounded-xl border border-[#18221c]/12 bg-white pl-3.5 pr-9 text-sm [color-scheme:light] dark:border-white/12 dark:bg-[#111613] dark:text-white dark:[color-scheme:dark]"
                                        >
                                            <option value="">Approximate budget</option>
                                            {BUDGET_RANGES.map((b) => (
                                                <option key={b} value={b}>
                                                    {b}
                                                </option>
                                            ))}
                                        </select>
                                        <ChevronDown className="pointer-events-none absolute bottom-3.5 right-3 h-4 w-4 text-[#64736a]" />
                                        {errors.budgetRange && (
                                            <p className="mt-1 text-xs text-[#9b2c2c] dark:text-[#f59e9e]">
                                                {errors.budgetRange.message}
                                            </p>
                                        )}
                                    </div>
                                </div>

                                <div className="relative">
                                    <label
                                        htmlFor="drawer-experience"
                                        className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#53665b] dark:text-[#8fa397]"
                                    >
                                        Experience
                                    </label>
                                    <select
                                        id="drawer-experience"
                                        {...register("experience")}
                                        className="mt-1.5 h-11 w-full appearance-none rounded-xl border border-[#18221c]/12 bg-white pl-3.5 pr-9 text-sm [color-scheme:light] dark:border-white/12 dark:bg-[#111613] dark:text-white dark:[color-scheme:dark]"
                                    >
                                        <option value="">Choose an experience</option>
                                        {EXPERIENCES.map((exp) => (
                                            <option key={exp} value={exp}>
                                                {exp}
                                            </option>
                                        ))}
                                    </select>
                                    <ChevronDown className="pointer-events-none absolute bottom-3.5 right-3 h-4 w-4 text-[#64736a]" />
                                    {errors.experience && (
                                        <p className="mt-1 text-xs text-[#9b2c2c] dark:text-[#f59e9e]">
                                            {errors.experience.message}
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <label
                                        htmlFor="drawer-dietary"
                                        className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#53665b] dark:text-[#8fa397]"
                                    >
                                        Dietary Requests &amp; Notes
                                    </label>
                                    <textarea
                                        id="drawer-dietary"
                                        rows={3}
                                        placeholder="Allergies, pacing, beverage preferences..."
                                        {...register("dietaryNotes")}
                                        className="mt-1.5 w-full rounded-xl border border-[#18221c]/12 bg-white p-3.5 text-sm dark:border-white/12 dark:bg-[#111613] dark:text-white"
                                    />
                                </div>

                                {submitError && (
                                    <p className="rounded-xl border border-[#9b2c2c]/30 bg-[#9b2c2c]/10 px-3.5 py-2 text-xs font-medium text-[#9b2c2c] dark:border-[#f59e9e]/30 dark:bg-[#f59e9e]/10 dark:text-[#f59e9e]">
                                        {submitError}
                                    </p>
                                )}

                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="mt-auto inline-flex h-12 w-full items-center justify-center rounded-xl bg-[#4a1824] text-sm font-semibold text-white transition hover:bg-[#361019] disabled:opacity-60 dark:bg-[#6e2436]"
                                >
                                    {isSubmitting ? "Sending..." : "Request a Dining Proposal"}
                                </button>
                            </form>
                        )}
                    </motion.aside>
                </div>
            )}
        </AnimatePresence>
    );
}