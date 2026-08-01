export function ResolvedRoofContour({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`roof-contour ${className}`.trim()}
      viewBox="0 0 820 600"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="roof-face" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#263036" />
          <stop offset="1" stopColor="#101417" />
        </linearGradient>
        <linearGradient id="water-line" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7ea4b7" stopOpacity=".3" />
          <stop offset="1" stopColor="#526b78" />
        </linearGradient>
      </defs>
      <g className="roof-planes">
        <path d="M214 145 580 35 775 190 410 300Z" fill="url(#roof-face)" />
        <path d="M214 145 410 300 410 380 214 225Z" fill="#161d21" />
        <path d="m410 300 365-110v80L410 380Z" fill="#20292e" />
        <path d="m270 300 140 80v54l-140-80Z" fill="#0c1012" />
        <path d="m410 380 250-75v55l-250 74Z" fill="#151c20" />
        <path d="M410 434 660 360 552 560 300 600Z" fill="#11171a" />
      </g>
      <g className="roof-wire" fill="none" stroke="#aeb8b8" strokeWidth="1.2" opacity=".78">
        <path d="M214 145 580 35 775 190 410 300 214 145Z" />
        <path d="M214 225 410 380 775 270" />
        <path d="M270 300 410 380 660 305" />
        <path d="m270 354 140 80 250-74" />
        <path d="m300 600 252-40 108-200" />
        <path d="m342 586 241-41" />
        <path d="m389 571 216-37" />
      </g>
      <path
        className="chalk-path"
        d="M580 35 775 190 410 300 410 380 660 305 660 360 552 560"
        fill="none"
        stroke="#f0642d"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path
        className="water-path"
        d="M632 374 615 414 598 452 577 493 552 560"
        fill="none"
        stroke="url(#water-line)"
        strokeWidth="14"
        strokeLinecap="round"
      />
      <g className="rain-field" stroke="#6f96aa" strokeWidth="1.4" opacity=".8">
        <path d="m65 70-42 50M160 30l-48 58M263 28l-38 45M363 42l-45 52M481 18l-42 49M700 10l-38 45" />
        <path d="m90 210-42 50M192 170l-48 58M300 120l-38 45M720 95l-45 52" />
      </g>
    </svg>
  );
}
