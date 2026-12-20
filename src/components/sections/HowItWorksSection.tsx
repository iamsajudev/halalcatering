"use client";

import { useState } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  ClipboardCheck,
  MessageCircle,
  Wine,
} from "lucide-react";
import { useUiStore } from "@/store/useUiStore";
import { cn } from "@/lib/cn";

const easeCurve = [0.22, 1, 0.36, 1] as const;

export interface HowItWorksStep {
  number: string;
  title: string;
  description: string;
  icon: "message" | "menu" | "confirm" | "evening";
}

const DEFAULT_STEPS: HowItWorksStep[] = [
  {
    number: "01",
    title: "Tell us about your event",
    description:
      "Share the date, guest count and location. We reply within one business day.",
    icon: "message",
  },
  {
    number: "02",
    title: "Shape your menu",
    description:
      "We send a draft menu and refine it with you, with a tasting for larger events.",
    icon: "menu",
  },
  {
    number: "03",
    title: "Confirm your booking",
    description:
      "A deposit holds your date, and we confirm staffing, rentals and timings in writing.",
    icon: "confirm",
  },
  {
    number: "04",
    title: "Enjoy your evening",
    description:
      "We arrive early, cook, serve and leave the kitchen spotless. You stay with your guests.",
    icon: "evening",
  },
];

function StepIcon({ type }: { type: HowItWorksStep["icon"] }) {
  switch (type) {
    case "menu":
      return <BookOpen className="h-5 w-5" strokeWidth={1.6} />;
    case "confirm":
      return <ClipboardCheck className="h-5 w-5" strokeWidth={1.6} />;
    case "evening":
      return <Wine className="h-5 w-5" strokeWidth={1.6} />;
    case "message":
    default:
      return <MessageCircle className="h-5 w-5" strokeWidth={1.6} />;
  }
}

const stepsVariants: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1, delayChildren: 0.05 },
  },
};

const stepVariants: Variants = {
  hidden: { opacity: 0, y: 26 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: easeCurve },
  },
};

interface HowItWorksSectionProps {
  steps?: HowItWorksStep[];
  className?: string;
}

