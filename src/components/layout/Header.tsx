"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, Menu, Search, X } from "lucide-react";
import { MENU_CATEGORIES } from "@/data/menus";
import { NAV_ITEMS, SITE_META } from "@/data/navigation";
import { useUiStore } from "@/store/useUiStore";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { useSiteData } from "@/components/layout/SiteDataProvider";
import { mapApiNavItems } from "@/lib/api";
import { cn } from "@/lib/cn";
import TopBar from "./TopBar";

const easeCurve = [0.22, 1, 0.36, 1] as const;
const MotionLink = motion.create(Link);
function normalizeHref(href: string) {
  if (!href) return "/";
  return href.startsWith("/") ? href : `/${href}`;
}

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const siteData = useSiteData();

  const brand = siteData?.site.brand || SITE_META.brand;
  const logoMain = siteData?.site.logo_main_url || "/images/logo/logo-main.png";
  const logoWhite = siteData?.site.logo_white_url || "/images/logo/logo-white.png";
  const navItems = siteData?.navigation.header?.length
    ? mapApiNavItems(siteData.navigation.header)
    : NAV_ITEMS;

  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [isPinned, setIsPinned] = useState(false);
  const [navHeight, setNavHeight] = useState(80);

  const topWrapRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLDivElement>(null);

  const mobileNavOpen = useUiStore((s) => s.mobileNavOpen);
  const setMobileNavOpen = useUiStore((s) => s.setMobileNavOpen);
  const searchOpen = useUiStore((s) => s.searchOpen);
  const setSearchOpen = useUiStore((s) => s.setSearchOpen);

  useEffect(() => {
    const updateMetrics = () => {
      const topHeight = topWrapRef.current?.offsetHeight ?? 36;
      const currentNavHeight = navRef.current?.offsetHeight ?? 80;
      setNavHeight(currentNavHeight);
      setIsPinned(window.scrollY >= topHeight);
    };

    updateMetrics();
    window.addEventListener("scroll", updateMetrics, { passive: true });
    window.addEventListener("resize", updateMetrics);
    return () => {
      window.removeEventListener("scroll", updateMetrics);
      window.removeEventListener("resize", updateMetrics);
    };
  }, []);

  const closeMenus = () => {
    setOpenDropdown(null);
    setHoveredNav(null);
    setMobileNavOpen(false);
  };

  const categoryMenuItems = siteData?.categories_summary?.length
    ? siteData.categories_summary.map((category) => ({
        label: category.title,
        href: category.href,
        meta: `${category.index} · ${category.item_count_label}`,
      }))
    : MENU_CATEGORIES.map((category) => ({
        label: category.title,
        href: category.href,
        meta: `${category.index} · ${category.itemCountLabel}`,
      }));

  return (
    <header className="w-full">
      <div ref={topWrapRef}>
        <TopBar />
      </div>

      {isPinned && <div style={{ height: navHeight }} aria-hidden="true" />}

      <div
        ref={navRef}
        className={cn(
          "transition-all duration-300 ease-out",
          isPinned
            ? "fixed inset-x-0 top-0 z-40 border-b border-border/70 bg-bg/85 shadow-[0_8px_30px_rgba(0,0,0,0.06)] backdrop-blur-xl dark:border-white/10 dark:shadow-[0_12px_40px_rgba(0,0,0,0.45)]"
            : "relative z-30 border-b border-border/50 bg-bg/95 backdrop-blur-md"
        )}
      >
        <div
          className={cn(
            "mx-auto flex max-w-7xl items-center justify-between px-4 transition-all duration-300 sm:px-6 lg:px-8",
            isPinned ? "h-[72px]" : "h-20"
          )}
        >
          <Link
            href="/"
            onClick={closeMenus}
            aria-label={`${brand} home`}
            className="inline-flex shrink-0 items-center transition-opacity hover:opacity-85"
          >
            <Image
              src={logoMain}
              alt={brand}
              width={110}
              height={40}
              priority
              className="block w-auto object-contain dark:hidden"
            />
            <Image
              src={logoWhite}
              alt={brand}
              width={110}
              height={40}
              priority
              className="hidden w-auto object-contain dark:block"
            />
          </Link>

          <nav
            aria-label="Primary navigation"
            onMouseLeave={() => {
              setHoveredNav(null);
              setOpenDropdown(null);
            }}
            className="hidden items-center gap-1 rounded-full border border-border/60 bg-surface/65 p-1.5 backdrop-blur-md dark:border-white/10 dark:bg-white/[0.04] lg:flex"
          >
            {navItems.map((item) => {
              const safeHref = normalizeHref(item.href);
              const isHome = safeHref === "/" || item.label.toLowerCase() === "home";
              const isMenus = item.label.toLowerCase() === "menus";
              const dropdownItems = isMenus
                ? categoryMenuItems
                : item.items?.map((sub) => ({
                  label: sub.label,
                  href: sub.href,
                  meta: undefined,
                }));
              const hasSub = !isHome && Boolean(dropdownItems?.length);

              const isSubActive = Boolean(
                dropdownItems?.some((sub) => {
                  const subPath = normalizeHref(sub.href).split("#")[0] || "/";
                  return pathname === subPath || pathname.startsWith(`${subPath}/`);
                })
              );

              const itemPath = safeHref.split("#")[0] || "/";
              const isActive = isHome
                ? pathname === "/"
                : pathname === itemPath ||
                pathname.startsWith(`${itemPath}/`) ||
                isSubActive;

              const isOpen = openDropdown === item.label;
              const isHovered = hoveredNav === item.label;

              if (!hasSub) {
                return (
                  <Link
                    key={item.label}
                    href={safeHref}
                    aria-current={isActive ? "page" : undefined}
                    onClick={closeMenus}
                    onMouseEnter={() => {
                      setHoveredNav(item.label);
                      setOpenDropdown(null);
                    }}
                    className={cn(
                      "relative rounded-full px-4 py-1.5 text-sm font-medium transition-colors hover:text-ink",
                      isActive ? "text-ink" : "text-ink/80"
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ duration: 0.22, ease: easeCurve }}
                        className="absolute inset-0 rounded-full bg-[#243d32]/12 ring-1 ring-[#243d32]/25 dark:bg-[#7cc49b]/15 dark:ring-[#7cc49b]/30"
                      />
                    )}
                    {isHovered && !isActive && (
                      <motion.span
                        layoutId="nav-hover-pill"
                        transition={{ duration: 0.2, ease: easeCurve }}
                        className="absolute inset-0 rounded-full bg-surface-muted/90 dark:bg-white/10"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </Link>
                );
              }

              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => {
                    setHoveredNav(item.label);
                    setOpenDropdown(item.label);
                  }}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => setOpenDropdown(isOpen ? null : item.label)}
                    className={cn(
                      "relative inline-flex items-center gap-1 rounded-full px-4 py-1.5 text-sm font-medium transition-colors hover:text-ink",
                      isActive ? "text-ink" : "text-ink/80"
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ duration: 0.22, ease: easeCurve }}
                        className="absolute inset-0 rounded-full bg-[#243d32]/12 ring-1 ring-[#243d32]/25 dark:bg-[#7cc49b]/15 dark:ring-[#7cc49b]/30"
                      />
                    )}
                    {(isHovered || isOpen) && !isActive && (
                      <motion.span
                        layoutId="nav-hover-pill"
                        transition={{ duration: 0.2, ease: easeCurve }}
                        className="absolute inset-0 rounded-full bg-surface-muted/90 dark:bg-white/10"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                    <ChevronDown
                      className={cn(
                        "relative z-10 h-3.5 w-3.5 transition-transform duration-200",
                        isOpen && "rotate-180"
                      )}
                    />
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.97 }}
                        transition={{ duration: 0.18, ease: easeCurve }}
                        className="absolute left-0 top-full pt-3"
                      >
                        <div
                          className={cn(
                            "overflow-hidden rounded-2xl border border-border/80 bg-surface/95 p-1.5 shadow-xl shadow-black/10 backdrop-blur-xl dark:border-white/10 dark:bg-[#161b18]/95 dark:shadow-black/50",
                            isMenus ? "w-72" : "w-56"
                          )}
                        >
                          {isMenus && (
                            <Link
                              href={safeHref}
                              onClick={closeMenus}
                              className="mb-1 flex items-center justify-between rounded-xl border-b border-border/60 px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#243d32] transition hover:bg-surface-muted dark:border-white/10 dark:text-[#7cc49b] dark:hover:bg-white/[0.08]"
                            >
                              <span>All Categories</span>
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </Link>
                          )}

                          {dropdownItems?.map((sub) => {
                            const subHref = normalizeHref(sub.href);
                            const subPath = subHref.split("#")[0] || "/";
                            const isSubItemActive =
                              pathname === subPath ||
                              pathname.startsWith(`${subPath}/`);

                            return (
                              <Link
                                key={sub.label}
                                href={subHref}
                                aria-current={isSubItemActive ? "page" : undefined}
                                onClick={closeMenus}
                                className={cn(
                                  "group flex items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-sm transition-all hover:bg-surface-muted hover:pl-4 hover:text-ink dark:hover:bg-white/[0.08]",
                                  isSubItemActive
                                    ? "bg-[#243d32]/10 font-medium text-ink dark:bg-[#7cc49b]/15"
                                    : "text-ink/80"
                                )}
                              >
                                <span className="truncate">{sub.label}</span>
                                <span className="flex shrink-0 items-center gap-1.5">
                                  {sub.meta && (
                                    <span className="text-[10px] font-medium text-ink/55 dark:text-[#8fa397]">
                                      {sub.meta}
                                    </span>
                                  )}
                                  <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-70" />
                                </span>
                              </Link>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 sm:gap-2.5">
            <motion.button
              type="button"
              whileTap={{ scale: 0.94 }}
              onClick={() => setSearchOpen(!searchOpen)}
              aria-label="Toggle site search"
              className={cn(
                "inline-flex h-9 w-9 items-center justify-center rounded-full border border-border/70 bg-surface/70 text-ink/80 transition hover:bg-surface-muted hover:text-ink dark:border-white/10 dark:bg-white/[0.04]",
                searchOpen && "border-[#243d32]/40 bg-surface-muted text-ink"
              )}
            >
              {searchOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Search className="h-4 w-4" />
              )}
            </motion.button>

            <ThemeToggle className="border-border/70 bg-surface/70 dark:border-white/10 dark:bg-white/[0.04]" />



            <MotionLink
              href="/contact"
              onClick={closeMenus}
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.97 }}
              className="group hidden items-center gap-2 rounded-full bg-[#243d32] px-5 py-2.5 text-sm font-medium text-[#f4f7f5] shadow-sm shadow-[#243d32]/25 ring-1 ring-white/10 transition hover:bg-[#1a2e25] dark:bg-[#315946] dark:hover:bg-[#3d6d56] sm:inline-flex"
            >
              <span>Plan Your Dinner</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </MotionLink>

            <motion.button
              type="button"
              whileTap={{ scale: 0.94 }}
              onClick={() => setMobileNavOpen(!mobileNavOpen)}
              aria-label="Toggle mobile menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border/70 bg-surface/70 text-ink lg:hidden"
            >
              {mobileNavOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </motion.button>
          </div>
        </div>

        <AnimatePresence initial={false}>
          {searchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.22, ease: easeCurve }}
              className="overflow-hidden border-t border-border/60 bg-surface/95 backdrop-blur-xl dark:border-white/10"
            >
              <div className="px-4 py-3.5 sm:px-6 lg:px-8">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    const trimmed = query.trim();
                    setSearchOpen(false);
                    if (trimmed) {
                      router.push(`/menus?q=${encodeURIComponent(trimmed)}`);
                    }
                  }}
                  className="mx-auto flex max-w-2xl items-center gap-3 rounded-full border border-border/80 bg-bg px-4 py-2 shadow-inner dark:border-white/10 dark:bg-[#121614]"
                >
                  <Search className="h-4 w-4 shrink-0 text-ink-muted" />
                  <input
                    type="search"
                    autoFocus
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search categories, platters, lunch, desserts..."
                    className="w-full bg-transparent text-sm text-ink placeholder:text-ink-muted focus:outline-none"
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={() => setQuery("")}
                      aria-label="Clear search"
                      className="text-ink-muted transition hover:text-ink"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  )}
                  <button
                    type="submit"
                    className="rounded-full bg-[#243d32] px-4 py-1.5 text-xs font-medium text-white transition hover:bg-[#1a2e25] dark:bg-[#315946]"
                  >
                    Search
                  </button>
                </form>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}