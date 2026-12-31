"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import {
  FOOTER_COMPANY,
  FOOTER_LEGAL,
  FOOTER_SERVICES,
  SITE_META,
} from "@/data/navigation";
import { ScrollToTop } from "@/components/layout/ScrollToTop";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { useSiteData } from "@/components/layout/SiteDataProvider";

const COPYRIGHT_YEAR = 2026;
const easeCurve = [0.22, 1, 0.36, 1] as const;

function InstagramGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
      <path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.6 1.6-1.6h1.7V3c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.4H7.7v3.2h2.8V21h3Z" />
    </svg>
  );
}

const gridVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};

const columnVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: easeCurve } },
};

const listVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05, delayChildren: 0.05 } },
};

const listItemVariants: Variants = {
  hidden: { opacity: 0, x: -8 },
  show: { opacity: 1, x: 0, transition: { duration: 0.35, ease: easeCurve } },
};

const socials = [
  { href: "#instagram", label: "Instagram", icon: <InstagramGlyph /> },
  { href: "#facebook", label: "Facebook", icon: <FacebookGlyph /> },
  { href: "#pinterest", label: "Pinterest", icon: <span className="text-xs font-semibold">P</span> },
  { href: "#tiktok", label: "TikTok", icon: <span className="text-xs font-semibold">♪</span> },
];

