"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

const easeCurve = [0.22, 1, 0.36, 1] as const;

export interface PartnerBrand {
  id: string;
  name: string;
  subtitle?: string;
  variant: "oyster" | "magnolia" | "ember" | "cellars" | "farms";
}

const DEFAULT_BRANDS: PartnerBrand[] = [
  {
    id: "tidewater",
    name: "TIDEWATER",
    subtitle: "OYSTER CO.",
    variant: "oyster",
  },
  {
    id: "magnolia-hall",
    name: "MAGNOLIA HALL",
    subtitle: "CHARLESTON · SC",
    variant: "magnolia",
  },
  {
    id: "oak-ember",
    name: "Oak & Ember",
    variant: "ember",
  },
  {
    id: "palmetto-cellars",
    name: "PALMETTO CELLARS",
    subtitle: "EST. 1998",
    variant: "cellars",
  },
  {
    id: "saltmarsh-farms",
    name: "Saltmarsh Farms",
    subtitle: "JOHNS ISLAND",
    variant: "farms",
  },
];

function BrandEmblem({ variant }: { variant: PartnerBrand["variant"] }) {
  switch (variant) {
    case "oyster":
      return (
        <svg
          viewBox="0 0 36 36"
          className="h-8 w-8 shrink-0"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          aria-hidden="true"
        >
          <path d="M18 32L5 14a16 16 0 0 1 26 0L18 32Z" />
          <path d="M18 32V7M18 32l-6.5-21M18 32l6.5-21" />
        </svg>
      );
    case "magnolia":
      return (
        <svg
          viewBox="0 0 40 28"
          className="h-6 w-9 shrink-0"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.35"
          aria-hidden="true"
        >
          <path d="M20 4c2.5 5.5 2.5 14 0 20-2.5-6-2.5-14.5 0-20Z" />
          <path d="M19 24c-5.5-2-10.5-7.5-12.5-14 5.5 1 9.5 4.5 12.5 14Z" />
          <path d="M21 24c5.5-2 10.5-7.5 12.5-14-5.5 1-9.5 4.5-12.5 14Z" />
        </svg>
      );
    case "ember":
      return (
        <svg
          viewBox="0 0 32 32"
          className="h-7 w-7 shrink-0"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          aria-hidden="true"
        >
          <circle cx="16" cy="16" r="13" />
          <path
            d="M16 9c2.5 3.4 4.5 5.6 4.5 8.5a4.5 4.5 0 1 1-9 0c0-1.9.9-3.4 2-4.8.2 1.6 1 2.4 1.8 2.4.5 0 .7-2.4.7-6.1Z"
            fill="currentColor"
            stroke="none"
          />
        </svg>
      );
    case "cellars":
      return (
        <svg
          viewBox="0 0 32 32"
          className="h-7 w-7 shrink-0"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          aria-hidden="true"
        >
          <path d="M10 6h12v6a6 6 0 0 1-12 0V6Z" />
          <path d="M16 18v9M11 27h10" />
        </svg>
      );
    case "farms":
    default:
      return (
        <svg
          viewBox="0 0 32 32"
          className="h-7 w-7 shrink-0"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          aria-hidden="true"
        >
          <path d="M7 25C7 14 15 7 25 7c0 10-7 18-18 18Z" />
          <path d="M7 25 20 12" />
        </svg>
      );
  }
}

interface BrandSliderSectionProps {
  brands?: PartnerBrand[];
  durationSeconds?: number;
  className?: string;
}

export function BrandSliderSection({
  brands = DEFAULT_BRANDS,
  durationSeconds = 60,
  className,
}: BrandSliderSectionProps) {
  const [paused, setPaused] = useState(false);

  // Duplicate twice so wide viewports never expose a gap during the -50% loop
  const trackBrands = [...brands, ...brands, ...brands];

  return (
    <section
      aria-label="Culinary and venue partners"
      className={cn(
        "w-full overflow-hidden border-b border-[#18221c]/10 bg-[#f6f5f0] py-9 text-[#5c6660] transition-colors duration-300 dark:border-white/10 dark:bg-[#121614] dark:text-[#96a59c]",
        className
      )}
    >
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.6, ease: easeCurve }}
        className="relative"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {/* Left & Right Edge Fades */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-14 bg-gradient-to-r from-[#f6f5f0] to-transparent dark:from-[#121614] sm:w-28"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-14 bg-gradient-to-l from-[#f6f5f0] to-transparent dark:from-[#121614] sm:w-28"
        />

        <div
          className="flex w-max items-center gap-14 px-6 sm:gap-20"
          style={{
            animation: `savrio-brand-marquee ${durationSeconds}s linear infinite`,
            animationPlayState: paused ? "paused" : "running",
          }}
        >
          {trackBrands.map((brand, idx) => (
            <div
              key={`${brand.id}-${idx}`}
              className="flex shrink-0 items-center gap-3 opacity-75 transition-opacity duration-300 hover:opacity-100"
            >
              <BrandEmblem variant={brand.variant} />

              {brand.variant === "ember" || brand.variant === "farms" ? (
                <div className="leading-none">
                  <span className="font-serif text-xl font-semibold tracking-tight text-[#434e48] dark:text-[#b4c2b9]">
                    {brand.name}
                  </span>
                  {brand.subtitle && (
                    <span className="mt-1 block text-[9px] font-semibold tracking-[0.24em] text-[#78857d] dark:text-[#7e8f85]">
                      {brand.subtitle}
                    </span>
                  )}
                </div>
              ) : (
                <div className="leading-none">
                  <span className="block text-sm font-semibold tracking-[0.22em] text-[#434e48] dark:text-[#b4c2b9]">
                    {brand.name}
                  </span>
                  {brand.subtitle && (
                    <span className="mt-1 flex items-center gap-2 text-[9px] font-medium tracking-[0.2em] text-[#78857d] dark:text-[#7e8f85]">
                      <span className="h-px w-3 bg-current opacity-50" />
                      <span>{brand.subtitle}</span>
                      <span className="h-px w-3 bg-current opacity-50" />
                    </span>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </motion.div>

      <style jsx>{`
        @keyframes savrio-brand-marquee {
          0% {
            transform: translate3d(0, 0, 0);
          }
          100% {
            transform: translate3d(-50%, 0, 0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          div[style*="savrio-brand-marquee"] {
            animation: none !important;
          }
        }
      `}</style>
    </section>
  );
}