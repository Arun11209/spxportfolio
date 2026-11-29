import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FiBriefcase, FiArrowUpRight } from "react-icons/fi";

// Vertical timeline — a running line with a node per role. Each entry
// reveals on scroll; current role is marked in accent.
export default function ExperienceTimeline({ items }) {
  return (
    <div className="relative">
      <span className="absolute left-[11px] top-2 bottom-2 w-px bg-[var(--line-on-cream)] md:left-[15px]" />
      <div className="flex flex-col gap-10">
        {items.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="relative pl-10 md:pl-14"
          >
            <span className={`absolute left-0 top-1 flex h-6 w-6 items-center justify-center rounded-full md:h-8 md:w-8 ${item.current ? "bg-[var(--color-accent)] text-white" : "bg-[var(--color-ink)] text-[var(--color-cream)]"}`}>
              <FiBriefcase className="text-[11px] md:text-sm" />
            </span>

            <div className="rounded-2xl border border-[var(--line-on-cream)] p-6 md:p-7">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-xs text-accent">{item.period}</span>
                {item.current && <span className="rounded-full bg-[var(--color-accent)] px-2.5 py-0.5 text-[11px] text-white">Present</span>}
              </div>
              <h3 className="mt-2 font-[family-name:var(--font-display)] text-xl font-semibold md:text-2xl">{item.role}</h3>
              <p className="mt-1 font-medium text-current/70">{item.org}</p>
              {item.summary && <p className="mt-3 leading-relaxed text-current/70">{item.summary}</p>}

              <ul className="mt-5 flex flex-col gap-2.5">
                {item.points.map((p) => (
                  <li key={p} className="flex items-start gap-2.5 text-sm leading-relaxed text-current/75">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent)]" />
                    {p}
                  </li>
                ))}
              </ul>

              {item.skills?.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-2">
                  {item.skills.map((s) => (
                    <span key={s} className="rounded-full border border-current/15 px-3 py-1 text-xs opacity-70">{s}</span>
                  ))}
                </div>
              )}

              {item.relatedWork?.length > 0 && (
                <div className="mt-6 border-t border-[var(--line-on-cream)] pt-5">
                  <p className="eyebrow mb-3 text-current/50">Selected work</p>
                  <div className="flex flex-wrap gap-2.5">
                    {item.relatedWork.map((w) => (
                      <Link
                        key={w.to}
                        to={w.to}
                        data-cursor="link"
                        className="group inline-flex items-center gap-1.5 rounded-full bg-[var(--color-ink)] px-4 py-2 text-sm text-[var(--color-cream)] transition-colors hover:bg-[var(--color-accent)] hover:text-white"
                      >
                        {w.label}
                        <FiArrowUpRight className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
