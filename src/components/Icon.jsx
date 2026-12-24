const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

const icons = {
  search: (
    <g {...stroke}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-4-4" />
    </g>
  ),
  cart: (
    <g {...stroke}>
      <path d="M2 4h3l2.5 11h10L20 7H6" />
      <circle cx="9" cy="19.5" r="1" />
      <circle cx="16" cy="19.5" r="1" />
    </g>
  ),
  user: (
    <g {...stroke}>
      <circle cx="12" cy="12" r="9.5" />
      <circle cx="12" cy="10" r="3.5" />
      <path d="M5.5 18.5c3-4 10-4 13 0" />
    </g>
  ),
  menu: <path {...stroke} d="M3 6h18M3 12h18M3 18h18" />,
  close: <path {...stroke} d="m5 5 14 14M19 5 5 19" />,
  "chevron-down": <path {...stroke} d="m6 9 6 6 6-6" />,
  "chevron-right": <path {...stroke} d="m9 6 6 6-6 6" />,
  "arrow-left": <path {...stroke} d="M20 12H4m6-6-6 6 6 6" />,
  "arrow-right": <path {...stroke} d="M4 12h16m-6-6 6 6-6 6" />,
  plus: <path {...stroke} d="M12 4v16M4 12h16" />,
  minus: <path {...stroke} d="M4 12h16" />,
  check: <path {...stroke} d="m5 12 5 5 9-10" />,
  trash: <path {...stroke} d="M4 6h16M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7M14 10v7" />,
  filter: <path {...stroke} d="M4 7h9m4 0h3M4 17h3m4 0h9M15 5v4M9 15v4" />,
  mail: (
    <g {...stroke}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </g>
  ),
  tag: (
    <g {...stroke}>
      <path d="M3 12V3h9l9 9-9 9z" />
      <circle cx="8" cy="8" r="1" />
    </g>
  ),
  dots: (
    <g fill="currentColor">
      <circle cx="5" cy="12" r="2" />
      <circle cx="12" cy="12" r="2" />
      <circle cx="19" cy="12" r="2" />
    </g>
  ),
  verified: (
    <g>
      <circle cx="12" cy="12" r="10" fill="currentColor" />
      <path d="m7.5 12 3 3 6-6" fill="none" stroke="#fff" strokeWidth="2" />
    </g>
  ),
  sparkle: (
    <path
      fill="currentColor"
      d="M12 0c1 8 4 11 12 12-8 1-11 4-12 12-1-8-4-11-12-12C8 11 11 8 12 0z"
    />
  ),
  star: (
    <path
      fill="currentColor"
      d="m12 1 3.2 7 7.8.8-5.900 5.200 1.700 7.600L12 17.700l-6.800 3.900 1.700-7.600L1 8.800 8.800 8z"
    />
  ),
  "star-half": (
    <path fill="currentColor" d="M12 1v16.700l-6.800 3.900 1.700-7.600L1 8.800 8.800 8z" />
  ),
};

// Every icon takes its color from CSS "color" and its size from CSS width/height.
export default function Icon({ name, className = "" }) {
  return (
    <svg
      className={`icon ${className}`.trim()}
      viewBox="0 0 24 24"
      width="24"
      height="24"
      aria-hidden="true"
    >
      {icons[name]}
    </svg>
  );
}
