import { z } from "zod";

export const UserRoleSchema = z.enum(["customer", "owner", "admin"]);
export type UserRole = z.infer<typeof UserRoleSchema>;

export const ServiceSchema = z.object({
  id: z.string(),
  name: z.string(),
  durationMins: z.number().int().positive(),
  price: z.number().nonnegative(),
  category: z.string()
});
export type Service = z.infer<typeof ServiceSchema>;

export const SalonSchema = z.object({
  id: z.string(),
  name: z.string(),
  area: z.string(),
  category: z.string(),
  rating: z.number().min(0).max(5),
  priceLevel: z.number().int().min(1).max(4),
  description: z.string(),
  images: z.array(z.string()),
  services: z.array(ServiceSchema),
  amenities: z.array(z.string()),
  timings: z.string(),
  lat: z.number(),
  lng: z.number(),
  reviewCount: z.number().int().nonnegative(),
  featured: z.boolean().default(false)
});
export type Salon = z.infer<typeof SalonSchema>;

export const BookingStatusSchema = z.enum(["pending", "confirmed", "completed", "cancelled"]);
export type BookingStatus = z.infer<typeof BookingStatusSchema>;

export const BookingSchema = z.object({
  id: z.string(),
  userId: z.string(),
  salonId: z.string(),
  serviceId: z.string(),
  date: z.string(),
  timeSlot: z.string(),
  status: BookingStatusSchema,
  customerName: z.string(),
  customerPhone: z.string(),
  amount: z.number().nonnegative(),
  notes: z.string().optional()
});
export type Booking = z.infer<typeof BookingSchema>;

export const ReviewSchema = z.object({
  id: z.string(),
  bookingId: z.string(),
  userId: z.string(),
  salonId: z.string(),
  rating: z.number().min(1).max(5),
  comment: z.string(),
  createdAt: z.string()
});
export type Review = z.infer<typeof ReviewSchema>;

export const AiSearchInputSchema = z.object({
  query: z.string().min(1),
  userArea: z.string().optional()
});
export type AiSearchInput = z.infer<typeof AiSearchInputSchema>;

export const AiRecommendationRequestSchema = z.object({
  userId: z.string().min(1).optional(),
  preferences: z
    .object({
      area: z.string().optional(),
      budget: z.number().optional(),
      category: z.string().optional(),
      services: z.array(z.string()).optional()
    })
    .optional()
});
export type AiRecommendationRequest = z.infer<typeof AiRecommendationRequestSchema>;
