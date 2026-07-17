const companies = ["NORTHWIND", "VECTRA", "ORBITAL", "FERROUS", "QUILL", "HALYARD"];

export default function TrustedBy() {
  return (
    <section className="border-b border-line">
      <div className="container-page py-10">
        <p className="text-center text-xs font-mono uppercase tracking-widest text-mist mb-6">
          Running in production at
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {companies.map((c) => (
            <span
              key={c}
              className="font-display text-sm sm:text-base tracking-wide text-mist/70"
            >
              {c}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
