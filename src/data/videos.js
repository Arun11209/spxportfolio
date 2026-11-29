// Video portfolio data. Add a video by appending an object below — the
// components handle any aspect ratio and any number of entries, so you can
// grow this to 20–50 videos without touching the component code.
//
// Fields: id, title, category, platform, aspectRatio ("9:16" | "16:9" | "1:1"),
//   type ("file" | "youtube"), videoUrl (mp4 path or YouTube ID), thumbnail
//   (optional — generated CoverArt used if omitted), description, featured, tags[]
//
//  --- TEMPLATE for a new video (copy, uncomment, fill in) ---
//  {
//    id: "video-002",
//    title: "Instagram Reel — New Launch",
//    category: "Instagram Reels",
//    platform: "Instagram",
//    aspectRatio: "9:16",
//    type: "file",                    // or "youtube"
//    videoUrl: "/assets/videos/my-reel.mp4", // or a YouTube video ID
//    thumbnail: "/assets/covers/my-reel.jpg", // optional
//    description: "Short concept + execution note.",
//    featured: false,
//    tags: ["Reel", "Launch"],
//  },

export const videoCategories = [
  "All",
  "Brand Campaigns",
  "Product Videos",
  "Instagram Reels",
  "Promotional Videos",
  "Corporate Videos",
  "Educational Content",
  "Creative Experiments",
];

export const videos = [
  {
    id: "video-001",
    title: "TIRI Systems — Product Brand Film",
    category: "Product Videos",
    platform: "Instagram / Website",
    aspectRatio: "16:9",
    type: "file",
    videoUrl: "/assets/videos/tiri-brand-film.mp4",
    thumbnail: null,
    description:
      "Product brand film produced for TIRI Systems — concept, creative direction and edit kept tight and on-brand, preserving the original product identity.",
    featured: true,
    tags: ["Branding", "Product Video", "Creative Strategy"],
  },
];

export const featuredVideo = videos.find((v) => v.featured) || videos[0] || null;
