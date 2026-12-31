"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, type Resolver } from "react-hook-form";
import {
    AnimatePresence,
    motion,
    useReducedMotion,
    type Variants,
} from "framer-motion";
import {
    ArrowLeft,
    ArrowRight,
    Check,
    ChevronDown,
    Clock,
    Mail,
    Phone,
    Sparkles,
    Star,
    Utensils,
} from "lucide-react";
import {
    bookingProposalSchema,
    type BookingProposalInput,
} from "@/lib/bookingSchema";
import { useBookingStore } from "@/store/useBookingStore";
import { ApiError, submitProposal } from "@/lib/api";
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

const STEPS = [
    { id: 1, label: "Basics", hint: "Who & how to reach you" },
    { id: 2, label: "Event", hint: "Date, place & occasion" },
    { id: 3, label: "Details", hint: "Guests, budget & menu" },
];

const stepContentVariants: Variants = {
    enter: (dir: number) => ({
        opacity: 0,
        x: dir > 0 ? 24 : -24,
    }),
    center: {
        opacity: 1,
        x: 0,
        transition: { duration: 0.4, ease: easeCurve },
    },
    exit: (dir: number) => ({
        opacity: 0,
        x: dir > 0 ? -24 : 24,
        transition: { duration: 0.25, ease: easeCurve },
    }),
};

const listVariants: Variants = {
    hidden: {},
    show: {
        transition: { staggerChildren: 0.08, delayChildren: 0.15 },
    },
};

const listItemVariants: Variants = {
    hidden: { opacity: 0, x: -12 },
    show: {
        opacity: 1,
        x: 0,
        transition: { duration: 0.45, ease: easeCurve },
    },
};

const inputBase =
    "h-12 w-full rounded-xl border border-[#18221c]/12 bg-white px-4 text-sm text-[#18221c] placeholder:text-[#8a978f] transition-all duration-200 focus:border-[#8b2e42] focus:shadow-[0_0_0_3px_rgba(139,46,66,0.12)] focus:outline-none dark:border-[#e7cfd5]/15 dark:bg-[#2a2224] dark:text-white dark:placeholder:text-[#9a8a8e] dark:focus:border-[#e7cfd5]/50 dark:focus:shadow-[0_0_0_3px_rgba(231,207,213,0.15)]";

const selectBase =
    "h-12 w-full appearance-none rounded-xl border border-[#18221c]/12 bg-white pl-4 pr-10 text-sm text-[#18221c] [color-scheme:light] transition-all duration-200 focus:border-[#8b2e42] focus:shadow-[0_0_0_3px_rgba(139,46,66,0.12)] focus:outline-none dark:border-[#e7cfd5]/15 dark:bg-[#2a2224] dark:text-white dark:[color-scheme:dark] dark:focus:border-[#e7cfd5]/50 dark:focus:shadow-[0_0_0_3px_rgba(231,207,213,0.15)]";

const labelBase =
    "block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#53665b] dark:text-[#c4b4b8]";

interface ProposalSectionProps {
    backgroundImage?: string;
    phoneDisplay?: string;
    phoneHref?: string;
    email?: string;
    className?: string;
}

