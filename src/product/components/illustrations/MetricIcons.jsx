const common = {
  viewBox: "0 0 64 64",
  fill: "none",
  strokeWidth: 3,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

/** Reconciliation hours: a clock with a sweeping hand. */
function HoursIcon() {
  return (
    <svg {...common} className="pp-metric-icon" stroke="#ff6b4a">
      <circle cx="32" cy="34" r="22" fill="#ff6b4a1f" />
      <path d="M32 12v-5M24 7h16" />
      <path d="M32 34V21" />
      <path className="pp-metric-icon-hand" d="M32 34l10 7" />
      <path
        d="M32 18v2M50 34h-2M32 50v-2M14 34h2"
        strokeWidth={2.5}
        opacity={0.6}
      />
    </svg>
  );
}

/** Modelled leakage: a coin with value dripping out. */
function LeakageIcon() {
  return (
    <svg {...common} className="pp-metric-icon" stroke="#a29cff">
      <circle cx="32" cy="22" r="16" fill="#6c63ff26" />
      <path d="M25 17h14M25 23h14M30 17c8 0 8 8 0 8l8 8" strokeWidth={2.6} />
      <path
        className="pp-metric-icon-drip pp-metric-icon-drip-1"
        d="M20 46c-3 4-3 8 0 8s3-4 0-8z"
        fill="#a29cff"
      />
      <path
        className="pp-metric-icon-drip pp-metric-icon-drip-2"
        d="M44 44c-3 4-3 8 0 8s3-4 0-8z"
        fill="#a29cff"
      />
    </svg>
  );
}

/** Target list price: a price tag. */
function PriceIcon() {
  return (
    <svg {...common} className="pp-metric-icon" stroke="#d7ff5f">
      <g className="pp-metric-icon-tag">
        <path d="M8 31 31 8h23v23L31 54z" fill="#d7ff5f1f" />
        <circle cx="43" cy="19" r="4" fill="#d7ff5f" stroke="none" />
        <path d="M26 33h12M26 27h12M30 27c7 0 7 8 0 8l6 7" strokeWidth={2.6} />
      </g>
    </svg>
  );
}

/** Modelled payback: a calendar with a tick. */
function PaybackIcon() {
  return (
    <svg {...common} className="pp-metric-icon" stroke="#69a1ff">
      <rect x="9" y="13" width="46" height="42" rx="9" fill="#2878ff26" />
      <path d="M9 26h46M21 8v10M43 8v10" />
      <path className="pp-metric-icon-check" d="M23 41l7 7 12-14" />
    </svg>
  );
}
export const metricIcons = [HoursIcon, LeakageIcon, PriceIcon, PaybackIcon];
