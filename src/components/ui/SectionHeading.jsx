import Reveal from "./Reveal";

export default function SectionHeading({ eyebrow, title, description, align = "left", index }) {
  const alignClass = align === "left" ? "items-start text-left" : "items-center text-center";

  return (
    <div className={`flex flex-col ${alignClass} gap-4 mb-12 md:mb-16`}>
      {eyebrow && (
        <Reveal direction="fade" className="flex items-center gap-3">
          {index && <span className="eyebrow text-accent">{index}</span>}
          <span className="eyebrow text-accent flex items-center gap-2">
            <span className="h-px w-8 bg-[var(--color-accent)]" />
            {eyebrow}
          </span>
        </Reveal>
      )}
      <Reveal delay={0.08}>
        <h2 className="display-xl text-3xl sm:text-4xl md:text-5xl">{title}</h2>
      </Reveal>
      {description && (
        <Reveal delay={0.16} className={align === "left" ? "max-w-2xl" : "max-w-2xl mx-auto"}>
          <p className="text-base md:text-lg text-current/65 leading-relaxed">{description}</p>
        </Reveal>
      )}
    </div>
  );
}
