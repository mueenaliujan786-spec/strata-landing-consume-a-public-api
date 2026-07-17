const columns = [
  {
    title: "Product",
    links: ["Features", "Pricing", "Changelog", "Status"],
  },
  {
    title: "Company",
    links: ["About", "Blog", "Careers"],
  },
  {
    title: "Resources",
    links: ["Docs", "API reference", "Community"],
  },
];

export default function Footer() {
  return (
    <footer>
      <div className="container-page py-14 sm:py-16">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
          <div className="col-span-2 sm:col-span-1">
            <p className="font-display font-semibold text-paper text-lg mb-3">
              strata
            </p>
            <p className="text-sm text-mist leading-relaxed">
              Real-time observability for distributed systems.
            </p>
          </div>

          {columns.map((c) => (
            <div key={c.title}>
              <p className="text-xs font-mono uppercase tracking-widest text-mist mb-4">
                {c.title}
              </p>
              <ul className="space-y-2.5">
                {c.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className="text-sm text-mist hover:text-paper transition-colors"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-6 border-t border-line flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-xs text-mist">
            © {new Date().getFullYear()} Strata, Inc. All rights reserved.
          </p>
          <div className="flex gap-5">
            <a href="#" className="text-xs text-mist hover:text-paper transition-colors">
              Privacy
            </a>
            <a href="#" className="text-xs text-mist hover:text-paper transition-colors">
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
