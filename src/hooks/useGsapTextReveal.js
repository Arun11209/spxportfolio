import { useEffect, useRef } from "react";
import { gsap } from "gsap";

/**
 * Wipes the returned ref's element into view with a clip-path reveal —
 * used for hero-level headline entrances (a distinct treatment from the
 * fade/blur used by the Reveal component elsewhere on the page).
 */
export function useGsapTextReveal({ delay = 0.2 } = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const el = ref.current;
    if (!el || prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { clipPath: "inset(0 100% 0 0)", opacity: 0.4 },
        { clipPath: "inset(0 0% 0 0)", opacity: 1, duration: 1.1, delay, ease: "power4.out" }
      );
    });

    return () => ctx.revert();
  }, [delay]);

  return ref;
}