export function ProposalSection({
    backgroundImage = "/images/pageheader.jpg",
    phoneDisplay = "(843) 555-0147",
    phoneHref = "tel:+18435550147",
    email = "hello@halalcatering.us",
    className,
}: ProposalSectionProps) {
    const prefersReducedMotion = useReducedMotion();
    const draft = useBookingStore((s) => s.draft);
    const updateDraft = useBookingStore((s) => s.updateDraft);
    const [submittedReference, setSubmittedReference] = useState<string | null>(
        null
    );
    const [submitError, setSubmitError] = useState<string | null>(null);

    const [step, setStep] = useState(1);
    const [direction, setDirection] = useState(1);
    const step3EnteredAtRef = useRef<number>(0);

    const resolver = zodResolver(
        bookingProposalSchema
    ) as unknown as Resolver<BookingProposalInput>;

    const {
        register,
        handleSubmit,
        reset,
        trigger,
        clearErrors,
        formState: { errors, isSubmitting },
    } = useForm<BookingProposalInput>({
        resolver,
        mode: "onTouched",
        defaultValues: {
            name: draft.customerName || "",
            email: draft.email || "",
            eventDate: draft.eventDate || "",
            venue: draft.venue || "",
            occasion: draft.occasion || "",
            guestCount: draft.guestCount || 10,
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

    const step1Fields: (keyof BookingProposalInput)[] = ["name", "email"];
    const step2Fields: (keyof BookingProposalInput)[] = [
        "eventDate",
        "venue",
        "occasion",
    ];

    const goNext = async () => {
        const fields =
            step === 1 ? step1Fields : step === 2 ? step2Fields : [];
        const valid = await trigger(fields);
        if (!valid) return;
        const nextStep = Math.min(3, step + 1);
        if (nextStep === 3) {
            step3EnteredAtRef.current = Date.now();
            clearErrors([
                "guestCount",
                "budgetRange",
                "experience",
                "dietaryNotes",
            ]);
        }
        setDirection(1);
        setStep(nextStep);
    };

    const goBack = () => {
        step3EnteredAtRef.current = 0;
        setDirection(-1);
        setStep((s) => Math.max(1, s - 1));
    };

    const onSubmit = async (values: BookingProposalInput) => {
        if (Date.now() - step3EnteredAtRef.current < 1000) {
            return;
        }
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
                inquiry_type: "proposal",
            });
            setSubmittedReference(response.reference_number);
            setStep(1);
        } catch (err) {
            if (err instanceof ApiError) {
                const firstFieldError = Object.values(err.errors)[0]?.[0];
                setSubmitError(firstFieldError || err.message);
            } else {
                setSubmitError(
                    "Unable to submit your proposal right now. Please try again."
                );
            }
        }
    };

    const progress = submittedReference ? 100 : ((step - 1) / 2) * 100 + 33;

    return (
        <section
            id="proposal"
            aria-labelledby="proposal-heading"
            className={cn(
                "relative w-full overflow-hidden bg-[#3c1922] py-20 text-white dark:bg-[#231016] sm:py-24 lg:py-28",
                className
            )}
        >
            {/* Background image */}
            <Image
                src={backgroundImage}
                alt=""
                fill
                sizes="100vw"
                className="object-cover object-center opacity-55"
            />

            {/* Layered gradient overlay */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#4d1824]/85 via-[#38141d]/80 to-[#220c12]/90"
            />

            {/* Subtle noise grid */}
            <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-[0.05]"
                style={{
                    backgroundImage:
                        "linear-gradient(to right, rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,1) 1px, transparent 1px)",
                    backgroundSize: "64px 64px",
                }}
                animate={
                    prefersReducedMotion
                        ? undefined
                        : { backgroundPosition: ["0px 0px", "64px 64px"] }
                }
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            />

            {/* Ambient glow orbs */}
            <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.1, ease: easeCurve }}
            >
                {!prefersReducedMotion && (
                    <>
                        <motion.div
                            className="absolute -left-24 top-1/4 h-80 w-80 rounded-full bg-[#e7cfd5]/8 blur-3xl"
                            animate={{ y: [0, -18, 0] }}
                            transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
                        />
                        <motion.div
                            className="absolute -right-20 bottom-1/4 h-96 w-96 rounded-full bg-[#c9485e]/10 blur-3xl"
                            animate={{ y: [0, 16, 0] }}
                            transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
                        />
                    </>
                )}
            </motion.div>

            <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
                {/* LEFT COLUMN */}
                <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.55, ease: easeCurve }}
                    className="lg:col-span-5"
                >
                    <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.45, delay: 0.05, ease: easeCurve }}
                        className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#e7cfd5]"
                    >
                        Request a Proposal
                    </motion.p>

                    <motion.h2
                        id="proposal-heading"
                        initial={{ opacity: 0, y: 14 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.55, delay: 0.1, ease: easeCurve }}
                        className="mt-3 font-sans text-4xl font-semibold leading-[1.06] tracking-tight text-white sm:text-5xl"
                    >
                        Tell us what you&apos;re celebrating.
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.16, ease: easeCurve }}
                        className="mt-4 max-w-md text-sm leading-relaxed text-white/80"
                    >
                        Share the details of your evening and we will send a tailored menu
                        proposal, a clear quote and the next steps to hold your date.
                    </motion.p>

                    {/* Trust strip */}
                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2, ease: easeCurve }}
                        className="mt-6 inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/5 px-4 py-2 backdrop-blur-sm"
                    >
                        <div className="flex items-center gap-0.5 text-[#e7cfd5]">
                            {Array.from({ length: 5 }).map((_, i) => (
                                <Star key={i} className="h-3 w-3 fill-current" />
                            ))}
                        </div>
                        <span className="text-xs font-medium text-white/90">
                            4.9 from 380 hosts
                        </span>
                    </motion.div>

                    <motion.ul
                        variants={listVariants}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, amount: 0.3 }}
                        className="mt-7 space-y-3 text-sm text-white/90"
                    >
                        <motion.li variants={listItemVariants} className="flex items-center gap-3">
                            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#e7cfd5]/15 text-[#e7cfd5]">
                                <Clock className="h-3.5 w-3.5" />
                            </span>
                            <span>Reply within one business day</span>
                        </motion.li>
                        <motion.li variants={listItemVariants} className="flex items-center gap-3">
                            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#e7cfd5]/15 text-[#e7cfd5]">
                                <Utensils className="h-3.5 w-3.5" />
                            </span>
                            <span>Menus written for your guests</span>
                        </motion.li>
                        <motion.li variants={listItemVariants} className="flex items-center gap-3">
                            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#e7cfd5]/15 text-[#e7cfd5]">
                                <Sparkles className="h-3.5 w-3.5" />
                            </span>
                            <span>Every dietary need handled</span>
                        </motion.li>
                    </motion.ul>

                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.45, delay: 0.3, ease: easeCurve }}
                        className="mt-7 flex flex-wrap items-center gap-4 border-t border-white/15 pt-5 text-xs text-white/85"
                    >
                        <motion.a
                            href={phoneHref}
                            whileHover={prefersReducedMotion ? undefined : { y: -1 }}
                            transition={{ duration: 0.2, ease: easeCurve }}
                            className="inline-flex items-center gap-1.5 transition hover:text-white"
                        >
                            <Phone className="h-3.5 w-3.5" />
                            <span>{phoneDisplay}</span>
                        </motion.a>
                        <span aria-hidden="true" className="text-white/30">·</span>
                        <motion.a
                            href={`mailto:${email}`}
                            whileHover={prefersReducedMotion ? undefined : { y: -1 }}
                            transition={{ duration: 0.2, ease: easeCurve }}
                            className="inline-flex items-center gap-1.5 transition hover:text-white"
                        >
                            <Mail className="h-3.5 w-3.5" />
                            <span>{email}</span>
                        </motion.a>
                    </motion.div>
                </motion.div>

                {/* RIGHT COLUMN — STEP FORM */}
                <motion.div
                    initial={{ opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.6, delay: 0.12, ease: easeCurve }}
                    className="relative lg:col-span-7"
                >
                    {/* Glow behind card */}
                    {!prefersReducedMotion && (
                        <motion.div
                            aria-hidden="true"
                            className="pointer-events-none absolute -inset-4 rounded-[2rem] bg-[#c9485e]/15 blur-3xl"
                            animate={{ opacity: [0.5, 0.8, 0.5] }}
                            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                        />
                    )}

                    <div className="relative overflow-hidden rounded-3xl border border-[#e7cfd5]/15 bg-[#f6f3eb] p-6 text-[#18221c] shadow-[0_28px_70px_rgba(0,0,0,0.45)] dark:bg-[#1e1a1a] dark:text-[#eef3f0] sm:p-8 lg:p-9">
                        {/* Border shimmer */}
                        {!prefersReducedMotion && (
                            <motion.div
                                aria-hidden="true"
                                className="pointer-events-none absolute -inset-px rounded-3xl"
                                style={{
                                    background:
                                        "linear-gradient(110deg, transparent 35%, rgba(231,207,213,0.18) 50%, transparent 65%)",
                                    backgroundSize: "200% 100%",
                                }}
                                animate={{ backgroundPosition: ["-120% 0%", "220% 0%"] }}
                                transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
                            />
                        )}

                        {/* Corner accent */}
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute right-6 top-6 h-10 w-10 rounded-full border border-[#e7cfd5]/20"
                        />

                        {submittedReference ? (
                            <div className="relative py-8 text-center">
                                <motion.div
                                    className="relative mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#4a1824] text-white dark:bg-[#8b2e42]"
                                    initial={{ scale: 0.6, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    transition={{ type: "spring", stiffness: 260, damping: 18 }}
                                >
                                    <Check className="h-7 w-7" />
                                    {!prefersReducedMotion && (
                                        <motion.span
                                            aria-hidden="true"
                                            className="absolute inset-0 rounded-full border-2 border-[#8b2e42]"
                                            animate={{ scale: [1, 1.6], opacity: [0.6, 0] }}
                                            transition={{
                                                duration: 1.8,
                                                repeat: Infinity,
                                                ease: "easeOut",
                                            }}
                                        />
                                    )}
                                </motion.div>
                                <h3 className="mt-4 font-serif text-3xl font-medium text-[#17211b] dark:text-white">
                                    Proposal request received
                                </h3>
                                <p className="mt-2 text-sm text-[#54645b] dark:text-[#a6b2ab]">
                                    Reference{" "}
                                    <span className="font-mono font-semibold text-[#8b2e42] dark:text-[#e7cfd5]">
                                        {submittedReference}
                                    </span>
                                    . Our culinary coordinator will reply within one business day.
                                </p>
                                <motion.button
                                    type="button"
                                    whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                                    whileTap={{ scale: 0.97 }}
                                    onClick={() => {
                                        setSubmittedReference(null);
                                        reset();
                                    }}
                                    className="mt-6 inline-flex items-center justify-center rounded-full bg-[#4a1824] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#361019] dark:bg-[#8b2e42] dark:hover:bg-[#a13a52]"
                                >
                                    Send Another Inquiry
                                </motion.button>
                            </div>
                        ) : (
                            <form
                                onSubmit={(e) => {
                                    if (
                                        step !== 3 ||
                                        Date.now() - step3EnteredAtRef.current < 1000
                                    ) {
                                        e.preventDefault();
                                        return;
                                    }
                                    void handleSubmit(onSubmit)(e);
                                }}
                                noValidate
                                className="relative"
                            >
                                {/* Header */}
                                <div className="flex items-start justify-between gap-4">
                                    <div>
                                        <h3 className="font-sans text-xl font-semibold tracking-tight text-[#17211b] dark:text-white">
                                            Your event details
                                        </h3>
                                        <p className="mt-1 text-xs text-[#64736a] dark:text-[#98a89f]">
                                            Takes about two minutes. Nothing is booked until you
                                            approve the menu.
                                        </p>
                                    </div>
                                    <span className="shrink-0 rounded-full border border-[#18221c]/12 bg-white px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#53665b] dark:border-[#e7cfd5]/20 dark:bg-[#2a2224] dark:text-[#c4b4b8]">
                                        Step {step} of 3
                                    </span>
                                </div>

                                {/* Progress bar */}
                                <div className="mt-5 h-1.5 w-full overflow-hidden rounded-full bg-[#18221c]/8 dark:bg-white/10">
                                    <motion.div
                                        className="h-full rounded-full bg-gradient-to-r from-[#4a1824] to-[#8b2e42] dark:from-[#8b2e42] dark:to-[#c9485e]"
                                        animate={{ width: `${progress}%` }}
                                        transition={{ duration: 0.45, ease: easeCurve }}
                                    />
                                </div>

                                {/* Step indicators */}
                                <div className="mt-4 flex items-center gap-2">
                                    {STEPS.map((s) => {
                                        const isDone = step > s.id;
                                        const isActive = step === s.id;
                                        return (
                                            <button
                                                key={s.id}
                                                type="button"
                                                onClick={() => {
                                                    if (s.id < step) {
                                                        setDirection(-1);
                                                        setStep(s.id);
                                                    }
                                                }}
                                                className={cn(
                                                    "flex flex-1 items-center gap-2 rounded-lg px-2 py-1.5 text-left transition",
                                                    isActive && "bg-[#4a1824]/8 dark:bg-[#8b2e42]/20",
                                                    s.id < step && "cursor-pointer hover:bg-[#18221c]/5 dark:hover:bg-white/5"
                                                )}
                                            >
                                                <span
                                                    className={cn(
                                                        "flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold transition-colors",
                                                        isDone
                                                            ? "bg-[#4a1824] text-white dark:bg-[#8b2e42]"
                                                            : isActive
                                                            ? "bg-[#4a1824] text-white dark:bg-[#8b2e42]"
                                                            : "bg-[#18221c]/10 text-[#53665b] dark:bg-white/10 dark:text-[#c4b4b8]"
                                                    )}
                                                >
                                                    {isDone ? (
                                                        <Check className="h-3 w-3" />
                                                    ) : (
                                                        `0${s.id}`
                                                    )}
                                                </span>
                                                <span className="hidden min-w-0 sm:block">
                                                    <span
                                                        className={cn(
                                                            "block truncate text-xs font-semibold",
                                                            isActive || isDone
                                                                ? "text-[#17211b] dark:text-white"
                                                                : "text-[#64736a] dark:text-[#98a89f]"
                                                        )}
                                                    >
                                                        {s.label}
                                                    </span>
                                                </span>
                                            </button>
                                        );
                                    })}
                                </div>

                                {/* Animated step content */}
                                <div className="relative mt-6 min-h-[280px]">
                                    <AnimatePresence mode="wait" custom={direction}>
                                        {step === 1 && (
                                            <motion.div
                                                key="step-1"
                                                custom={direction}
                                                variants={stepContentVariants}
                                                initial="enter"
                                                animate="center"
                                                exit="exit"
                                                className="grid grid-cols-1 gap-4 sm:grid-cols-2"
                                            >
                                                <div className="sm:col-span-2">
                                                    <label htmlFor="proposal-name" className={labelBase}>
                                                        Name
                                                    </label>
                                                    <input
                                                        id="proposal-name"
                                                        type="text"
                                                        placeholder="Your name"
                                                        {...register("name")}
                                                        className={cn(inputBase, "mt-1.5")}
                                                    />
                                                    {errors.name && (
                                                        <p className="mt-1 text-xs text-[#9b2c2c] dark:text-[#f59e9e]">
                                                            {errors.name.message}
                                                        </p>
                                                    )}
                                                </div>

                                                <div className="sm:col-span-2">
                                                    <label htmlFor="proposal-email" className={labelBase}>
                                                        Email
                                                    </label>
                                                    <input
                                                        id="proposal-email"
                                                        type="email"
                                                        placeholder="you@email.com"
                                                        {...register("email")}
                                                        className={cn(inputBase, "mt-1.5")}
                                                    />
                                                    {errors.email && (
                                                        <p className="mt-1 text-xs text-[#9b2c2c] dark:text-[#f59e9e]">
                                                            {errors.email.message}
                                                        </p>
                                                    )}
                                                </div>

                                                <div className="sm:col-span-2 rounded-xl border border-dashed border-[#18221c]/15 bg-white/60 p-4 text-xs text-[#64736a] dark:border-[#e7cfd5]/20 dark:bg-white/[0.03] dark:text-[#c4b4b8]">
                                                    We only use these to send your proposal and
                                                    coordinate the evening. No newsletters, no
                                                    sharing.
                                                </div>
                                            </motion.div>
                                        )}

                                        {step === 2 && (
                                            <motion.div
                                                key="step-2"
                                                custom={direction}
                                                variants={stepContentVariants}
                                                initial="enter"
                                                animate="center"
                                                exit="exit"
                                                className="grid grid-cols-1 gap-4 sm:grid-cols-2"
                                            >
                                                <div>
                                                    <label htmlFor="proposal-date" className={labelBase}>
                                                        Event Date
                                                    </label>
                                                    <input
                                                        id="proposal-date"
                                                        type="date"
                                                        {...register("eventDate")}
                                                        className={cn(inputBase, "mt-1.5 [color-scheme:light] dark:[color-scheme:dark]")}
                                                    />
                                                    {errors.eventDate && (
                                                        <p className="mt-1 text-xs text-[#9b2c2c] dark:text-[#f59e9e]">
                                                            {errors.eventDate.message}
                                                        </p>
                                                    )}
                                                </div>

                                                <div>
                                                    <label htmlFor="proposal-venue" className={labelBase}>
                                                        Location
                                                    </label>
                                                    <input
                                                        id="proposal-venue"
                                                        type="text"
                                                        placeholder="Home, villa or venue"
                                                        {...register("venue")}
                                                        className={cn(inputBase, "mt-1.5")}
                                                    />
                                                    {errors.venue && (
                                                        <p className="mt-1 text-xs text-[#9b2c2c] dark:text-[#f59e9e]">
                                                            {errors.venue.message}
                                                        </p>
                                                    )}
                                                </div>

                                                <div className="sm:col-span-2">
                                                    <label htmlFor="proposal-occasion" className={labelBase}>
                                                        Occasion
                                                    </label>
                                                    <div className="relative mt-1.5">
                                                        <select
                                                            id="proposal-occasion"
                                                            {...register("occasion")}
                                                            className={selectBase}
                                                        >
                                                            <option value="">Choose an occasion</option>
                                                            {OCCASIONS.map((occ) => (
                                                                <option key={occ} value={occ}>
                                                                    {occ}
                                                                </option>
                                                            ))}
                                                        </select>
                                                        <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64736a] dark:text-[#c4b4b8]" />
                                                    </div>
                                                    {errors.occasion && (
                                                        <p className="mt-1 text-xs text-[#9b2c2c] dark:text-[#f59e9e]">
                                                            {errors.occasion.message}
                                                        </p>
                                                    )}
                                                </div>
                                            </motion.div>
                                        )}

                                        {step === 3 && (
                                            <motion.div
                                                key="step-3"
                                                custom={direction}
                                                variants={stepContentVariants}
                                                initial="enter"
                                                animate="center"
                                                exit="exit"
                                                className="grid grid-cols-1 gap-4 sm:grid-cols-2"
                                            >
                                                <div>
                                                    <label htmlFor="proposal-guests" className={labelBase}>
                                                        Guest Count
                                                    </label>
                                                    <div className="relative mt-1.5">
                                                        <select
                                                            id="proposal-guests"
                                                            {...register("guestCount", { valueAsNumber: true })}
                                                            className={selectBase}
                                                        >
                                                            {GUEST_OPTIONS.map((opt) => (
                                                                <option key={opt.value} value={opt.value}>
                                                                    {opt.label}
                                                                </option>
                                                            ))}
                                                        </select>
                                                        <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64736a] dark:text-[#c4b4b8]" />
                                                    </div>
                                                </div>

                                                <div>
                                                    <label htmlFor="proposal-budget" className={labelBase}>
                                                        Budget Range
                                                    </label>
                                                    <div className="relative mt-1.5">
                                                        <select
                                                            id="proposal-budget"
                                                            {...register("budgetRange")}
                                                            className={selectBase}
                                                        >
                                                            <option value="">Approximate budget</option>
                                                            {BUDGET_RANGES.map((range) => (
                                                                <option key={range} value={range}>
                                                                    {range}
                                                                </option>
                                                            ))}
                                                        </select>
                                                        <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64736a] dark:text-[#c4b4b8]" />
                                                    </div>
                                                    {errors.budgetRange && (
                                                        <p className="mt-1 text-xs text-[#9b2c2c] dark:text-[#f59e9e]">
                                                            {errors.budgetRange.message}
                                                        </p>
                                                    )}
                                                </div>

                                                <div className="sm:col-span-2">
                                                    <label htmlFor="proposal-experience" className={labelBase}>
                                                        Preferred Dining Experience
                                                    </label>
                                                    <div className="relative mt-1.5">
                                                        <select
                                                            id="proposal-experience"
                                                            {...register("experience")}
                                                            className={selectBase}
                                                        >
                                                            <option value="">Choose an experience</option>
                                                            {EXPERIENCES.map((exp) => (
                                                                <option key={exp} value={exp}>
                                                                    {exp}
                                                                </option>
                                                            ))}
                                                        </select>
                                                        <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64736a] dark:text-[#c4b4b8]" />
                                                    </div>
                                                    {errors.experience && (
                                                        <p className="mt-1 text-xs text-[#9b2c2c] dark:text-[#f59e9e]">
                                                            {errors.experience.message}
                                                        </p>
                                                    )}
                                                </div>

                                                <div className="sm:col-span-2">
                                                    <label htmlFor="proposal-dietary" className={labelBase}>
                                                        Dietary Requests &amp; Additional Details
                                                    </label>
                                                    <textarea
                                                        id="proposal-dietary"
                                                        rows={3}
                                                        placeholder="Allergies, dietary needs, the mood of the evening, anything we should know"
                                                        {...register("dietaryNotes")}
                                                        className={cn(inputBase, "mt-1.5 h-auto py-3")}
                                                    />
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>

                                {/* Footer actions */}
                                {submitError && (
                                    <p className="mt-4 rounded-xl border border-[#9b2c2c]/30 bg-[#9b2c2c]/10 px-4 py-2.5 text-xs font-medium text-[#9b2c2c] dark:border-[#f59e9e]/30 dark:bg-[#f59e9e]/10 dark:text-[#f59e9e]">
                                        {submitError}
                                    </p>
                                )}

                                <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#18221c]/10 pt-5 dark:border-white/10">
                                    {step > 1 ? (
                                        <motion.button
                                            type="button"
                                            onClick={goBack}
                                            whileHover={prefersReducedMotion ? undefined : { x: -2 }}
                                            whileTap={{ scale: 0.97 }}
                                            className="inline-flex items-center gap-1.5 rounded-full border border-[#18221c]/15 bg-white px-4 py-2.5 text-xs font-semibold text-[#18221c] transition hover:bg-[#18221c]/5 dark:border-white/15 dark:bg-[#2a2224] dark:text-white dark:hover:bg-white/10"
                                        >
                                            <ArrowLeft className="h-3.5 w-3.5" />
                                            Back
                                        </motion.button>
                                    ) : (
                                        <p className="text-[11px] leading-snug text-[#64736a] dark:text-[#98a89f]">
                                            Takes about two minutes. Nothing is booked.
                                        </p>
                                    )}

                                    {step < 3 ? (
                                        <motion.button
                                            key="proposal-continue-btn"
                                            type="button"
                                            onClick={goNext}
                                            whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                                            whileTap={{ scale: 0.97 }}
                                            className="group/btn relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-[#4a1824] px-5 py-2.5 text-xs font-semibold text-white shadow-[0_8px_24px_-8px_rgba(74,24,36,0.7)] transition hover:bg-[#361019] dark:bg-[#8b2e42] dark:hover:bg-[#a13a52]"
                                        >
                                            <span className="relative z-10">Continue</span>
                                            <ArrowRight className="relative z-10 h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-0.5" />
                                            {!prefersReducedMotion && (
                                                <motion.span
                                                    aria-hidden="true"
                                                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent"
                                                    initial={{ x: "-120%" }}
                                                    whileHover={{ x: "120%" }}
                                                    transition={{ duration: 0.7, ease: "easeInOut" }}
                                                />
                                            )}
                                        </motion.button>
                                    ) : (
                                        <motion.button
                                            key="proposal-submit-btn"
                                            type="submit"
                                            disabled={isSubmitting}
                                            onClick={(e) => {
                                                if (
                                                    Date.now() -
                                                        step3EnteredAtRef.current <
                                                    1000
                                                ) {
                                                    e.preventDefault();
                                                }
                                            }}
                                            whileHover={
                                                prefersReducedMotion || isSubmitting
                                                    ? undefined
                                                    : { y: -2 }
                                            }
                                            whileTap={{ scale: 0.97 }}
                                            className="group/btn relative inline-flex shrink-0 items-center justify-center gap-2 overflow-hidden rounded-full bg-[#4a1824] px-5 py-2.5 text-xs font-semibold text-white shadow-[0_8px_24px_-8px_rgba(74,24,36,0.7)] transition hover:bg-[#361019] disabled:opacity-60 dark:bg-[#8b2e42] dark:hover:bg-[#a13a52] dark:shadow-[0_8px_24px_-8px_rgba(139,46,66,0.7)]"
                                        >
                                            <span className="relative z-10">
                                                {isSubmitting
                                                    ? "Sending..."
                                                    : "Request a Dining Proposal"}
                                            </span>
                                            {!prefersReducedMotion && !isSubmitting && (
                                                <motion.span
                                                    aria-hidden="true"
                                                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent"
                                                    initial={{ x: "-120%" }}
                                                    whileHover={{ x: "120%" }}
                                                    transition={{ duration: 0.7, ease: "easeInOut" }}
                                                />
                                            )}
                                        </motion.button>
                                    )}
                                </div>
                            </form>
                        )}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}