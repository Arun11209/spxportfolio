import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/**
 * Subtle two-part cursor: a small accent dot that tracks instantly and a
 * lagging ring that scales over interactive elements. Desktop fine-pointer
 * only (mounted from App). Kept minimal so it aids rather than distracts.
 */
export default function CustomCursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 280, damping: 24 });
  const ringY = useSpring(y, { stiffness: 280, damping: 24 });
  const [variant, setVariant] = useState("default");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function handleMove(e) {
      x.set(e.clientX);
      y.set(e.clientY);
      if (!visible) setVisible(true);
      const t = e.target;
      if (t.closest?.("[data-cursor='view']")) setVariant("view");
      else if (t.closest?.("[data-cursor='link']") || t.closest?.("a,button")) setVariant("link");
      else setVariant("default");
    }
    function leave() { setVisible(false); }
    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", leave);
    };
  }, [x, y, visible]);

  const ringScale = { default: 1, link: 1.7, view: 2.6 }[variant];
  const label = variant === "view" ? "View" : "";

  return (
    <div className="pointer-events-none fixed inset-0 z-[100] hidden lg:block" aria-hidden="true">
      <motion.div
        className="fixed top-0 left-0 h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]"
        style={{ x, y, translateX: "-50%", translateY: "-50%", opacity: visible ? 1 : 0 }}
      />
      <motion.div
        className="fixed top-0 left-0 flex items-center justify-center rounded-full border border-[var(--color-accent)]/70"
        style={{ x: ringX, y: ringY, translateX: "-50%", translateY: "-50%", width: 34, height: 34, opacity: visible ? 1 : 0 }}
        animate={{ scale: ringScale }}
        transition={{ scale: { type: "spring", stiffness: 300, damping: 20 } }}
      >
        {label && <span className="font-mono text-[9px] text-[var(--color-accent)] scale-[0.5]">{label}</span>}
      </motion.div>
    </div>
  );
}
