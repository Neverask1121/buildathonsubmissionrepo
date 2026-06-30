import type { Booking, Review, Salon } from "@hgm/shared";

export const salons: Salon[] = [
  {
    id: "salon-gachibowli-01",
    name: "The Gentlemen's Studio",
    area: "Gachibowli",
    category: "Men's Grooming",
    rating: 4.8,
    priceLevel: 2,
    description: "Premium haircuts, beard styling, and express grooming with appointment precision.",
    images: ["/demo/salon-1.jpg"],
    services: [
      { id: "svc-1", name: "Men's Haircut", durationMins: 30, price: 399, category: "Hair" },
      { id: "svc-2", name: "Beard Trim", durationMins: 20, price: 249, category: "Beard" }
    ],
    amenities: ["Parking", "AC", "Wi-Fi", "Digital Payments"],
    timings: "9:00 AM - 9:00 PM",
    lat: 17.4401,
    lng: 78.3489,
    reviewCount: 182,
    featured: true
  },
  {
    id: "salon-hitech-02",
    name: "Glow & Grace",
    area: "HITEC City",
    category: "Unisex Salon",
    rating: 4.6,
    priceLevel: 3,
    description: "Hair spa, coloring, bridal, and skin services for everyday confidence.",
    images: ["/demo/salon-2.jpg"],
    services: [
      { id: "svc-3", name: "Hair Spa", durationMins: 45, price: 799, category: "Hair" },
      { id: "svc-4", name: "Facial Cleanup", durationMins: 35, price: 599, category: "Skin" }
    ],
    amenities: ["Valet", "AC", "Family Friendly", "Loyalty Points"],
    timings: "10:00 AM - 8:30 PM",
    lat: 17.4435,
    lng: 78.3772,
    reviewCount: 144,
    featured: true
  },
  {
    id: "salon-banjara-03",
    name: "Royal Cuts Banjara",
    area: "Banjara Hills",
    category: "Luxury",
    rating: 4.9,
    priceLevel: 4,
    description: "Luxury grooming, premium products, and personal stylist consultations.",
    images: ["/demo/salon-3.jpg"],
    services: [
      { id: "svc-5", name: "Signature Haircut", durationMins: 40, price: 999, category: "Hair" },
      { id: "svc-6", name: "Scalp Therapy", durationMins: 30, price: 899, category: "Wellness" }
    ],
    amenities: ["VIP Lounge", "Parking", "Refreshments", "Membership Plans"],
    timings: "11:00 AM - 9:30 PM",
    lat: 17.4126,
    lng: 78.4488,
    reviewCount: 98,
    featured: true
  }
];

export const bookings: Booking[] = [
  {
    id: "book-1",
    userId: "user-1",
    salonId: "salon-gachibowli-01",
    serviceId: "svc-1",
    date: "2026-07-02",
    timeSlot: "5:30 PM",
    status: "confirmed",
    customerName: "Arjun",
    customerPhone: "+91 90000 00001",
    amount: 399
  }
];

export const reviews: Review[] = [
  {
    id: "rev-1",
    bookingId: "book-1",
    userId: "user-1",
    salonId: "salon-gachibowli-01",
    rating: 5,
    comment: "Fast, clean, and exactly what I wanted.",
    createdAt: "2026-06-20T10:00:00.000Z"
  }
];
