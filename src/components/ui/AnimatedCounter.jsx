import { useCountUp } from "@/hooks/useCountUp";

export default function AnimatedCounter({ value, suffix = "", decimals = 0, className = "" }) {
  const { ref, value: current } = useCountUp(value, { decimals });

  return (
    <span ref={ref} className={className}>
      {current.toFixed(decimals)}
      {suffix}
    </span>
  );
}
