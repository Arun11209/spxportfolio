import { motion } from "framer-motion";
import { FiPlay } from "react-icons/fi";
import CoverArt from "@/components/ui/CoverArt";

const RATIO = { "16:9": "aspect-video", "9:16": "aspect-[9/16]", "1:1": "aspect-square" };

// A single video tile. Cover preserves the video's real aspect ratio so
// 9:16 reels, 16:9 and 1:1 all read correctly in the same grid. Clicking
// opens the lightbox via onOpen (no inline autoplay).
export default function VideoCard({ video, onOpen, index = 0, tone = "ink" }) {
  const ratio = RATIO[video.aspectRatio] || RATIO["16:9"];

  return (
    <motion.button
      type="button"
      onClick={() => onOpen(video)}
      data-cursor="view"
      aria-label={`Play ${video.title}`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.06 }}
      className={`group block overflow-hidden rounded-2xl border text-left transition-colors ${
        tone === "ink" ? "border-[var(--line-on-ink)] hover:border-[var(--color-accent)]" : "border-[var(--line-on-cream)] hover:border-[var(--color-accent)]"
      }`}
    >
      <div className={`relative overflow-hidden ${ratio}`}>
        {video.thumbnail ? (
          <img src={video.thumbnail} alt={video.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
        ) : (
          <div className="h-full w-full transition-transform duration-700 group-hover:scale-105">
            <CoverArt seed={video.title} label={video.category} variant="ink" />
          </div>
        )}
        <span className="absolute inset-0 flex items-center justify-center bg-black/15 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/95 text-[var(--color-ink)]">
            <FiPlay className="ml-0.5 text-xl" />
          </span>
        </span>
        <span className="absolute right-3 top-3 rounded-full bg-black/55 px-2 py-0.5 font-mono text-[10px] text-white">
          {video.aspectRatio}
        </span>
      </div>
      <div className={`flex flex-col gap-1.5 p-4 ${tone === "ink" ? "surface-ink" : "surface-cream"}`}>
        <div className="flex items-center justify-between gap-2">
          <span className="eyebrow text-accent">{video.category}</span>
          <span className="font-mono text-[11px] opacity-50">{video.platform}</span>
        </div>
        <h3 className="font-[family-name:var(--font-display)] text-base font-semibold leading-snug">{video.title}</h3>
        {video.description && <p className="text-sm leading-relaxed opacity-60 line-clamp-2">{video.description}</p>}
      </div>
    </motion.button>
  );
}
