"use client";

import { create } from "zustand";

export type ThemeMode = "light" | "dark" | "system";

interface UiState {
  theme: ThemeMode;
  mobileNavOpen: boolean;
  bookingDrawerOpen: boolean;
  searchOpen: boolean;
  activeMenuCategory: "all" | "starters" | "mains" | "desserts" | "beverages";
  setTheme: (theme: ThemeMode) => void;
  setMobileNavOpen: (open: boolean) => void;
  setBookingDrawerOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  setActiveMenuCategory: (
    category: "all" | "starters" | "mains" | "desserts" | "beverages"
  ) => void;
}

export const useUiStore = create<UiState>((set) => ({
  theme: "system",
  mobileNavOpen: false,
  bookingDrawerOpen: false,
  searchOpen: false,
  activeMenuCategory: "all",
  setTheme: (theme) => set({ theme }),
  setMobileNavOpen: (mobileNavOpen) => set({ mobileNavOpen }),
  setBookingDrawerOpen: (bookingDrawerOpen) => set({ bookingDrawerOpen }),
  setSearchOpen: (searchOpen) => set({ searchOpen }),
  setActiveMenuCategory: (activeMenuCategory) => set({ activeMenuCategory }),
}));