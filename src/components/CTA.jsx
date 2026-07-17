export default function CTA() {
  return (
    <section className="border-b border-line bg-panel/40">
      <div className="container-page py-16 sm:py-20 text-center">
        <h2 className="text-3xl sm:text-4xl font-semibold text-paper max-w-lg mx-auto text-balance">
          Stop finding out from your users.
        </h2>
        <p className="mt-4 text-mist max-w-md mx-auto">
          Connect your first service in under five minutes. No credit card
          required.
        </p>
        <a
          href="#pricing"
          className="mt-8 inline-block text-sm font-medium bg-signal text-ink px-7 py-3.5 rounded-lg hover:bg-signal-dim transition-colors"
        >
          Start monitoring free
        </a>
      </div>
    </section>
  );
}
