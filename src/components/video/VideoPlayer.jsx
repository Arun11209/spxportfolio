import { useState } from "react";
import { FiPlay } from "react-icons/fi";
import CoverArt from "@/components/ui/CoverArt";

const RATIO = { "16:9": "aspect-video", "9:16": "aspect-[9/16]", "1:1": "aspect-square" };

/**
 * Responsive, lazy video player. Shows a thumbnail (supplied image or
 * generated CoverArt) with a play button; only loads the actual <video> /
 * YouTube iframe after the user clicks — so no video loads until requested
 * and sound never autoplays.
 */
export default function VideoPlayer({ video, autoFocusPlay = false, className = "" }) {
  const [playing, setPlaying] = useState(autoFocusPlay);
  const ratio = RATIO[video.aspectRatio] || RATIO["16:9"];
  const isYouTube = video.type === "youtube";

  return (
    <div className={`relative overflow-hidden rounded-2xl bg-[var(--color-ink)] ${ratio} ${className}`}>
      {!playing ? (
        <button
          onClick={() => setPlaying(true)}
          data-cursor="view"
          aria-label={`Play ${video.title}`}
          className="group absolute inset-0 h-full w-full"
        >
          {video.thumbnail ? (
            <img src={video.thumbnail} alt={video.title} loading="lazy" className="h-full w-full object-cover" />
          ) : (
            <CoverArt seed={video.title} label={video.category} variant="ink" />
          )}
          <span className="absolute inset-0 flex items-center justify-center bg-black/25 transition-colors group-hover:bg-black/35">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/95 text-[var(--color-ink)] transition-transform duration-300 group-hover:scale-110">
              <FiPlay className="ml-1 text-2xl" />
            </span>
          </span>
        </button>
      ) : isYouTube ? (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${video.videoUrl}?autoplay=1&rel=0`}
          title={video.title}
          allow="accelerated-sensors; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          loading="lazy"
        />
      ) : (
        <video
          className="absolute inset-0 h-full w-full bg-black"
          src={video.videoUrl}
          poster={video.thumbnail || undefined}
          controls
          autoPlay
          playsInline
          preload="metadata"
        />
      )}
    </div>
  );
}
