"use client";

import Link from "next/link";
import { ArrowUpRight, X } from "lucide-react";
import { NAV_ITEMS, SITE_META } from "@/data/navigation";
import { useUiStore } from "@/store/useUiStore";
import { useSiteData } from "@/components/layout/SiteDataProvider";
import { mapApiNavItems } from "@/lib/api";

export function MobileNav() {
  const open = useUiStore((s) => s.mobileNavOpen);
  const setOpen = useUiStore((s) => s.setMobileNavOpen);
  const setBookingDrawerOpen = useUiStore((s) => s.setBookingDrawerOpen);
  const siteData = useSiteData();

  const brand = siteData?.site.brand || SITE_META.brand;
  const navItems = siteData?.navigation.header?.length
    ? mapApiNavItems(siteData.navigation.header)
    : NAV_ITEMS;

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-xs"
        onClick={() => setOpen(false)}
      />
      <aside className="relative ml-auto flex h-full w-80 max-w-[85vw] flex-col justify-between border-l border-border bg-bg p-6">
        <div>
          <div className="flex items-center justify-between border-b border-border pb-4">
            <span className="font-serif text-3xl text-ink">
              {brand}
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close mobile menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-ink"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <ul className="mt-6 space-y-4">
            {navItems.map((item) => (
              <li key={item.label} className="space-y-1.5">
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block text-base font-medium text-ink"
                >
                  {item.label}
                </Link>
                {item.items && (
                  <div className="space-y-1 pl-3">
                    {item.items.map((sub) => (
                      <Link
                        key={sub.label}
                        href={sub.href}
                        onClick={() => setOpen(false)}
                        className="block text-sm text-ink-muted hover:text-ink"
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>

        <button
          type="button"
          onClick={() => {
            setOpen(false);
            setBookingDrawerOpen(true);
          }}
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#243d32] px-5 py-3 text-sm font-medium text-white"
        >
          <span>Plan Your Dinner</span>
          <ArrowUpRight className="h-4 w-4" />
        </button>
      </aside>
    </div>
  );
}