export function HowItWorksSection({
  steps = DEFAULT_STEPS,
  className,
}: HowItWorksSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeStep, setActiveStep] = useState(0);
  const setBookingDrawerOpen = useUiStore((s) => s.setBookingDrawerOpen);

  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className={cn(
        "relative w-full overflow-hidden border-y border-[#18221c]/10 bg-[#2d4a3a] py-20 text-white transition-colors duration-300 dark:border-white/10 dark:bg-[#192920] sm:py-24 lg:py-28",
        className
      )}
    >
      {/* Animated ambient glow orbs */}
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
              className="absolute -left-24 top-1/4 h-80 w-80 rounded-full bg-[#b9cfb8]/10 blur-3xl"
              animate={{ y: [0, -22, 0], x: [0, 14, 0] }}
              transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute -right-20 bottom-1/4 h-96 w-96 rounded-full bg-[#7cc49b]/10 blur-3xl"
              animate={{ y: [0, 20, 0], x: [0, -14, 0] }}
              transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
            />
          </>
        )}
      </motion.div>

      {/* Subtle Tiled Culinary Pattern — gentle drift */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120' viewBox='0 0 120 120'%3E%3Cg fill='none' stroke='%23ffffff' stroke-width='1.1' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M22 28c0-6 8-6 8 0v14M26 22v6M18 34h16'/%3E%3Cpath d='M68 24c4 4 4 12 0 16-4-4-4-12 0-16Z'/%3E%3Cpath d='M96 36l8-8m-4-2 6 6'/%3E%3Cpath d='M24 84c4-6 12-6 16 0-4 6-12 6-16 0Z'/%3E%3Cpath d='M66 78h14l-2 14H68l-2-14Zm3 0v-4a3 3 0 0 1 6 0v4'/%3E%3Ccircle cx='100' cy='86' r='5'/%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: "120px 120px",
        }}
        animate={
          prefersReducedMotion
            ? undefined
            : { backgroundPosition: ["0px 0px", "120px 120px"] }
        }
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55, ease: easeCurve }}
          className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end"
        >
          <div>
            <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#b7ccb9]">
              <motion.span
                className="h-px w-6 origin-left bg-[#b7ccb9]/70"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1, ease: easeCurve }}
              />
              <span>How It Works</span>
            </div>

            <motion.h2
              id="how-it-works-heading"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.15, ease: easeCurve }}
              className="mt-4 font-sans text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[3.1rem] lg:leading-[1.08]"
            >
              How the evening comes together
            </motion.h2>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.22, ease: easeCurve }}
          >
            <motion.button
              type="button"
              whileHover={prefersReducedMotion ? undefined : { y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setBookingDrawerOpen(true)}
              className="group/btn relative inline-flex w-fit shrink-0 items-center gap-2 overflow-hidden rounded-full bg-[#b9cfb8] px-6 py-3.5 text-sm font-medium text-[#17251d] shadow-sm transition hover:bg-[#cbe0ca] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span className="relative z-10">Start Planning</span>
              <ArrowRight className="relative z-10 h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-1" />
              {/* Shine sweep */}
              {!prefersReducedMotion && (
                <motion.span
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/35 to-transparent"
                  initial={{ x: "-120%" }}
                  whileHover={{ x: "120%" }}
                  transition={{ duration: 0.7, ease: "easeInOut" }}
                />
              )}
            </motion.button>
          </motion.div>
        </motion.div>

        {/* 4-Step Timeline */}
        <motion.div
          variants={stepsVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-6"
        >
          {steps.map((step, idx) => {
            const isActive = activeStep === idx;

            return (
              <motion.div
                key={step.number}
                variants={stepVariants}
                onMouseEnter={() => setActiveStep(idx)}
                className="group relative flex flex-col"
              >
                {/* Connector Line (Desktop) — animated grow */}
                {idx < steps.length - 1 && (
                  <motion.div
                    aria-hidden="true"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.7,
                      delay: 0.2 + idx * 0.12,
                      ease: easeCurve,
                    }}
                    style={{ originX: 0 }}
                    className={cn(
                      "pointer-events-none absolute left-[5.25rem] top-9 hidden h-px w-[calc(100%-4rem)] transition-colors duration-300 lg:block",
                      idx === steps.length - 2
                        ? "bg-gradient-to-r from-white/30 to-transparent"
                        : isActive
                        ? "bg-white/45"
                        : "bg-white/25"
                    )}
                  />
                )}

                {/* Step Medallion */}
                <button
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  aria-pressed={isActive}
                  className="relative flex w-fit items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b9cfb8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#2d4a3a]"
                >
                  <motion.span
                    className={cn(
                      "relative flex h-[4.5rem] w-[4.5rem] items-center justify-center rounded-full border transition-colors duration-300",
                      isActive
                        ? "border-[#b9cfb8] bg-[#b9cfb8] text-[#17251d]"
                        : "border-white/30 bg-[#233b2e]/70 text-white/90 group-hover:border-[#b9cfb8]/70"
                    )}
                    whileHover={
                      prefersReducedMotion ? undefined : { scale: 1.06 }
                    }
                    whileTap={{ scale: 0.96 }}
                    transition={{ type: "spring", stiffness: 300, damping: 18 }}
                  >
                    {/* Active pulse ring */}
                    {isActive && !prefersReducedMotion && (
                      <motion.span
                        aria-hidden="true"
                        className="absolute inset-0 rounded-full border-2 border-[#b9cfb8]"
                        initial={{ scale: 1, opacity: 0.6 }}
                        animate={{ scale: 1.35, opacity: 0 }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: "easeOut",
                        }}
                      />
                    )}
                    <motion.span
                      className="inline-flex"
                      whileHover={
                        prefersReducedMotion ? undefined : { rotate: 8 }
                      }
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 18,
                      }}
                    >
                      <StepIcon type={step.icon} />
                    </motion.span>
                  </motion.span>

                  <motion.span
                    className={cn(
                      " -ml-3 -mt-10 flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-semibold transition-colors duration-300",
                      isActive
                        ? "bg-[#e7f0e6] text-[#17251d]"
                        : "bg-[#9eb7a3] text-[#17251d]"
                    )}
                    whileHover={
                      prefersReducedMotion ? undefined : { y: -2, scale: 1.08 }
                    }
                    transition={{ type: "spring", stiffness: 300, damping: 18 }}
                  >
                    {step.number}
                  </motion.span>
                </button>

                {/* Copy */}
                <h3 className="mt-6 font-sans text-xl font-semibold tracking-tight text-white">
                  {step.title}
                </h3>
                <p className="mt-2.5 max-w-xs text-sm leading-relaxed text-[#c6d6cb]">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}