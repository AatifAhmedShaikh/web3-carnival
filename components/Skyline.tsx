export default function Skyline() {
  return (
    <svg
      viewBox="0 0 900 420"
      role="img"
      aria-label="Dubai skyline with the Burj Khalifa rising above the city"
      className="h-auto w-full"
      preserveAspectRatio="xMidYMax slice"
    >
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1a2405" />
          <stop offset="60%" stopColor="#0a0f02" />
          <stop offset="100%" stopColor="#050505" />
        </linearGradient>
      </defs>
      <rect width="900" height="420" fill="url(#sky)" />
      <circle cx="730" cy="90" r="46" fill="#c6ff00" opacity="0.9" />
      <g fill="#c6ff00" opacity="0.75">
        <circle cx="90" cy="70" r="3" /><circle cx="210" cy="45" r="2.5" />
        <circle cx="340" cy="85" r="3" /><circle cx="560" cy="50" r="2.5" />
        <circle cx="640" cy="130" r="3" /><circle cx="150" cy="150" r="2.5" />
      </g>
      <g fill="#151515" stroke="#c6ff00" strokeOpacity="0.35">
        <rect x="40" y="250" width="70" height="170" />
        <rect x="130" y="200" width="55" height="220" />
        <rect x="205" y="280" width="80" height="140" />
        <rect x="560" y="230" width="65" height="190" />
        <rect x="645" y="285" width="90" height="135" />
        <rect x="755" y="215" width="55" height="205" />
        <rect x="825" y="270" width="60" height="150" />
      </g>
      {/* Burj Khalifa */}
      <g fill="#1c1c1c" stroke="#c6ff00" strokeOpacity="0.7">
        <path d="M450 420 L462 210 L470 120 L476 40 L480 8 L484 40 L490 120 L498 210 L510 420 Z" />
      </g>
      <g fill="#c6ff00">
        {Array.from({ length: 42 }).map((_, i) => (
          <rect
            key={i}
            x={55 + ((i * 173) % 800)}
            y={235 + ((i * 57) % 160)}
            width="5"
            height="7"
            opacity={0.35 + ((i * 13) % 60) / 100}
          />
        ))}
      </g>
      <rect y="416" width="900" height="4" fill="#c6ff00" />
    </svg>
  );
}
