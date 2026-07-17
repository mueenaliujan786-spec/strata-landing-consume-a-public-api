/**
 * Signature element: an animated waveform representing a live system health
 * pulse — the visual thesis of the brand. Ties directly to the product
 * (real-time observability) rather than being a decorative flourish.
 */
export default function PulseSignature({ className = "" }) {
  return (
    <svg
      viewBox="0 0 1000 200"
      className={className}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="pulseFade" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="var(--color-signal)" stopOpacity="0" />
          <stop offset="15%" stopColor="var(--color-signal)" stopOpacity="0.9" />
          <stop offset="85%" stopColor="var(--color-signal)" stopOpacity="0.9" />
          <stop offset="100%" stopColor="var(--color-signal)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M0,100 L160,100 L200,100 L230,30 L260,170 L290,60 L320,100 L480,100 L520,100 L550,40 L580,160 L610,100 L1000,100"
        fill="none"
        stroke="url(#pulseFade)"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength="1000"
        className="pulse-draw"
      />
    </svg>
  );
}
