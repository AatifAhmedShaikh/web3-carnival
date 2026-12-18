export default function Sculpture() {
  return (
    <svg
      viewBox="0 0 600 600"
      role="img"
      aria-label="An interwoven chrome and electric lime sculpture, symbolising a connected Web3 community"
      className="floaty h-auto w-full max-w-[560px]"
    >
      <defs>
        <linearGradient id="chrome" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="35%" stopColor="#8a8f98" />
          <stop offset="55%" stopColor="#f2f4f7" />
          <stop offset="75%" stopColor="#565b63" />
          <stop offset="100%" stopColor="#d7dbe0" />
        </linearGradient>
        <linearGradient id="lime" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#7fbf00" />
          <stop offset="50%" stopColor="#c6ff00" />
          <stop offset="100%" stopColor="#eaff8a" />
        </linearGradient>
      </defs>
      <g fill="none" strokeLinecap="round">
        <circle cx="300" cy="300" r="215" stroke="url(#chrome)" strokeWidth="46" />
        <circle cx="300" cy="300" r="150" stroke="url(#lime)" strokeWidth="38" strokeDasharray="620 320" className="spin-slow" />
        <ellipse cx="300" cy="300" rx="255" ry="105" stroke="url(#chrome)" strokeWidth="30" transform="rotate(-24 300 300)" />
        <ellipse cx="300" cy="300" rx="255" ry="105" stroke="url(#lime)" strokeWidth="24" strokeDasharray="700 420" transform="rotate(38 300 300)" />
        <circle cx="300" cy="300" r="58" fill="url(#lime)" stroke="none" />
        <circle cx="300" cy="300" r="26" fill="#050505" stroke="none" />
      </g>
      <g fill="#c6ff00">
        <circle cx="92" cy="150" r="9" />
        <circle cx="515" cy="190" r="7" />
        <circle cx="470" cy="490" r="10" />
        <circle cx="120" cy="465" r="6" />
      </g>
      <g stroke="#f5f5f0" strokeWidth="3">
        <path d="M92 150 L215 235 M515 190 L390 250 M470 490 L360 365 M120 465 L235 370" opacity="0.45" />
      </g>
    </svg>
  );
}
