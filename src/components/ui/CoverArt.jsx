// Deterministic, on-brand generated cover art — used whenever a project,
// case study or video has no supplied image, so the gallery is never broken
// and always matches the cream / off-black / burnt-orange system.

function hash(str = "") {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h << 5) - h + str.charCodeAt(i);
  return Math.abs(h);
}

const INK = "#171717";
const CREAM = "#f4f0e6";
const ACCENT = "#d96c3f";

export default function CoverArt({
  seed = "",
  label = "",
  variant = "ink", // "ink" | "cream"
  className = "",
}) {
  const h = hash(seed);
  const composition = h % 4;
  const dark = variant === "ink";
  const bg = dark ? INK : CREAM;
  const fg = dark ? CREAM : INK;
  const line = dark ? "rgba(244,240,230,0.14)" : "rgba(23,23,23,0.14)";
  const initials = (seed.match(/\b[A-Za-z]/g) || ["A"]).slice(0, 2).join("").toUpperCase();

  return (
    <svg
      viewBox="0 0 160 90"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      role="img"
      aria-label={label || seed}
      style={{ width: "100%", height: "100%", display: "block" }}
    >
      <rect width="160" height="90" fill={bg} />

      {/* faint grid */}
      <g stroke={line} strokeWidth="0.4">
        <line x1="0" y1="30" x2="160" y2="30" />
        <line x1="0" y1="60" x2="160" y2="60" />
        <line x1="53" y1="0" x2="53" y2="90" />
        <line x1="107" y1="0" x2="107" y2="90" />
      </g>

      {composition === 0 && (
        <>
          <circle cx="118" cy="30" r="30" fill={ACCENT} opacity="0.92" />
          <circle cx="118" cy="30" r="30" fill="none" stroke={fg} strokeWidth="0.5" opacity="0.4" />
          <rect x="16" y="54" width="46" height="4" fill={fg} opacity="0.85" />
        </>
      )}
      {composition === 1 && (
        <>
          <path d="M0 90 L0 40 Q80 10 160 46 L160 90 Z" fill={ACCENT} opacity="0.9" />
          <circle cx="36" cy="30" r="14" fill="none" stroke={fg} strokeWidth="1.2" opacity="0.6" />
        </>
      )}
      {composition === 2 && (
        <>
          <rect x="96" y="0" width="64" height="90" fill={ACCENT} opacity="0.9" />
          <g stroke={fg} strokeWidth="0.8" opacity="0.5" fill="none">
            <circle cx="128" cy="45" r="22" />
            <circle cx="128" cy="45" r="13" />
          </g>
        </>
      )}
      {composition === 3 && (
        <>
          <polygon points="160,0 160,90 70,90" fill={ACCENT} opacity="0.9" />
          <line x1="14" y1="20" x2="70" y2="20" stroke={fg} strokeWidth="1" opacity="0.7" />
          <line x1="14" y1="28" x2="54" y2="28" stroke={fg} strokeWidth="1" opacity="0.45" />
        </>
      )}

      <text
        x="14"
        y="40"
        fontFamily="'Space Grotesk', sans-serif"
        fontSize="26"
        fontWeight="700"
        fill={fg}
        opacity="0.92"
      >
        {initials}
      </text>
      {label && (
        <text
          x="14"
          y="80"
          fontFamily="'JetBrains Mono', monospace"
          fontSize="4.6"
          letterSpacing="1"
          fill={fg}
          opacity="0.6"
        >
          {label.toUpperCase()}
        </text>
      )}
    </svg>
  );
}
