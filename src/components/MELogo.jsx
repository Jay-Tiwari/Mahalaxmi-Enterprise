export default function MELogo({ size = 44, animated = false, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Mahalaxmi Enterprises ME Emblem"
    >
      <circle cx="50" cy="50" r="46" fill="#FFFFFF" />

      {/* Top Crimson Red Arc */}
      <path
        d="M 14 44 A 38 38 0 0 1 86 44"
        stroke="#C82333"
        strokeWidth="6.5"
        strokeLinecap="round"
        className={animated ? 'splash-arc' : undefined}
      />

      {/* Bottom Navy Curve */}
      <path
        d="M 86 56 A 38 38 0 0 1 14 56"
        stroke="#1A2B5F"
        strokeWidth="6.5"
        strokeLinecap="round"
        className={animated ? 'splash-arc-delay' : undefined}
      />

      {/* Subtle cyan side dot accents */}
      <circle cx="11" cy="50" r="2.6" fill="#00A8C6" />
      <circle cx="89" cy="50" r="2.6" fill="#00A8C6" />

      {/* Typographic ME Monogram */}
      <text
        x="50"
        y="60"
        textAnchor="middle"
        fill="#1A2B5F"
        fontFamily="'Plus Jakarta Sans', 'Inter', sans-serif"
        fontSize="31"
        fontWeight="800"
        letterSpacing="-1"
      >
        M<tspan fill="#C82333">E</tspan>
      </text>
    </svg>
  )
}
