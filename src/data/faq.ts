export type FaqCategory =
  | "Halal & Dietary"
  | "Booking & Deposits"
  | "Service Formats"
  | "Menus & Tasting";

export interface FaqItem {
  id: string;
  category: FaqCategory;
  question: string;
  answer: string;
}

export const FAQ_CATEGORIES: readonly FaqCategory[] = [
  "Halal & Dietary",
  "Booking & Deposits",
  "Service Formats",
  "Menus & Tasting",
] as const;

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: "halal-certification",
    category: "Halal & Dietary",
    question: "Is all meat and preparation 100% Halal certified?",
    answer:
      "Yes. Every protein is sourced from verified Halal suppliers, and our prep, storage, and cooking workflows follow strict Halal standards with zero pork or alcohol in kitchens or sauces.",
  },
  {
    id: "allergies-accommodations",
    category: "Halal & Dietary",
    question: "Can you accommodate allergies, nut-free tables, or vegetarian guests?",
    answer:
      "Yes. Share dietary notes during your inquiry and we label stations or prepare dedicated plated alternatives without compromising the menu arc.",
  },
  {
    id: "booking-lead-time",
    category: "Booking & Deposits",
    question: "How far in advance should we book an event?",
    answer:
      "Drop-off orders can often be arranged with a few days' notice, while full-service receptions, weddings, and private chef dates are best reserved 4 to 8 weeks ahead.",
  },
  {
    id: "proposal-deposit",
    category: "Booking & Deposits",
    question: "How do proposals, headcount locks, and deposits work?",
    answer:
      "Submit your date, guest range, and format on the Contact page for a tailored proposal. Dates lock upon deposit, with final headcount and balance timelines stated on your agreement.",
  },
  {
    id: "service-formats",
    category: "Service Formats",
    question: "What is the difference between drop-off, full-service, and private chef?",
    answer:
      "Drop-off focuses on insulated presentation-ready delivery; full-service adds staffing, chafers, and breakdown; private chef brings course-by-course on-site execution.",
  },
  {
    id: "custom-menus",
    category: "Menus & Tasting",
    question: "Can we mix items across menu categories or request a tasting?",
    answer:
      "Yes. You can browse categories under Menus and use them as a starting point—custom pairings and tasting options are scoped during proposal review.",
  },
];