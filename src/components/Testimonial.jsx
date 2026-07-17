export default function Testimonial() {
  return (
    <section className="border-b border-line">
      <div className="container-page py-16 sm:py-20 lg:py-24">
        <blockquote className="max-w-2xl mx-auto text-center">
          <p className="text-xl sm:text-2xl font-display text-paper leading-snug text-balance">
            "We found a routing bug across three services in under four
            minutes. Before Strata, that was a two-hour war room."
          </p>
          <footer className="mt-6">
            <p className="text-sm font-medium text-paper">Amara Reyes</p>
            <p className="text-sm text-mist">Platform Lead, Ferrous Cloud</p>
          </footer>
        </blockquote>
      </div>
    </section>
  );
}
