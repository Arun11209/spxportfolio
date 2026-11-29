import { forwardRef } from "react";
import MagneticButton from "./MagneticButton";

// Editorial button system — surface-agnostic where possible.
//  accent   : burnt-orange fill, white text (primary CTA, works on any bg)
//  solid    : off-black fill, cream text (strong CTA on cream pages)
//  solidLight: cream fill, off-black text (strong CTA on ink pages)
//  outline  : hairline border in current colour, fills with accent on hover
//  ghost    : text only
const VARIANTS = {
  accent:
    "bg-[var(--color-accent)] text-white hover:bg-[var(--color-accent-deep)]",
  solid:
    "bg-[var(--color-ink)] text-[var(--color-cream)] hover:bg-[var(--color-accent)] hover:text-white",
  solidLight:
    "bg-[var(--color-cream)] text-[var(--color-ink)] hover:bg-[var(--color-accent)] hover:text-white",
  outline:
    "bg-transparent border border-current/30 text-current hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]",
  ghost:
    "bg-transparent text-current hover:text-[var(--color-accent)]",
};

const SIZES = {
  sm: "px-4 py-2 text-xs",
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-base",
};

const Button = forwardRef(function Button(
  { as: Tag = "button", variant = "accent", size = "md", magnetic = true, icon, iconPosition = "right", className = "", children, ...rest },
  ref
) {
  const content = (
    <Tag
      ref={magnetic ? undefined : ref}
      className={`group relative inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-tight transition-all duration-300 ease-out ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
      {...rest}
    >
      {icon && iconPosition === "left" && <span className="transition-transform group-hover:-translate-x-0.5">{icon}</span>}
      <span>{children}</span>
      {icon && iconPosition === "right" && <span className="transition-transform group-hover:translate-x-0.5">{icon}</span>}
    </Tag>
  );

  if (!magnetic) return content;
  return <MagneticButton strength={0.25}>{content}</MagneticButton>;
});

export default Button;
