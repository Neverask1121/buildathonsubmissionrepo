const API_BASE = import.meta.env.VITE_API_BASE_URL || "";

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers || {})
    },
    ...init
  });
  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.message || "Request failed");
  }
  return response.json() as Promise<T>;
}

export const api = {
  salons: () => request<{ salons: any[] }>("/api/salons"),
  search: (query: string) => request<{ results: any[]; filters: any }>("/api/ai/search", { method: "POST", body: JSON.stringify({ query }) }),
  recommendations: (preferences: Record<string, any>) => request("/api/ai/recommendations", { method: "POST", body: JSON.stringify({ preferences }) }),
  chat: (message: string) => request<{ response: string }>("/api/ai/chat", { method: "POST", body: JSON.stringify({ message }) }),
  createBooking: (payload: Record<string, any>, token?: string) =>
    request("/api/bookings", {
      method: "POST",
      headers: token ? { Authorization: `Bearer ${token}` } : undefined,
      body: JSON.stringify(payload)
    })
};
