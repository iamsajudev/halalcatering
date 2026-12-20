"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import {
  FOOTER_COMPANY,
  FOOTER_LEGAL,
  FOOTER_SERVICES,
  SITE_META,
} from "@/data/navigation";
import { ScrollToTop } from "@/components/layout/ScrollToTop";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

const COPYRIGHT_YEAR = 2026;
const easeCurve = [0.22, 1, 0.36, 1] as const;

function InstagramGlyph() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookGlyph() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.6 1.6-1.6h1.7V3c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.4H7.7v3.2h2.8V21h3Z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-border bg-[#eef2ef] text-[#28362e] transition-colors duration-300 dark:border-white/10 dark:bg-[#101613] dark:text-[#d3dad5]">
      <div className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8">
        {/* Top 4-column grid with subtle dividers */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: easeCurve }}
          className="grid grid-cols-1 gap-10 border-b border-[#18241d]/12 pb-14 dark:border-white/10 md:grid-cols-2 lg:grid-cols-4"
        >
          <div className="space-y-5 lg:pr-8">
            <Link
              href="/"
              aria-label={`${SITE_META.brand} home`}
              className="inline-flex shrink-0 items-center transition-opacity hover:opacity-85"
            >
              <Image
                src="/images/logo/logo-main.png"
                alt={SITE_META.brand}
                width={150}
                height={40}
                className="block  w-auto object-contain dark:hidden"
              />
              <Image
                src="/images/logo/logo-white.png"
                alt={SITE_META.brand}
                width={150}
                height={40}
                className="hidden  w-auto object-contain dark:block"
              />
            </Link>

            <p className="max-w-xs text-sm leading-relaxed text-[#526259] dark:text-[#9ca8a1]">
              {SITE_META.description}
            </p>

            <div className="flex items-center gap-2.5">
              <Link
                href="#instagram"
                aria-label="Instagram"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#18241d]/18 text-[#28362e] transition hover:-translate-y-0.5 hover:border-[#243d32] hover:bg-[#243d32] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2f5241] dark:border-white/15 dark:text-[#c8d1cb] dark:hover:border-white/40 dark:hover:bg-white/10 dark:hover:text-white"
              >
                <InstagramGlyph />
              </Link>
              <Link
                href="#facebook"
                aria-label="Facebook"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#18241d]/18 text-[#28362e] transition hover:-translate-y-0.5 hover:border-[#243d32] hover:bg-[#243d32] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2f5241] dark:border-white/15 dark:text-[#c8d1cb] dark:hover:border-white/40 dark:hover:bg-white/10 dark:hover:text-white"
              >
                <FacebookGlyph />
              </Link>
              <Link
                href="#pinterest"
                aria-label="Pinterest"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#18241d]/18 text-[#28362e] transition hover:-translate-y-0.5 hover:border-[#243d32] hover:bg-[#243d32] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2f5241] dark:border-white/15 dark:text-[#c8d1cb] dark:hover:border-white/40 dark:hover:bg-white/10 dark:hover:text-white"
              >
                <span className="text-xs font-semibold">P</span>
              </Link>
              <Link
                href="#tiktok"
                aria-label="TikTok"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#18241d]/18 text-[#28362e] transition hover:-translate-y-0.5 hover:border-[#243d32] hover:bg-[#243d32] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2f5241] dark:border-white/15 dark:text-[#c8d1cb] dark:hover:border-white/40 dark:hover:bg-white/10 dark:hover:text-white"
              >
                <span className="text-xs font-semibold">♪</span>
              </Link>
            </div>
          </div>

          <div className="lg:border-l lg:border-[#18241d]/12 lg:pl-8 dark:lg:border-white/10">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#5e6e65] dark:text-[#8d9a92]">
              Services
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {FOOTER_SERVICES.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="inline-block text-[#28362e] transition hover:translate-x-0.5 hover:text-[#18241d] focus-visible:outline-none focus-visible:underline dark:text-[#d3dad5] dark:hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:border-l lg:border-[#18241d]/12 lg:pl-8 dark:lg:border-white/10">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#5e6e65] dark:text-[#8d9a92]">
              Company
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {FOOTER_COMPANY.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="inline-block text-[#28362e] transition hover:translate-x-0.5 hover:text-[#18241d] focus-visible:outline-none focus-visible:underline dark:text-[#d3dad5] dark:hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:border-l lg:border-[#18241d]/12 lg:pl-8 dark:lg:border-white/10">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#5e6e65] dark:text-[#8d9a92]">
              Visit &amp; Contact
            </h3>
            <ul className="mt-5 space-y-3.5 text-sm text-[#28362e] dark:text-[#d3dad5]">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#2f5241] dark:text-[#729380]" />
                <span>{SITE_META.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-[#2f5241] dark:text-[#729380]" />
                <a
                  href="tel:8435550147"
                  className="transition hover:text-[#18241d] focus-visible:outline-none focus-visible:underline dark:hover:text-white"
                >
                  {SITE_META.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-[#2f5241] dark:text-[#729380]" />
                <a
                  href={`mailto:${SITE_META.email}`}
                  className="transition hover:text-[#18241d] focus-visible:outline-none focus-visible:underline dark:hover:text-white"
                >
                  {SITE_META.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="h-4 w-4 shrink-0 text-[#2f5241] dark:text-[#729380]" />
                <span>{SITE_META.hours}</span>
              </li>
            </ul>
          </div>
        </motion.div>

        {/* Large Outlined Brand Watermark */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: easeCurve }}
          className="select-none overflow-hidden py-6 text-center"
        >
          <p
            aria-hidden="true"
            className="font-serif text-[clamp(5.5rem,18vw,15rem)] font-medium leading-[0.82] tracking-tight text-transparent [-webkit-text-stroke:1px_rgba(36,61,50,0.2)] dark:[-webkit-text-stroke:1px_rgba(114,147,128,0.22)]"
          >
            {SITE_META.brand}
          </p>
        </motion.div>

        {/* Bottom Bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-[#18241d]/12 py-5 text-xs text-[#5e6e65] dark:border-white/10 dark:text-[#8d9a92] sm:flex-row">
          <p>
            © {COPYRIGHT_YEAR} {SITE_META.brand}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            {FOOTER_LEGAL.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="transition hover:text-[#18241d] focus-visible:outline-none focus-visible:underline dark:hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <span>{SITE_META.tagline}</span>
            <ThemeToggle className="h-8 w-8 border-[#18241d]/18 bg-white/60 dark:border-white/15 dark:bg-white/[0.04]" />
          </div>
        </div>
      </div>

      <ScrollToTop />
    </footer>
  );
}