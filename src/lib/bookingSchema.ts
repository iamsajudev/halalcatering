import { z } from "zod";

export const bookingProposalSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name"),
  email: z.string().trim().email("Please enter a valid email address"),
  eventDate: z.string().min(1, "Please choose an event date"),
  venue: z.string().trim().min(2, "Please enter a home, villa or venue"),
  occasion: z.string().min(1, "Please choose an occasion"),
  guestCount: z.coerce
    .number()
    .int()
    .min(1, "At least 1 guest")
    .max(500, "Please contact us directly for 500+ guests"),
  budgetRange: z.string().min(1, "Please select an approximate budget"),
  experience: z.string().min(1, "Please choose a dining experience"),
  dietaryNotes: z.string().max(1200).optional().default(""),
});

export type BookingProposalInput = z.infer<typeof bookingProposalSchema>;