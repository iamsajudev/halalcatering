export type DietaryTag =
  | "halal"
  | "vegetarian"
  | "vegan"
  | "gluten-free"
  | "spicy";

export interface NavSubItem {
  label: string;
  href: string;
}

export interface NavItem {
  label: string;
  href: string;
  items?: NavSubItem[];
}

export interface FooterLinkItem {
  label: string;
  href: string;
}

export interface ServicePackage {
  id: string;
  title: string;
  subtitle: string;
  pricePerGuest: number;
  minGuests: number;
  description: string;
  highlights: string[];
  image: string;
}

export interface MenuCourse {
  id: string;
  name: string;
  category: "starters" | "mains" | "desserts" | "beverages";
  description: string;
  dietary: DietaryTag[];
  image?: string;
}

export interface TestimonialItem {
  id: string;
  author: string;
  role: string;
  eventType: string;
  quote: string;
  rating: number;
}

export interface InquiryDraft {
  packageId: string | null;
  selectedMenuIds: string[];
  eventDate: string;
  guestCount: number;
  venue: string;
  occasion: string;
  budgetRange: string;
  experience: string;
  dietaryNotes: string;
  customerName: string;
  email: string;
  phone: string;
  notes: string;
}