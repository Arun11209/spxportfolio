import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { profile } from "@/data/profile";

/**
 * Intro loader — shown once on every full page load, before the site opens.
 * Counts 0 → 100% while the fonts finish loading, with the ARUN GUPTA
 * wordmark animating in letter by letter, then lifts away like a curtain.
 *
 * - Shorter on repeat visits in the same tab session.
 * - Near-instant for visitors who prefer reduced motion.
 * - Never hangs: font loading is capped, so it always reaches 100%.
 */
const NAME = profile.name.toUpperCase(); // "ARUN GUPTA"

export default function Loader({ onDone }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let seen = false;
    try {
      seen = sessionStorage.getItem("ag-intro-seen") === "1";
      sessionStorage.setItem("ag-intro-seen", "1");
    } catch {
      /* storage unavailable — just play the full intro */
    }
    const DURATION = reduced ? 500 : seen ? 1300 : 2400;

    let ready = false;
    const fontsReady = document.fonts?.ready ?? Promise.resolve();
    Promise.race([fontsReady, new Promise((r) => setTimeout(r, 3500))]).then(() => {
      ready = true;
    });

    const start = performance.now();
    let raf;
    let doneTimer;

    function tick(now) {
      const t = Math.min((now - start) / DURATION, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      let p = Math.round(eased * 100);
      if (!ready) p = Math.min(p, 92); // hold just short until fonts are in
      setProgress(p);
      if (p >= 100) {
        doneTimer = setTimeout(onDone, 380);
        return;
      }
      raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);

    document.body.style.overflow = "hidden";
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(doneTimer);
      document.body.style.overflow = "";
    };
  }, [onDone]);

  return (
    <motion.div
      role="status"
      aria-live="polite"
      aria-label={`Loading ${progress}%`}
      className="surface-ink fixed inset-0 z-[95] flex flex-col overflow-hidden"
      exit={{ y: "-100%" }}
      transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="grain" />

      {/* ---- graphics ---- */}
      <div className="pointer-events-none absolute -right-[12%] -top-[18%] h-[60vw] max-h-[620px] w-[60vw] max-w-[620px] rounded-full bg-[var(--color-accent)] opacity-20 blur-[110px]" />
      <svg
        className="pointer-events-none absolute right-[6%] top-[13%] h-28 w-28 text-[var(--color-cream)] md:top-[14%] md:h-56 md:w-56"
        viewBox="0 0 200 200"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="100" cy="100" r="96" stroke="currentColor" strokeOpacity="0.35" strokeWidth="0.6" strokeDasharray="3 7" style={{ transformOrigin: "100px 100px", animation: "spin-slow 18s linear infinite" }} />
        <circle cx="100" cy="100" r="62" stroke="currentColor" strokeOpacity="0.25" strokeWidth="0.6" />
        {/* progress arc */}
        <circle
          cx="100" cy="100" r="62"
          stroke="var(--color-accent)" strokeWidth="2.5" strokeLinecap="round"
          strokeDasharray={2 * Math.PI * 62}
          strokeDashoffset={2 * Math.PI * 62 * (1 - progress / 100)}
          transform="rotate(-90 100 100)"
        />
        <circle cx="100" cy="100" r="5" fill="var(--color-accent)" />
      </svg>
      <motion.span
        className="pointer-events-none absolute bottom-[26%] left-0 h-px bg-[var(--line-on-ink)]"
        initial={{ width: 0 }}
        animate={{ width: "100%" }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
      />

      {/* ---- top bar ---- */}
      <div className="container-page relative flex items-center justify-between pt-7">
        <span className="eyebrow text-current/55">Portfolio — {new Date().getFullYear()}</span>
        <span className="eyebrow text-accent">Loading</span>
      </div>

      {/* ---- name ---- */}
      <div className="container-page relative flex flex-1 flex-col justify-center">
        <h1 className="display-xl flex flex-wrap text-[13.5vw] leading-[0.9] sm:text-[11vw] lg:text-[9.5rem]" aria-label={profile.name}>
          {NAME.split("").map((ch, i) => (
            <span key={i} className="inline-block overflow-hidden" aria-hidden="true">
              <motion.span
                className={`inline-block ${ch === " " ? "w-[0.28em]" : ""}`}
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.75, delay: 0.12 + i * 0.055, ease: [0.22, 1, 0.36, 1] }}
              >
                {ch === " " ? " " : ch}
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.p
          className="eyebrow mt-6 text-current/60"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          Digital Marketing <span className="text-accent">·</span> Creative Strategy <span className="text-accent">·</span> Brand Growth
        </motion.p>
      </div>

      {/* ---- counter + bar ---- */}
      <div className="container-page relative pb-8">
        <div className="flex items-end justify-between">
          <span className="eyebrow pb-3 text-current/45">
            {progress < 100 ? "Preparing the experience" : "Welcome"}
          </span>
          <span className="display-xl text-6xl tabular-nums sm:text-8xl">
            {progress}
            <span className="text-accent">%</span>
          </span>
        </div>
        <div className="mt-4 h-[3px] w-full overflow-hidden rounded-full bg-[var(--line-on-ink)]">
          <div
            className="h-full origin-left rounded-full bg-[var(--color-accent)]"
            style={{ transform: `scaleX(${progress / 100})`, transition: "transform 80ms linear" }}
          />
        </div>
      </div>
    </motion.div>
  );
}
