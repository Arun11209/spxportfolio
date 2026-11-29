export default function Badge({ children, tone = "neutral", className = "" }) {
  const tones = {
    neutral: "border-current/20 text-current/70",
    accent: "border-[var(--color-accent)]/40 text-[var(--color-accent)]",
    solid: "border-transparent bg-[var(--color-accent)] text-white",
  };
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-mono tracking-wide ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
