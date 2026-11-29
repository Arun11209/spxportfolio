import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiArrowUpRight, FiPlay } from "react-icons/fi";
import CoverArt from "@/components/ui/CoverArt";

// One project tile. Uses a supplied coverImage/thumbnail if present, else an
// on-brand generated CoverArt. Variant controls the cover surface tone.
export default function ProjectCard({ project, tone = "cream", index = 0 }) {
  const img = project.coverImage || project.thumbnail;
  const isVideo = !!project.videoUrl;
  const coverTone = index % 2 === 0 ? "ink" : "cream";

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: (index % 3) * 0.06, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link
        to={`/work/${project.slug}`}
        data-cursor="view"
        className={`group block overflow-hidden rounded-2xl border transition-colors ${
          tone === "ink"
            ? "border-[var(--line-on-ink)] hover:border-[var(--color-accent)]"
            : "border-[var(--line-on-cream)] hover:border-[var(--color-accent)]"
        }`}
      >
        <div className="relative aspect-[16/10] overflow-hidden">
          {img ? (
            <img
              src={img}
              alt={project.title}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          ) : (
            <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105">
              <CoverArt seed={project.title} label={project.category} variant={coverTone} />
            </div>
          )}
          {isVideo && (
            <span className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[var(--color-ink)]">
              <FiPlay className="ml-0.5" />
            </span>
          )}
        </div>

        <div className={`flex flex-col gap-3 p-5 ${tone === "ink" ? "surface-ink" : "surface-cream"}`}>
          <div className="flex items-center justify-between gap-3">
            <span className="eyebrow text-accent">{project.category}</span>
            {project.publishedDate && <span className="font-mono text-xs opacity-50">{project.publishedDate}</span>}
          </div>
          <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold leading-snug">
            {project.title}
          </h3>
          <p className="text-sm leading-relaxed opacity-65 line-clamp-2">{project.description}</p>

          <div className="mt-1 flex flex-wrap items-center gap-2">
            {(project.tags || []).slice(0, 3).map((t) => (
              <span key={t} className="rounded-full border border-current/15 px-2.5 py-0.5 text-[11px] opacity-60">
                {t}
              </span>
            ))}
          </div>

          <span className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-accent">
            View Project
            <FiArrowUpRight className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </Link>
    </motion.div>
  );
}
