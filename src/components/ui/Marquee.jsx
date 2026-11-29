// Infinite horizontal marquee band (pure CSS via --animate-marquee).
// Duplicates the list once so the loop is seamless.
export default function Marquee({ items, className = "" }) {
  const doubled = [...items, ...items];
  return (
    <div className={`relative flex overflow-hidden ${className}`}>
      <div className="flex shrink-0 animate-[marquee_38s_linear_infinite] items-center gap-10 pr-10">
        {doubled.map((item, i) => (
          <span key={i} className="flex items-center gap-10 whitespace-nowrap">
            <span className="font-[family-name:var(--font-display)] text-xl font-medium opacity-80 md:text-2xl">{item}</span>
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]" />
          </span>
        ))}
      </div>
    </div>
  );
}
