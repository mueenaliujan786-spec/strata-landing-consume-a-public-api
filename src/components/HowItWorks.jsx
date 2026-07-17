const steps = [
  {
    n: "01",
    title: "Install the agent",
    desc: "One line in your deploy script. Supports Kubernetes, bare metal, and serverless runtimes.",
  },
  {
    n: "02",
    title: "Stream telemetry",
    desc: "Traces, metrics, and logs flow into Strata continuously — no batching, no sampling gaps.",
  },
  {
    n: "03",
    title: "Route the alert",
    desc: "When a service degrades, Strata pinpoints the origin node and pages the owning team directly.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="border-b border-line bg-panel/40">
      <div className="container-page py-16 sm:py-20 lg:py-24">
        <div className="max-w-xl mb-12 lg:mb-16">
          <p className="font-mono text-xs tracking-widest text-signal uppercase mb-3">
            How it works
          </p>
          <h2 className="text-3xl sm:text-4xl font-semibold text-paper text-balance">
            From first request to root cause, in three steps.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-6">
          {steps.map((s, i) => (
            <div key={s.n} className="relative">
              <span className="font-mono text-sm text-signal">{s.n}</span>
              <h3 className="mt-3 text-lg font-semibold text-paper">{s.title}</h3>
              <p className="mt-2 text-sm text-mist leading-relaxed">{s.desc}</p>
              {i < steps.length - 1 && (
                <span
                  className="hidden sm:block absolute top-2 -right-3 w-6 h-px bg-line"
                  aria-hidden="true"
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
