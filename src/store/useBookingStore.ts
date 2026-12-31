"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { InquiryDraft } from "@/types/hospitality";

interface BookingState {
  draft: InquiryDraft;
  setPackage: (packageId: string | null) => void;
  toggleMenuItem: (menuId: string) => void;
  updateDraft: (patch: Partial<InquiryDraft>) => void;
  resetDraft: () => void;
}

const VALID_GUEST_COUNTS = [4, 10, 20, 40, 80] as const;

const initialDraft: InquiryDraft = {
  packageId: null,
  selectedMenuIds: [],
  eventDate: "",
  guestCount: 40,
  venue: "",
  occasion: "",
  budgetRange: "",
  experience: "",
  dietaryNotes: "",
  customerName: "",
  email: "",
  phone: "",
  notes: "",
};

export const useBookingStore = create<BookingState>()(
  persist(
    (set) => ({
      draft: initialDraft,
      setPackage: (packageId) =>
        set((state) => ({ draft: { ...state.draft, packageId } })),
      toggleMenuItem: (menuId) =>
        set((state) => {
          const exists = state.draft.selectedMenuIds.includes(menuId);
          const selectedMenuIds = exists
            ? state.draft.selectedMenuIds.filter((id) => id !== menuId)
            : [...state.draft.selectedMenuIds, menuId];
          return { draft: { ...state.draft, selectedMenuIds } };
        }),
      updateDraft: (patch) =>
        set((state) => ({ draft: { ...state.draft, ...patch } })),
      resetDraft: () => set({ draft: initialDraft }),
    }),
    {
      name: "Halal-booking-draft",
      merge: (persistedState, currentState) => {
        const persisted = persistedState as Partial<BookingState> | undefined;
        const mergedDraft: InquiryDraft = {
          ...initialDraft,
          ...(persisted?.draft ?? {}),
        };
        if (
          typeof mergedDraft.guestCount !== "number" ||
          !(VALID_GUEST_COUNTS as readonly number[]).includes(
            mergedDraft.guestCount
          )
        ) {
          mergedDraft.guestCount = 40;
        }
        return {
          ...currentState,
          ...persisted,
          draft: mergedDraft,
        };
      },
    }
  )
);