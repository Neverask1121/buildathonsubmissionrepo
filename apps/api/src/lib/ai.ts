import Groq from "groq-sdk";
import type { Salon } from "@hgm/shared";

const groq = process.env.GROQ_API_KEY ? new Groq({ apiKey: process.env.GROQ_API_KEY }) : null;
const model = process.env.GROQ_MODEL || "llama-3.1-70b-versatile";

export async function parseSearch(query: string) {
  if (!groq) return fallbackParse(query);
  const prompt = `
Extract search preferences from the query and return strict JSON with:
area, category, maxPrice, serviceKeywords, intent, sortBy.
Query: ${query}
`;
  const res = await (groq.chat.completions.create as any)({
    model,
    messages: [{ role: "user", content: prompt }],
    temperature: 0.2,
    response_format: { type: "json_object" }
  });
  return JSON.parse(res.choices[0]?.message?.content || "{}");
}

function fallbackParse(query: string) {
  const lower = query.toLowerCase();
  const area = ["gachibowli", "hitech city", "banjara hills", "jubilee hills"].find((candidate) =>
    lower.includes(candidate)
  );
  const maxPriceMatch = lower.match(/under\s*(?:\u20B9)?\s*(\d+)/);

  return {
    area: area ? area.replace(/\b\w/g, (c) => c.toUpperCase()) : undefined,
    maxPrice: maxPriceMatch ? Number(maxPriceMatch[1]) : undefined,
    category: lower.includes("men") ? "Men's Grooming" : undefined,
    serviceKeywords: ["haircut", "beard", "facial"].filter((keyword) => lower.includes(keyword)),
    intent: "salon_search",
    sortBy: lower.includes("best") ? "rating" : "relevance"
  };
}

export function rankSalons(salons: Salon[], filters: any, query: string) {
  const q = query.toLowerCase();

  return [...salons]
    .map((salon) => {
      let score = salon.rating * 20;
      if (filters.area && salon.area.toLowerCase().includes(String(filters.area).toLowerCase())) score += 25;
      if (filters.category && salon.category.toLowerCase().includes(String(filters.category).toLowerCase())) score += 18;
      if (filters.maxPrice) {
        const cheapest = Math.min(...salon.services.map((service) => service.price));
        if (cheapest <= filters.maxPrice) score += 22;
        else score -= 10;
      }
      for (const keyword of filters.serviceKeywords || []) {
        if (salon.services.some((service) => service.name.toLowerCase().includes(keyword))) score += 10;
      }
      if (salon.description.toLowerCase().includes(q.split(" ")[0])) score += 5;
      if (salon.featured) score += 5;
      return { salon, score };
    })
    .sort((a, b) => b.score - a.score)
    .map((entry) => entry.salon);
}

export async function recommendSalons(salons: Salon[], preferences: Record<string, any>) {
  const prompt = `
Recommend the best salons from this list using the preferences. Return JSON with rankedSalonIds and reasoning.
Preferences: ${JSON.stringify(preferences)}
Salons: ${JSON.stringify(
    salons.map((salon) => ({
      id: salon.id,
      name: salon.name,
      area: salon.area,
      category: salon.category,
      rating: salon.rating,
      services: salon.services
    }))
  )}
`;
  if (!groq) {
    return {
      rankedSalonIds: salons.slice(0, 3).map((salon) => salon.id),
      reasoning: "Recommendations based on rating, service match, and area preference."
    };
  }
  const res = await (groq.chat.completions.create as any)({
    model,
    messages: [{ role: "user", content: prompt }],
    temperature: 0.2,
    response_format: { type: "json_object" }
  });
  return JSON.parse(res.choices[0]?.message?.content || "{}");
}

export async function chatResponse(message: string, salons: Salon[]) {
  if (!groq) {
    return `I can help you find salons in Hyderabad near ${salons[0]?.area ?? "your area"}, compare pricing, and book appointments. Try asking for a budget or area.`;
  }
  const res = await (groq.chat.completions.create as any)({
    model,
    messages: [
      {
        role: "system",
        content:
          "You are a helpful salon discovery assistant for Hyderabad. Guide users to salons, services, booking slots, and recommendations."
      },
      {
        role: "user",
        content: `${message}\n\nAvailable salons: ${JSON.stringify(
          salons.map((salon) => ({
            name: salon.name,
            area: salon.area,
            category: salon.category,
            rating: salon.rating,
            services: salon.services
          }))
        )}`
      }
    ],
    temperature: 0.4
  });
  return res.choices[0]?.message?.content ?? "";
}
