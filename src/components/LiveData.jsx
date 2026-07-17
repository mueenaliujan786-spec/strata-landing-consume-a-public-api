import { useEffect, useMemo, useRef, useState } from "react";

// Simulated telemetry — no backend in this demo, but the shape and
// update cadence mirror what Strata's real trace ingest looks like.
const SERVICES = [
  "auth-service",
  "payments-api",
  "checkout-worker",
  "inventory-svc",
  "cart-service",
  "notification-worker",
  "search-index",
  "user-profile",
  "session-cache",
  "billing-svc",
  "image-cdn",
  "recommendation-engine",
  "geo-router",
  "order-fulfillment",
  "shipping-rates",
  "webhook-dispatcher",
];

function seedLatency() {
  // Most services sit comfortably low; a couple run hotter by design,
  // same way a real fleet has a long tail.
  return Math.round(18 + Math.random() * 60);
}

function statusFor(latency) {
  if (latency > 220) return "down";
  if (latency > 110) return "elevated";
  return "healthy";
}

function seedServices() {
  return SERVICES.map((name) => {
    const p95 = seedLatency();
    return {
      name,
      p95,
      rps: Math.round(40 + Math.random() * 900),
      status: statusFor(p95),
    };
  });
}

// Jitter a handful of services each tick so the grid visibly breathes
// without redrawing everything at once.
function jitter(services) {
  return services.map((s) => {
    if (Math.random() > 0.35) return s;
    const drift = (Math.random() - 0.45) * 40;
    const p95 = Math.max(12, Math.round(s.p95 + drift));
    return {
      ...s,
      p95,
      rps: Math.max(5, Math.round(s.rps + (Math.random() - 0.5) * 120)),
      status: statusFor(p95),
    };
  });
}

const STATUS_STYLE = {
  healthy: { dot: "bg-mint", text: "text-mint", label: "Healthy" },
  elevated: { dot: "bg-pulse", text: "text-pulse", label: "Elevated" },
  down: { dot: "bg-rose-400", text: "text-rose-400", label: "Degraded" },
};

export default function LiveData() {
  const [services, setServices] = useState([]);
  const [status, setStatus] = useState("loading"); // "loading" | "success" | "error"
  const [query, setQuery] = useState("");
  const intervalRef = useRef(null);

  function load() {
    setStatus("loading");
    clearInterval(intervalRef.current);

    // Simulate an ingest round-trip.
    setTimeout(() => {
      // Small, occasional simulated failure so the error/retry path
      // is real and not just decorative.
      if (Math.random() < 0.06) {
        setStatus("error");
        return;
      }
      setServices(seedServices());
      setStatus("success");
    }, 650);
  }

  useEffect(() => {
    load();
    return () => clearInterval(intervalRef.current);
  }, []);

  useEffect(() => {
    if (status !== "success") return;
    intervalRef.current = setInterval(() => {
      setServices((prev) => jitter(prev));
    }, 2500);
    return () => clearInterval(intervalRef.current);
  }, [status]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return services;
    return services.filter((s) => s.name.toLowerCase().includes(q));
  }, [services, query]);

  const summary = useMemo(() => {
    const down = services.filter((s) => s.status === "down").length;
    const elevated = services.filter((s) => s.status === "elevated").length;
    return { down, elevated, total: services.length };
  }, [services]);

  function retry() {
    setQuery("");
    load();
  }

  return (
    <section id="live-data" className="border-b border-line">
      <div className="container-page py-16 sm:py-20 lg:py-24">
        <div className="max-w-xl mb-10">
          <p className="font-mono text-xs tracking-widest text-signal uppercase mb-3">
            Live data
          </p>
          <h2 className="text-3xl sm:text-4xl font-semibold text-paper text-balance">
            Your fleet, watched in real time.
          </h2>
          <p className="text-sm text-mist leading-relaxed mt-3">
            A live sample of the trace ingest — p95 latency and request rate
            per service, refreshed every couple seconds. Search to isolate
            one service.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 mb-8">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search services, e.g. payments, cache..."
            disabled={status !== "success"}
            className="w-full max-w-md rounded-lg border border-line bg-panel px-4 py-2.5 text-sm text-paper placeholder:text-mist focus:outline-none focus:ring-2 focus:ring-signal disabled:opacity-50"
          />
          {status === "success" && (
            <span className="font-mono text-xs text-mist">
              {summary.down > 0 && (
                <span className="text-rose-400">{summary.down} degraded</span>
              )}
              {summary.down > 0 && summary.elevated > 0 && " · "}
              {summary.elevated > 0 && (
                <span className="text-pulse">{summary.elevated} elevated</span>
              )}
              {summary.down === 0 && summary.elevated === 0 && (
                <span className="text-mint">all {summary.total} services healthy</span>
              )}
            </span>
          )}
        </div>

        {status === "loading" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="rounded-xl border border-line bg-panel p-5 animate-pulse"
              >
                <div className="h-4 w-3/4 rounded bg-panel-2 mb-4" />
                <div className="h-3 w-1/2 rounded bg-panel-2 mb-2" />
                <div className="h-3 w-1/3 rounded bg-panel-2" />
              </div>
            ))}
          </div>
        )}

        {status === "error" && (
          <div className="rounded-xl border border-line bg-panel p-8 text-center max-w-md">
            <p className="text-sm text-paper font-semibold mb-1">
              Couldn't reach the ingest.
            </p>
            <p className="text-sm text-mist mb-5">
              Something went wrong pulling live telemetry. Check your
              connection and try again.
            </p>
            <button
              onClick={retry}
              className="rounded-lg bg-signal hover:bg-signal-dim transition-colors text-ink font-medium text-sm px-5 py-2.5"
            >
              Retry
            </button>
          </div>
        )}

        {status === "success" && filtered.length === 0 && (
          <p className="text-sm text-mist">
            No services match "{query}". Try a different search.
          </p>
        )}

        {status === "success" && filtered.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filtered.map((s) => {
              const style = STATUS_STYLE[s.status];
              return (
                <div
                  key={s.name}
                  className="rounded-xl border border-line bg-panel p-5 hover:bg-panel-2 transition-colors"
                >
                  <div className="flex items-center gap-2 mb-4">
                    <span className={`w-2 h-2 rounded-full ${style.dot}`} />
                    <span className={`font-mono text-[11px] uppercase tracking-wide ${style.text}`}>
                      {style.label}
                    </span>
                  </div>
                  <h3 className="text-sm font-semibold text-paper font-mono">
                    {s.name}
                  </h3>
                  <div className="flex items-baseline gap-1 mt-3">
                    <span className="text-lg font-semibold text-paper">
                      {s.p95}
                    </span>
                    <span className="text-xs text-mist">ms p95</span>
                  </div>
                  <p className="text-xs text-mist mt-1">
                    {s.rps.toLocaleString()} req/min
                  </p>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}