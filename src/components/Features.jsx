const features = [
  {
    title: "Distributed tracing",
    desc: "Follow a single request across every service it touches, with every hop timed and labeled.",
    icon: (
      <path d="M4 6H10V12H4V6Z M14 6H20V12H14V6Z M9 9H14 M17 12V16H9V12" />
    ),
  },
  {
    title: "Real-time alerting",
    desc: "Route anomalies to the right channel — Slack, PagerDuty, or a webhook — the moment they cross threshold.",
    icon: <path d="M12 4V13 M12 17H12.01 M4 20L20 20 M6.5 20C6.5 12 8 6 12 4C16 6 17.5 12 17.5 20" />,
  },
  {
    title: "Latency heatmaps",
    desc: "Spot the slow 1% of requests visually, grouped by endpoint, region, and time of day.",
    icon: <path d="M4 4H20V20H4V4Z M4 10H20 M4 16H20 M10 4V20 M16 4V20" />,
  },
  {
    title: "Anomaly detection",
    desc: "Baselines learn your system's normal, so a real incident never gets lost in noisy thresholds.",
    icon: <path d="M4 15L9 9L13 13L20 5 M20 5H14 M20 5V11" />,
  },
];

function Icon({ children }) {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="var(--color-signal)"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export default function Features() {
  return (
    <section id="features" className="border-b border-line">
      <div className="container-page py-16 sm:py-20 lg:py-24">
        <div className="max-w-xl mb-12 lg:mb-16">
          <p className="font-mono text-xs tracking-widest text-signal uppercase mb-3">
            Product
          </p>
          <h2 className="text-3xl sm:text-4xl font-semibold text-paper text-balance">
            Everything you need to know what broke, and why.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((f) => (
            <div
              key={f.title}
              className="rounded-xl border border-line bg-panel p-6 hover:bg-panel-2 transition-colors"
            >
              <div className="w-10 h-10 rounded-lg bg-panel-2 flex items-center justify-center mb-5">
                <Icon>{f.icon}</Icon>
              </div>
              <h3 className="text-base font-semibold text-paper mb-2">{f.title}</h3>
              <p className="text-sm text-mist leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
