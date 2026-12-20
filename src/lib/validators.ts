import { z } from "zod";

export const inquirySchema = z.object({
  packageId: z.string().nullable().optional(),
  selectedMenuIds: z.array(z.string()).default([]),
  eventDate: z.string().min(1, "Event date is required"),
  guestCount: z.coerce.number().int().min(10, "Minimum 10 guests").max(2000),
  venue: z.string().trim().min(2, "Venue or area is required"),
  customerName: z.string().trim().min(2, "Your name is required"),
  email: z.string().trim().email("Valid email is required"),
  phone: z.string().trim().min(7, "Phone number is required"),
  notes: z.string().max(1000).optional().default(""),
});

export const newsletterSchema = z.object({
  email: z.string().trim().email("Please enter a valid email"),
});

export type InquiryInput = z.infer<typeof inquirySchema>;