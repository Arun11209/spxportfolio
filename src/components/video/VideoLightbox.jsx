import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiX } from "react-icons/fi";
import VideoPlayer from "./VideoPlayer";

// Premium modal that plays a video centred on a dimmed backdrop. Closes on
// Escape, backdrop click or the X. Width adapts to the video aspect ratio.
export default function VideoLightbox({ video, onClose }) {
  useEffect(() => {
    function onKey(e) { if (e.key === "Escape") onClose(); }
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const widthClass = video?.aspectRatio === "9:16" ? "max-w-sm" : video?.aspectRatio === "1:1" ? "max-w-xl" : "max-w-4xl";

  return (
    <AnimatePresence>
      {video && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[120] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className={`relative w-full ${widthClass}`}
          >
            <button
              onClick={onClose}
              aria-label="Close video"
              className="absolute -top-11 right-0 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
            >
              <FiX className="text-lg" />
            </button>
            <VideoPlayer video={video} autoFocusPlay />
            <div className="mt-3 text-white">
              <p className="eyebrow text-[var(--color-accent-soft)]">{video.category}</p>
              <h3 className="mt-1 font-[family-name:var(--font-display)] text-lg font-semibold">{video.title}</h3>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
