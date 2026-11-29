import { motion } from "framer-motion";

const VARIANTS = {
  up: { hidden: { opacity: 0, y: 32, filter: "blur(6px)" }, show: { opacity: 1, y: 0, filter: "blur(0px)" } },
  down: { hidden: { opacity: 0, y: -32, filter: "blur(6px)" }, show: { opacity: 1, y: 0, filter: "blur(0px)" } },
  left: { hidden: { opacity: 0, x: 32, filter: "blur(6px)" }, show: { opacity: 1, x: 0, filter: "blur(0px)" } },
  right: { hidden: { opacity: 0, x: -32, filter: "blur(6px)" }, show: { opacity: 1, x: 0, filter: "blur(0px)" } },
  scale: { hidden: { opacity: 0, scale: 0.9 }, show: { opacity: 1, scale: 1 } },
  fade: { hidden: { opacity: 0 }, show: { opacity: 1 } },
};

/**
 * Wrap any block of content to have it fade/slide/blur into place once it
 * scrolls into the viewport. `delay` and `duration` are in seconds.
 */
export default function Reveal({
  children,
  as = "div",
  direction = "up",
  delay = 0,
  duration = 0.7,
  once = true,
  amount = 0.2,
  className = "",
  ...rest
}) {
  const Component = motion[as] || motion.div;
  const variants = VARIANTS[direction] || VARIANTS.up;

  return (
    <Component
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once, amount }}
      variants={variants}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </Component>
  );
}
