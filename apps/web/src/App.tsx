import { useEffect, useState } from "react";
import { Link, Route, Routes } from "react-router-dom";
import { api } from "./api";

function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-mesh text-white">
      <header className="sticky top-0 z-20 border-b border-white/10 bg-slate-950/60 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
          <Link to="/" className="text-lg font-semibold tracking-tight">
            Hyderabad Grooming Marketplace
          </Link>
          <nav className="flex gap-4 text-sm text-white/70">
            <Link to="/search">Discover</Link>
            <Link to="/chat">AI Concierge</Link>
            <Link to="/dashboard">Dashboard</Link>
          </nav>
        </div>
      </header>
      {children}
    </div>
  );
}

function Home() {
  const [salons, setSalons] = useState<any[]>([]);

  useEffect(() => {
    api.salons().then((r) => setSalons(r.salons));
  }, []);

  return (
    <main className="mx-auto max-w-7xl px-4 py-16">
      <section className="grid gap-10 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="mb-4 inline-flex rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs uppercase tracking-[0.3em] text-cyan-200">
            AI-powered salon discovery
          </p>
          <h1 className="text-5xl font-semibold leading-tight">Find the best salons in Hyderabad, instantly.</h1>
          <p className="mt-5 max-w-xl text-lg text-white/70">
            Search naturally, compare prices, book slots, track appointments, and get personalized grooming recommendations.
          </p>
          <div className="mt-8 flex gap-3">
            <Link to="/search" className="rounded-full bg-cyan-400 px-5 py-3 font-medium text-slate-950">
              Start exploring
            </Link>
            <Link to="/chat" className="rounded-full border border-white/15 px-5 py-3 font-medium">
              Ask AI concierge
            </Link>
          </div>
        </div>
        <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-glow">
          <p className="text-sm text-white/60">Featured salons</p>
          <div className="mt-4 space-y-4">
            {salons.slice(0, 3).map((s) => (
              <div key={s.id} className="rounded-2xl border border-white/10 bg-slate-950/50 p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold">{s.name}</h3>
                    <p className="text-sm text-white/60">
                      {s.area} - {s.category}
                    </p>
                  </div>
                  <span className="rounded-full bg-amber-400/15 px-3 py-1 text-sm text-amber-200">{s.rating}</span>
                </div>
                <p className="mt-2 text-sm text-white/70">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

function SearchPage() {
  const [query, setQuery] = useState("best men's haircut under INR 500 near Gachibowli");
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const runSearch = async () => {
    setLoading(true);
    try {
      const data = await api.search(query);
      setResults(data.results);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    runSearch();
  }, []);

  return (
    <main className="mx-auto max-w-7xl px-4 py-12">
      <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
        <div className="flex flex-col gap-3 md:flex-row">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 outline-none"
          />
          <button onClick={runSearch} className="rounded-2xl bg-cyan-400 px-5 py-3 font-medium text-slate-950">
            {loading ? "Searching..." : "Search"}
          </button>
        </div>
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {results.map((s) => (
          <article key={s.id} className="rounded-3xl border border-white/10 bg-slate-950/50 p-5">
            <h3 className="text-xl font-semibold">{s.name}</h3>
            <p className="text-sm text-white/60">
              {s.area} - {s.category}
            </p>
            <p className="mt-3 text-sm text-white/70">{s.description}</p>
          </article>
        ))}
      </div>
    </main>
  );
}

function ChatPage() {
  const [message, setMessage] = useState("");
  const [response, setResponse] = useState("");

  return (
    <main className="mx-auto max-w-4xl px-4 py-12">
      <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Ask for recommendations, nearby salons, or booking help..."
          className="h-40 w-full rounded-2xl border border-white/10 bg-slate-950/70 p-4 outline-none"
        />
        <button
          onClick={async () => setResponse((await api.chat(message)).response)}
          className="mt-4 rounded-2xl bg-cyan-400 px-5 py-3 font-medium text-slate-950"
        >
          Ask AI
        </button>
        {response && <p className="mt-4 rounded-2xl border border-white/10 bg-slate-950/50 p-4 text-white/80">{response}</p>}
      </div>
    </main>
  );
}

function Dashboard() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-12">
      <div className="grid gap-4 md:grid-cols-3">
        {["Bookings", "Services", "Availability"].map((label) => (
          <div key={label} className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <p className="text-sm text-white/60">{label}</p>
            <p className="mt-2 text-3xl font-semibold">Live</p>
          </div>
        ))}
      </div>
    </main>
  );
}

export default function App() {
  return (
    <AppShell>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/chat" element={<ChatPage />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </AppShell>
  );
}
