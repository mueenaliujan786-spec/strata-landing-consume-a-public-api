import PulseSignature from "./PulseSignature";

const metrics = [
  { label: "p99 latency", value: "142ms", tone: "text-mint" },
  { label: "error rate", value: "0.02%", tone: "text-mint" },
  { label: "nodes reporting", value: "1,204 / 1,204", tone: "text-signal" },
];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b border-line">
      <div className="absolute inset-x-0 top-24 h-40 opacity-60 pointer-events-none">
        <PulseSignature className="w-full h-full" />
      </div>

      <div className="container-page relative pt-20 pb-20 sm:pt-28 sm:pb-28 lg:pt-36 lg:pb-32">
        <div className="max-w-3xl">
          <p className="font-mono text-xs tracking-widest text-signal uppercase mb-5">
            Distributed systems observability
          </p>
          <h1 className="text-balance text-4xl sm:text-5xl lg:text-6xl font-semibold text-paper leading-[1.08]">
            See the failure before your users do.
          </h1>
          <p className="mt-6 text-base sm:text-lg text-mist max-w-xl text-balance">
            Strata traces every request across every node, so when latency
            spikes or a service falls over at 3am, you already know which
            hop broke it — before the ticket gets filed.
          </p>

          <div className="mt-9 flex flex-col sm:flex-row gap-3 sm:gap-4">
            <a
              href="#pricing"
              className="text-sm font-medium bg-signal text-ink text-center px-6 py-3.5 rounded-lg hover:bg-signal-dim transition-colors"
            >
              Start monitoring free
            </a>
            <a
              href="#how-it-works"
              className="text-sm font-medium border border-line text-paper text-center px-6 py-3.5 rounded-lg hover:bg-panel transition-colors"
            >
              See how it works
            </a>
          </div>
        </div>

        <div className="mt-14 lg:mt-20 grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-2xl">
          {metrics.map((m) => (
            <div
              key={m.label}
              className="rounded-xl border border-line bg-panel px-5 py-4"
            >
              <p className="font-mono text-xl sm:text-2xl font-medium text-paper">
                {m.value}
              </p>
              <p className={`font-mono text-[11px] uppercase tracking-wide mt-1 ${m.tone}`}>
                {m.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