export function Footer() {
  const prefersReducedMotion = useReducedMotion();
  const siteData = useSiteData();

  const brand = siteData?.site.brand || SITE_META.brand;
  const tagline = siteData?.site.tagline || SITE_META.tagline;
  const description = siteData?.site.description || SITE_META.description;
  const address = siteData?.site.address || SITE_META.address;
  const phoneDisplay = siteData?.site.phone_display || SITE_META.phoneDisplay;
  const phoneHref = siteData?.site.phone_href || SITE_META.phoneHref;
  const email = siteData?.site.email || SITE_META.email;
  const hours = siteData?.site.hours || SITE_META.hours;
  const logoMain = siteData?.site.logo_main_url || "/images/logo/logo-main.png";
  const logoWhite = siteData?.site.logo_white_url || "/images/logo/logo-white.png";
  const footerBg = siteData?.site.footer_bg_url || "/images/fooer-bg.webp";
  const footerCopyright =
    siteData?.site.footer_copyright?.trim() ||
    `© ${COPYRIGHT_YEAR} ${brand}. All rights reserved.`;
  const apiSocials = siteData?.site.social_links?.filter((s) => s.url?.trim());
  const socialItems =
    apiSocials && apiSocials.length > 0
      ? apiSocials.map((s) => {
          const p = s.platform.toLowerCase();
          const icon =
            p === "instagram" ? (
              <InstagramGlyph />
            ) : p === "facebook" ? (
              <FacebookGlyph />
            ) : p === "pinterest" ? (
              <span className="text-xs font-semibold">P</span>
            ) : (
              <span className="text-xs font-semibold">♪</span>
            );
          return {
            href: s.url,
            label: s.label || s.platform,
            icon,
            external: /^https?:\/\//i.test(s.url),
          };
        })
      : socials.map((s) => ({ ...s, external: false }));
  const footerServices = siteData?.navigation.footer_services?.length
    ? siteData.navigation.footer_services
    : FOOTER_SERVICES;
  const footerCompany = siteData?.navigation.footer_company?.length
    ? siteData.navigation.footer_company
    : FOOTER_COMPANY;
  const footerLegal = siteData?.navigation.footer_legal?.length
    ? siteData.navigation.footer_legal
    : FOOTER_LEGAL;

  return (
    <footer className="relative overflow-hidden border-t border-[#18241d]/10 bg-[#eef2ef] text-[#28362e] transition-colors duration-300 dark:border-white/10 dark:bg-[#0f1411] dark:text-[#d3dad5]">
      {/* === Simple background image === */}
      <Image
        src={footerBg}
        alt=""
        fill
        sizes="100vw"
        className="pointer-events-none object-cover object-center opacity-[0.14] dark:opacity-[0.20]"
      />
      {/* Soft gradient overlay for legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#eef2ef]/85 via-[#eef2ef]/70 to-[#eef2ef]/95 dark:from-[#0f1411]/85 dark:via-[#0f1411]/70 dark:to-[#0f1411]/95"
      />

      <div className="relative mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8">
        {/* === Top 4-column grid === */}
        <motion.div
          variants={gridVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 gap-10 border-b border-[#18241d]/12 pb-14 dark:border-white/10 md:grid-cols-2 lg:grid-cols-12"
        >
          {/* Column 1: Brand (logo image) */}
          <motion.div variants={columnVariants} className="space-y-5 lg:col-span-4 lg:pr-8">
            <motion.div
              whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
              transition={{ duration: 0.25, ease: easeCurve }}
              className="inline-flex"
            >
              <Link
                href="/"
                aria-label={`${brand} home`}
                className="inline-flex shrink-0 items-center transition-opacity hover:opacity-85"
              >
                <Image
                  src={logoMain}
                  alt={brand}
                  width={150}
                  height={40}
                  className="block w-auto object-contain dark:hidden"
                />
                <Image
                  src={logoWhite}
                  alt={brand}
                  width={150}
                  height={40}
                  className="hidden w-auto object-contain dark:block"
                />

              </Link>
            </motion.div>

            <p className="max-w-xs text-sm leading-relaxed text-[#526259] dark:text-[#9ca8a1]">
              {description}
            </p>
          </motion.div>

          {/* Column 2: Services */}
          <motion.div
            variants={columnVariants}
            className="lg:col-span-3 lg:border-l lg:border-[#18241d]/12 lg:pl-8 dark:lg:border-white/10"
          >
            <motion.h3
              className="text-xs font-semibold uppercase tracking-[0.18em] text-[#5e6e65] dark:text-[#8d9a92]"
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, ease: easeCurve }}
            >
              Services
            </motion.h3>
            <motion.ul
              variants={listVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              className="mt-5 space-y-3 text-sm"
            >
              {footerServices.slice(0, 6).map((item) => (
                <motion.li key={item.label} variants={listItemVariants}>
                  <Link
                    href={item.href}
                    className="group/link relative inline-block text-[#28362e] transition-colors hover:text-[#18241d] focus-visible:outline-none focus-visible:underline dark:text-[#d3dad5] dark:hover:text-white"
                  >
                    <span className="relative">
                      {item.label}
                      <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-current transition-all duration-300 group-hover/link:w-full" />
                    </span>
                  </Link>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>

          {/* Column 3: Company */}
          <motion.div
            variants={columnVariants}
            className="lg:col-span-2 lg:border-l lg:border-[#18241d]/12 lg:pl-8 dark:lg:border-white/10"
          >
            <motion.h3
              className="text-xs font-semibold uppercase tracking-[0.18em] text-[#5e6e65] dark:text-[#8d9a92]"
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, ease: easeCurve }}
            >
              Company
            </motion.h3>
            <motion.ul
              variants={listVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              className="mt-5 space-y-3 text-sm"
            >
              {footerCompany.map((item) => (
                <motion.li key={item.label} variants={listItemVariants}>
                  <Link
                    href={item.href}
                    className="group/link relative inline-block text-[#28362e] transition-colors hover:text-[#18241d] focus-visible:outline-none focus-visible:underline dark:text-[#d3dad5] dark:hover:text-white"
                  >
                    <span className="relative">
                      {item.label}
                      <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-current transition-all duration-300 group-hover/link:w-full" />
                    </span>
                  </Link>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>

          {/* Column 4: Visit & Contact */}
          <motion.div
            variants={columnVariants}
            className="lg:col-span-3 lg:border-l lg:border-[#18241d]/12 lg:pl-8 dark:lg:border-white/10"
          >
            <motion.h3
              className="text-xs font-semibold uppercase tracking-[0.18em] text-[#5e6e65] dark:text-[#8d9a92]"
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, ease: easeCurve }}
            >
              Visit &amp; Contact
            </motion.h3>
            <motion.ul
              variants={listVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              className="mt-5 space-y-3.5 text-sm text-[#28362e] dark:text-[#d3dad5]"
            >
              <motion.li variants={listItemVariants} className="flex items-start gap-3">
                <motion.span
                  className="mt-0.5 inline-flex text-[#2f5241] dark:text-[#729380]"
                  whileHover={prefersReducedMotion ? undefined : { scale: 1.15 }}
                  transition={{ type: "spring", stiffness: 300, damping: 18 }}
                >
                  <MapPin className="h-4 w-4 shrink-0" />
                </motion.span>
                <span>{address}</span>
              </motion.li>
              <motion.li variants={listItemVariants} className="flex items-center gap-3">
                <motion.span
                  className="inline-flex text-[#2f5241] dark:text-[#729380]"
                  whileHover={prefersReducedMotion ? undefined : { scale: 1.15 }}
                  transition={{ type: "spring", stiffness: 300, damping: 18 }}
                >
                  <Phone className="h-4 w-4 shrink-0" />
                </motion.span>
                <a
                  href={phoneHref}
                  className="transition hover:text-[#18241d] focus-visible:outline-none focus-visible:underline dark:hover:text-white"
                >
                  {phoneDisplay}
                </a>
              </motion.li>
              <motion.li variants={listItemVariants} className="flex items-center gap-3">
                <motion.span
                  className="inline-flex text-[#2f5241] dark:text-[#729380]"
                  whileHover={prefersReducedMotion ? undefined : { scale: 1.15 }}
                  transition={{ type: "spring", stiffness: 300, damping: 18 }}
                >
                  <Mail className="h-4 w-4 shrink-0" />
                </motion.span>
                <a
                  href={`mailto:${email}`}
                  className="transition hover:text-[#18221d] focus-visible:outline-none focus-visible:underline dark:hover:text-white"
                >
                  {email}
                </a>
              </motion.li>
              <motion.li variants={listItemVariants} className="flex items-center gap-3">
                <motion.span
                  className="inline-flex text-[#2f5241] dark:text-[#729380]"
                  whileHover={prefersReducedMotion ? undefined : { scale: 1.15 }}
                  transition={{ type: "spring", stiffness: 300, damping: 18 }}
                >
                  <Clock className="h-4 w-4 shrink-0" />
                </motion.span>
                <span>{hours}</span>
              </motion.li>
              <div className="flex items-center gap-2.5 mt-10">
                {socialItems.map((s) => (
                  <motion.div
                    key={s.label}
                    whileHover={prefersReducedMotion ? undefined : { y: -3, scale: 1.08 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ type: "spring", stiffness: 300, damping: 18 }}
                  >
                    <Link
                      href={s.href}
                      aria-label={s.label}
                      {...(s.external
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#18241d]/18 text-[#28362e] transition-colors hover:border-[#243d32] hover:bg-[#243d32] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2f5241] dark:border-white/15 dark:text-[#c8d1cb] dark:hover:border-white/40 dark:hover:bg-white/10 dark:hover:text-white"
                    >
                      {s.icon}
                    </Link>
                  </motion.div>
                ))}
              </div>
            </motion.ul>
          </motion.div>
        </motion.div>

        {/* === Animated Big Brand Watermark === */}
        <div className="select-none overflow-hidden py-6 text-center">
          <motion.p
            aria-hidden="true"
            className="font-serif text-[clamp(5.5rem,18vw,8rem)] -mb-12 font-medium leading-[0.82] tracking-tight text-transparent [-webkit-text-stroke:1px_rgba(124,196,155,0.55)] dark:[-webkit-text-stroke:1px_rgba(124,196,155,0.7)]"
            initial={{ opacity: 0, y: 40, scale: 0.94 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.9, ease: easeCurve }}
          >
            <motion.span
              className="inline-block"
              animate={
                prefersReducedMotion
                  ? undefined
                  : {
                    // Neon flicker + breathing glow
                    opacity: [0.85, 1, 0.92, 1, 0.85],
                    filter: [
                      "drop-shadow(0 0 0px rgba(124,196,155,0))",
                      "drop-shadow(0 0 18px rgba(124,196,155,0.45)) drop-shadow(0 0 38px rgba(124,196,155,0.25))",
                      "drop-shadow(0 0 10px rgba(124,196,155,0.35)) drop-shadow(0 0 26px rgba(124,196,155,0.18))",
                      "drop-shadow(0 0 22px rgba(124,196,155,0.55)) drop-shadow(0 0 48px rgba(124,196,155,0.3))",
                      "drop-shadow(0 0 0px rgba(124,196,155,0))",
                    ],
                    y: [0, -6, 0],
                    letterSpacing: ["-0.02em", "0.015em", "-0.02em"],
                  }
              }
              transition={{
                duration: 7,
                repeat: Infinity,
                ease: "easeInOut",
                times: [0, 0.25, 0.5, 0.75, 1],
              }}
            >
              {brand}
            </motion.span>
          </motion.p>
        </div>

        {/* === Bottom Bar === */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.1, ease: easeCurve }}
          className="flex flex-col items-center justify-between gap-4 border-t border-[#18241d]/12 py-5 text-xs text-[#5e6e65] dark:border-white/10 dark:text-[#8d9a92] sm:flex-row"
        >
          <p className="text-center text-[#5e6e65] dark:text-[#8d9a92] flex">
            {footerCopyright} Created By
            <Link href="https://flixzaglobal.com/" target="_blank" rel="noopener noreferrer"
              className="ml-1 font-semibold text-[#28362e] transition-colors hover:text-[#18241d] focus-visible:outline-none 
              focus-visible:underline dark:text-[#d3dad5] dark:hover:text-white">
              <Image
                className="ml-2"
                src="/images/dev-logo.png"
                alt="Flixa Global"
                width={52}
                height={52}
              />
            </Link>
          </p>
          <div className="flex flex-wrap items-center gap-6">
            {footerLegal.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="group/legal relative transition-colors hover:text-[#18241d] focus-visible:outline-none focus-visible:underline dark:hover:text-white"
              >
                <span className="relative">
                  {item.label}
                  <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-current transition-all duration-300 group-hover/legal:w-full" />
                </span>
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <span>{tagline}</span>
            <motion.div
              whileHover={prefersReducedMotion ? undefined : { scale: 1.1, rotate: 8 }}
              transition={{ type: "spring", stiffness: 300, damping: 18 }}
            >
              <ThemeToggle className="h-8 w-8 border-[#18241d]/18 bg-white/60 dark:border-white/15 dark:bg-white/[0.04]" />
            </motion.div>
          </div>
        </motion.div>
      </div>

      <ScrollToTop />
    </footer>
  );
}