import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import { AiRecommendationRequestSchema, AiSearchInputSchema } from "@hgm/shared";
import { bookings, reviews, salons } from "./data/sampleData.js";
import { verifyAuthHeader } from "./lib/auth.js";
import { chatResponse, parseSearch, rankSalons, recommendSalons } from "./lib/ai.js";

const app = express();
const port = Number(process.env.PORT || 8080);
const clientOrigin = process.env.CLIENT_ORIGIN || "http://localhost:5173";

app.use(helmet());
app.use(cors({ origin: clientOrigin, credentials: true }));
app.use(express.json({ limit: "1mb" }));

app.get("/health", (_req, res) => res.json({ ok: true, service: "hgm-api" }));

app.get("/api/salons", (_req, res) => res.json({ salons }));

app.get("/api/salons/:id", (req, res) => {
  const salon = salons.find((s) => s.id === req.params.id);
  if (!salon) return res.status(404).json({ message: "Salon not found" });
  res.json({ salon, reviews: reviews.filter((r) => r.salonId === salon.id) });
});

app.get("/api/bookings", async (req, res) => {
  const user = await verifyAuthHeader(req.headers.authorization);
  const userBookings = user ? bookings.filter((b) => b.userId === user.uid || user.role === "admin") : [];
  res.json({ bookings: userBookings });
});

app.post("/api/bookings", async (req, res) => {
  const user = await verifyAuthHeader(req.headers.authorization);
  if (!user) return res.status(401).json({ message: "Unauthorized" });
  const payload = req.body as Partial<typeof bookings[number]>;
  if (!payload.salonId || !payload.serviceId || !payload.date || !payload.timeSlot) {
    return res.status(400).json({ message: "Missing required booking fields" });
  }
  const booking = {
    id: `book-${Date.now()}`,
    userId: user.uid,
    salonId: payload.salonId,
    serviceId: payload.serviceId,
    date: payload.date,
    timeSlot: payload.timeSlot,
    status: "pending" as const,
    customerName: payload.customerName || user.name || "Customer",
    customerPhone: payload.customerPhone || "",
    amount: payload.amount || 0,
    notes: payload.notes
  };
  bookings.unshift(booking);
  res.status(201).json({ booking });
});

app.post("/api/ai/search", async (req, res) => {
  const parsed = AiSearchInputSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ message: "Invalid search input" });
  const filters = await parseSearch(parsed.data.query);
  const ranked = rankSalons(salons, filters, parsed.data.query);
  res.json({ filters, results: ranked });
});

app.post("/api/ai/recommendations", async (req, res) => {
  const parsed = AiRecommendationRequestSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ message: "Invalid request" });
  const result = await recommendSalons(salons, parsed.data.preferences ?? {});
  res.json({ recommendations: result, salons });
});

app.post("/api/ai/chat", async (req, res) => {
  const message = String(req.body?.message || "");
  if (!message.trim()) return res.status(400).json({ message: "Message is required" });
  const response = await chatResponse(message, salons);
  res.json({ response });
});

app.listen(port, () => {
  console.log(`API listening on http://localhost:${port}`);
});
