"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Calendar,
  ChefHat,
  ChevronDown,
  MapPin,
  Users,
} from "lucide-react";
import { useUiStore } from "@/store/useUiStore";
import { useBookingStore } from "@/store/useBookingStore";
import { cn } from "@/lib/cn";

const easeCurve = [0.22, 1, 0.36, 1] as const;

const GUEST_PRESETS = [
  { label: "2–6 guests (Intimate)", value: 4 },
  { label: "8–12 guests (Dinner party)", value: 10 },
  { label: "15–25 guests (Celebration)", value: 20 },
  { label: "30–60 guests (Reception)", value: 40 },
  { label: "60+ guests (Wedding / Gala)", value: 80 },
];

export function QuickInquiryBar({ className }: { className?: string }) {
  const setBookingDrawerOpen = useUiStore((s) => s.setBookingDrawerOpen);

  const eventDate = useBookingStore((s) => s.draft.eventDate);
  const guestCount = useBookingStore((s) => s.draft.guestCount);
  const venue = useBookingStore((s) => s.draft.venue);
  const updateDraft = useBookingStore((s) => s.updateDraft);

  const [dateValue, setDateValue] = useState(eventDate || "");
  const [guestsValue, setGuestsValue] = useState<string>(
    guestCount ? String(guestCount) : ""
  );
  const [locationValue, setLocationValue] = useState(venue || "");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    updateDraft({
      eventDate: dateValue,
      guestCount: guestsValue ? Number(guestsValue) : 12,
      venue: locationValue.trim(),
    });
    setBookingDrawerOpen(true);
  };

  return (
    <section
      aria-label="Quick event inquiry"
      className={cn(
        "relative w-full border-b border-border bg-[#f5f4ef] px-4 py-7 text-[#18221c] transition-colors duration-300 dark:border-white/10 dark:bg-[#141916] dark:text-[#eef3f0] sm:px-6 lg:px-8",
        className
      )}
    >
      <div className="mx-auto max-w-6xl py-14">
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55, ease: easeCurve }}
          className="rounded-3xl border border-[#18221c]/8 bg-white p-4 shadow-[0_14px_40px_rgba(16,22,19,0.06)] dark:border-white/10 dark:bg-[#1b221e] dark:shadow-[0_18px_48px_rgba(0,0,0,0.4)] sm:p-5 lg:rounded-full lg:px-6 lg:py-4"
        >
          <div className="grid grid-cols-1 items-center gap-4 lg:grid-cols-12 lg:gap-4">
            {/* Brand Prompt */}
            <div className="flex items-center gap-3.5 lg:col-span-3 lg:pr-2">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#243d32] text-[#e7efe9] shadow-xs dark:bg-[#2f5241]">
                <ChefHat className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#53665b] dark:text-[#8fa397]">
                  Quick Event Inquiry
                </p>
                <p className="truncate font-serif text-2xl font-medium leading-tight text-[#16201a] dark:text-white">
                  Tell us the basics
                </p>
              </div>
            </div>

            {/* Requested Date */}
            <div className="lg:col-span-2">
              <label
                htmlFor="quick-inquiry-date"
                className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#53665b] dark:text-[#8fa397]"
              >
                Requested Date
              </label>
              <div className="relative mt-1.5">
                <Calendar className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#2d6a4f] dark:text-[#7cc49b]" />
                <input
                  id="quick-inquiry-date"
                  type="date"
                  value={dateValue}
                  onChange={(e) => setDateValue(e.target.value)}
                  className="h-11 w-full rounded-2xl border border-[#18221c]/12 bg-[#f6f6f2] pl-10 pr-3 text-sm text-[#18221c] [color-scheme:light] transition focus:border-[#243d32] focus:bg-white focus:outline-none dark:border-white/12 dark:bg-[#131815] dark:text-[#eef3f0] dark:[color-scheme:dark] dark:focus:border-[#7cc49b] dark:focus:bg-[#131815]"
                />
              </div>
            </div>

            {/* Guest Count */}
            <div className="lg:col-span-3">
              <label
                htmlFor="quick-inquiry-guests"
                className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#53665b] dark:text-[#8fa397]"
              >
                Guest Count
              </label>
              <div className="relative mt-1.5">
                <Users className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#2d6a4f] dark:text-[#7cc49b]" />
                <select
                  id="quick-inquiry-guests"
                  value={guestsValue}
                  onChange={(e) => setGuestsValue(e.target.value)}
                  className={cn(
                    "h-11 w-full appearance-none rounded-2xl border border-[#18221c]/12 bg-[#f6f6f2] pl-10 pr-9 text-sm [color-scheme:light] transition focus:border-[#243d32] focus:bg-white focus:outline-none dark:border-white/12 dark:bg-[#131815] dark:[color-scheme:dark] dark:focus:border-[#7cc49b] dark:focus:bg-[#131815]",
                    guestsValue
                      ? "text-[#18221c] dark:text-[#eef3f0]"
                      : "text-[#7b8a81] dark:text-[#96a89e]"
                  )}
                >
                  <option
                    value=""
                    className="bg-white text-[#5c6d63] dark:bg-[#161c18] dark:text-[#96a89e]"
                  >
                    How many guests?
                  </option>
                  {GUEST_PRESETS.map((preset) => (
                    <option
                      key={preset.value}
                      value={preset.value}
                      className="bg-white text-[#18221c] dark:bg-[#161c18] dark:text-[#eef3f0]"
                    >
                      {preset.label}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5c6d63] dark:text-[#8fa397]" />
              </div>
            </div>

            {/* Location */}
            <div className="lg:col-span-2">
              <label
                htmlFor="quick-inquiry-location"
                className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#53665b] dark:text-[#8fa397]"
              >
                Location
              </label>
              <div className="relative mt-1.5">
                <MapPin className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#2d6a4f] dark:text-[#7cc49b]" />
                <input
                  id="quick-inquiry-location"
                  type="text"
                  value={locationValue}
                  onChange={(e) => setLocationValue(e.target.value)}
                  placeholder="Home, villa, venue"
                  className="h-11 w-full rounded-2xl border border-[#18221c]/12 bg-[#f6f6f2] pl-10 pr-3 text-sm text-[#18221c] placeholder:text-[#7b8a81] transition focus:border-[#243d32] focus:bg-white focus:outline-none dark:border-white/12 dark:bg-[#131815] dark:text-[#eef3f0] dark:placeholder:text-[#7f9187] dark:focus:border-[#7cc49b] dark:focus:bg-[#131815]"
                />
              </div>
            </div>

            {/* CTA */}
            <div className="lg:col-span-2 lg:flex lg:justify-end lg:self-end">
              <motion.button
                type="submit"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.97 }}
                className="group inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#243d32] px-5 text-sm font-medium text-white shadow-sm transition hover:bg-[#1a2e25] dark:bg-[#2f5241] dark:hover:bg-[#3b6652] lg:w-auto"
              >
                <span>Start Planning</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </motion.button>
            </div>
          </div>
        </motion.form>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.45, delay: 0.12, ease: easeCurve }}
          className="mt-3 text-center text-xs text-[#6e7d74] dark:text-[#8d9e94]"
        >
          Dates are requests until our team confirms availability, usually within
          one business day.
        </motion.p>
      </div>
    </section>
  );
}