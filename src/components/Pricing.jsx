const tiers = [
  {
    name: "Starter",
    price: "$0",
    period: "/mo",
    desc: "For side projects and small services finding their feet.",
    features: ["Up to 3 services", "24-hour trace retention", "Community support"],
    cta: "Start free",
    highlighted: false,
  },
  {
    name: "Team",
    price: "$79",
    period: "/mo",
    desc: "For teams running production traffic that can't go dark.",
    features: [
      "Unlimited services",
      "30-day trace retention",
      "Real-time alert routing",
      "Priority support",
    ],
    cta: "Start 14-day trial",
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    desc: "For platforms with compliance, scale, or on-prem needs.",
    features: [
      "Unlimited everything",
      "1-year trace retention",
      "SSO & audit logs",
      "Dedicated support engineer",
    ],
    cta: "Talk to sales",
    highlighted: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="border-b border-line">
      <div className="container-page py-16 sm:py-20 lg:py-24">
        <div className="max-w-xl mb-12 lg:mb-16">
          <p className="font-mono text-xs tracking-widest text-signal uppercase mb-3">
            Pricing
          </p>
          <h2 className="text-3xl sm:text-4xl font-semibold text-paper text-balance">
            Pricing that scales with your traffic, not your headcount.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {tiers.map((t) => (
            <div
              key={t.name}
              className={`relative rounded-2xl p-7 flex flex-col ${
                t.highlighted
                  ? "border-2 border-signal bg-panel"
                  : "border border-line bg-panel"
              }`}
            >
              {t.highlighted && (
                <span className="absolute -top-3 left-7 bg-signal text-ink text-xs font-medium px-3 py-1 rounded-full">
                  Most popular
                </span>
              )}
              <h3 className="text-lg font-semibold text-paper">{t.name}</h3>
              <p className="mt-2 text-sm text-mist">{t.desc}</p>
              <div className="mt-6 flex items-baseline gap-1">
                <span className="text-3xl font-display font-semibold text-paper">
                  {t.price}
                </span>
                <span className="text-sm text-mist">{t.period}</span>
              </div>

              <ul className="mt-6 space-y-3 flex-1">
                {t.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-mist">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      className="mt-0.5 shrink-0"
                      aria-hidden="true"
                    >
                      <path
                        d="M5 13L9 17L19 7"
                        stroke="var(--color-mint)"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>

              <a
                href="#"
                className={`mt-8 text-center text-sm font-medium px-5 py-3 rounded-lg transition-colors ${
                  t.highlighted
                    ? "bg-signal text-ink hover:bg-signal-dim"
                    : "border border-line text-paper hover:bg-panel-2"
                }`}
              >
                {t.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
