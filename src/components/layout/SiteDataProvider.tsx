"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { ApiBootstrapData } from "@/lib/api";

const SiteDataContext = createContext<ApiBootstrapData | null>(null);

export function SiteDataProvider({
  data,
  children,
}: {
  data: ApiBootstrapData | null;
  children: ReactNode;
}) {
  return (
    <SiteDataContext.Provider value={data}>{children}</SiteDataContext.Provider>
  );
}

export function useSiteData(): ApiBootstrapData | null {
  return useContext(SiteDataContext);
}
