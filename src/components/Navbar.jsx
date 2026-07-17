import { useState, useEffect } from "react";

const links = [
  { label: "Product", href: "#features" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
];

function PulseMark() {
  return (
    <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect width="32" height="32" rx="8" fill="var(--color-panel-2)" />
      <path
        d="M4 17H10L13 9L19 24L22 17H28"
        stroke="var(--color-signal)"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-ink/90 backdrop-blur border-b border-line" : "border-b border-transparent"
      }`}
    >
      <nav className="container-page flex items-center justify-between h-16">
        <a href="#top" className="flex items-center gap-2 font-display font-semibold text-paper text-lg">
          <PulseMark />
          strata
        </a>

        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="text-sm text-mist hover:text-paper transition-colors"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          <a href="#" className="text-sm text-mist hover:text-paper transition-colors">
            Sign in
          </a>
          <a
            href="#pricing"
            className="text-sm font-medium bg-signal text-ink px-4 py-2 rounded-lg hover:bg-signal-dim transition-colors"
          >
            Start monitoring
          </a>
        </div>

        <button
          className="md:hidden text-paper p-2 -mr-2"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path d="M6 6L18 18M6 18L18 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          ) : (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path d="M4 7H20M4 12H20M4 17H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          )}
        </button>
      </nav>

      {open && (
        <div className="md:hidden border-t border-line bg-ink px-6 pb-6 pt-2 flex flex-col gap-4">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-sm text-mist hover:text-paper transition-colors py-1"
            >
              {l.label}
            </a>
          ))}
          <a href="#" className="text-sm text-mist hover:text-paper transition-colors py-1">
            Sign in
          </a>
          <a
            href="#pricing"
            onClick={() => setOpen(false)}
            className="text-sm font-medium bg-signal text-ink px-4 py-2.5 rounded-lg text-center hover:bg-signal-dim transition-colors"
          >
            Start monitoring
          </a>
        </div>
      )}
    </header>
  );
}
