import { useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";
import PageTransition from "@/components/layout/PageTransition";
import { useSetNavTone } from "@/context/NavTheme";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import ProjectGrid from "@/components/projects/ProjectGrid";
import ProjectCategoryFilter from "@/components/projects/ProjectCategoryFilter";
import FeaturedVideo from "@/components/video/FeaturedVideo";
import VideoGrid from "@/components/video/VideoGrid";
import VideoLightbox from "@/components/video/VideoLightbox";
import { projects, projectCategories } from "@/data/projects";
import { videos, videoCategories, featuredVideo } from "@/data/videos";

export default function Work() {
  useSetNavTone("ink");
  const [cat, setCat] = useState("All Work");
  const [vCat, setVCat] = useState("All");
  const [active, setActive] = useState(null);

  const filtered = useMemo(
    () => (cat === "All Work" ? projects : projects.filter((p) => p.category === cat)),
    [cat]
  );
  const filteredVideos = useMemo(
    () => (vCat === "All" ? videos : videos.filter((v) => v.category === vCat)),
    [vCat]
  );

  return (
    <PageTransition>
      <Helmet>
        <title>Work — Arun Gupta | Marketing, Web & Video Portfolio</title>
        <meta name="description" content="Selected work by Arun Gupta across digital marketing, SEO & content, social campaigns, website development and video." />
        <link rel="canonical" href="https://arunspx007portfolio.netlify.app/work" />
      </Helmet>

      <div className="surface-ink min-h-screen">
        <section className="relative overflow-hidden pt-32 pb-16">
          <div className="grain" />
          <div className="container-page relative">
            <Reveal><span className="eyebrow text-accent">Portfolio</span></Reveal>
            <Reveal delay={0.08}>
              <h1 className="display-xl mt-4 text-5xl sm:text-6xl md:text-7xl">Selected Work</h1>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-6 max-w-2xl text-lg text-current/65">
                Marketing, SEO, content, websites and video — filterable by discipline. Each piece opens into its own detail page with the objective, strategy and execution behind it.
              </p>
            </Reveal>
          </div>
        </section>

        <section className="container-page pb-24">
          <div className="mb-10">
            <ProjectCategoryFilter categories={projectCategories} active={cat} onChange={setCat} />
          </div>
          <ProjectGrid projects={filtered} tone="ink" />
        </section>

        {/* Video portfolio */}
        <section className="border-t border-[var(--line-on-ink)] py-20">
          <div className="container-page">
            <SectionHeading
              eyebrow="Video & Reels"
              title="Video Portfolio"
              description="Social videos, product and brand films. Click any tile to play it in the lightbox — nothing autoplays with sound."
              align="left"
            />
            <div className="mb-14">
              <FeaturedVideo video={featuredVideo} onOpen={setActive} />
            </div>
            <div className="mb-8">
              <ProjectCategoryFilter categories={videoCategories} active={vCat} onChange={setVCat} layoutId="video-filter" />
            </div>
            <VideoGrid videos={filteredVideos} onOpen={setActive} tone="ink" />
          </div>
        </section>
      </div>

      <VideoLightbox video={active} onClose={() => setActive(null)} />
    </PageTransition>
  );
}
