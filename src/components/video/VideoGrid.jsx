import VideoCard from "./VideoCard";

// Responsive video gallery. Uses a masonry-style column layout so mixed
// 9:16 / 16:9 / 1:1 tiles pack naturally without being cropped.
export default function VideoGrid({ videos, onOpen, tone = "ink" }) {
  if (!videos.length) {
    return (
      <div className="rounded-2xl border border-current/15 p-12 text-center text-current/55">
        No videos in this category yet.
      </div>
    );
  }
  return (
    <div className="columns-1 gap-6 sm:columns-2 lg:columns-3 [&>*]:mb-6 [&>*]:break-inside-avoid">
      {videos.map((v, i) => (
        <VideoCard key={v.id} video={v} onOpen={onOpen} index={i} tone={tone} />
      ))}
    </div>
  );
}
