import { FiPlay } from "react-icons/fi";
import CoverArt from "@/components/ui/CoverArt";
import Badge from "@/components/ui/Badge";

// Large hero treatment for one standout video. Clicking opens the lightbox.
export default function FeaturedVideo({ video, onOpen }) {
  if (!video) return null;
  return (
    <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.4fr_1fr]">
      <button
        onClick={() => onOpen(video)}
        data-cursor="view"
        aria-label={`Play ${video.title}`}
        className="group relative aspect-video overflow-hidden rounded-2xl border border-[var(--line-on-ink)]"
      >
        {video.thumbnail ? (
          <img src={video.thumbnail} alt={video.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
        ) : (
          <div className="h-full w-full transition-transform duration-700 group-hover:scale-105">
            <CoverArt seed={video.title} label={video.category} variant="ink" />
          </div>
        )}
        <span className="absolute inset-0 flex items-center justify-center bg-black/25 transition-colors group-hover:bg-black/35">
          <span className="flex h-20 w-20 items-center justify-center rounded-full bg-white/95 text-[var(--color-ink)] transition-transform duration-300 group-hover:scale-110">
            <FiPlay className="ml-1 text-3xl" />
          </span>
        </span>
      </button>

      <div>
        <Badge tone="accent">Featured</Badge>
        <h3 className="mt-4 font-[family-name:var(--font-display)] text-2xl font-semibold md:text-3xl">{video.title}</h3>
        <p className="mt-3 leading-relaxed text-current/70">{video.description}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {(video.tags || []).map((t) => (
            <span key={t} className="rounded-full border border-current/20 px-3 py-1 text-xs opacity-70">{t}</span>
          ))}
        </div>
        <p className="mt-5 font-mono text-xs opacity-50">{video.platform} · {video.aspectRatio}</p>
      </div>
    </div>
  );
}
