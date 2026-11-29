import { useParams, Link, Navigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { FiArrowLeft, FiArrowUpRight, FiExternalLink } from "react-icons/fi";
import PageTransition from "@/components/layout/PageTransition";
import { useSetNavTone } from "@/context/NavTheme";
import Reveal from "@/components/ui/Reveal";
import CoverArt from "@/components/ui/CoverArt";
import VideoPlayer from "@/components/video/VideoPlayer";
import { getProjectBySlug, projects } from "@/data/projects";

function Block({ label, children }) {
  if (!children) return null;
  return (
    <div className="border-t border-[var(--line-on-cream)] py-8">
      <h2 className="eyebrow mb-4 text-accent">{label}</h2>
      <div className="text-lg leading-relaxed text-current/80">{children}</div>
    </div>
  );
}

export default function ProjectDetail() {
  useSetNavTone("cream");
  const { slug } = useParams();
  const project = getProjectBySlug(slug);
  if (!project) return <Navigate to="/work" replace />;

  const related = projects.filter((p) => p.slug !== project.slug).slice(0, 3);
  const cover = project.coverImage || project.thumbnail;

  return (
    <PageTransition>
      <Helmet>
        <title>{`${project.title} — Arun Gupta`}</title>
        <meta name="description" content={project.description} />
        <link rel="canonical" href={`https://arunspx007portfolio.netlify.app/work/${project.slug}`} />
      </Helmet>

      <div className="surface-cream min-h-screen pt-28">
        <article className="container-page pb-20">
          {/* Breadcrumbs */}
          <nav className="mb-8 flex items-center gap-2 font-mono text-xs text-current/50">
            <Link to="/" className="hover:text-[var(--color-accent)]">Home</Link><span>/</span>
            <Link to="/work" className="hover:text-[var(--color-accent)]">Work</Link><span>/</span>
            <span className="text-current/80">{project.title}</span>
          </nav>

          <Reveal><span className="eyebrow text-accent">{project.category}</span></Reveal>
          <Reveal delay={0.06}>
            <h1 className="display-xl mt-4 max-w-4xl text-4xl sm:text-5xl md:text-6xl">{project.title}</h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-6 max-w-2xl text-lg text-current/70">{project.description}</p>
          </Reveal>

          {/* Media */}
          <Reveal delay={0.16} className="mt-10">
            {project.videoUrl ? (
              <VideoPlayer video={{ ...project, type: project.type || "file" }} className="border border-[var(--line-on-cream)]" />
            ) : (
              <div className="aspect-[16/9] overflow-hidden rounded-2xl border border-[var(--line-on-cream)]">
                {cover ? <img src={cover} alt={project.title} className="h-full w-full object-cover" /> : <CoverArt seed={project.title} label={project.category} variant="ink" />}
              </div>
            )}
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-[2fr_1fr]">
            <div>
              <Block label="Objective">{project.objective}</Block>
              <Block label="Strategy">{project.strategy}</Block>
              <Block label="Execution">{project.execution}</Block>
              {project.deliverables?.length > 0 && (
                <div className="border-t border-[var(--line-on-cream)] py-8">
                  <h2 className="eyebrow mb-4 text-accent">Deliverables</h2>
                  <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {project.deliverables.map((d) => (
                      <li key={d} className="flex items-start gap-2.5 text-current/80">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent)]" />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {project.galleryImages?.length > 0 && (
                <div className="border-t border-[var(--line-on-cream)] py-8">
                  <h2 className="eyebrow mb-4 text-accent">Gallery</h2>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {project.galleryImages.map((g, i) => (
                      <img key={i} src={g} alt={`${project.title} ${i + 1}`} loading="lazy" className="w-full rounded-xl border border-[var(--line-on-cream)]" />
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Meta sidebar */}
            <aside className="h-max lg:sticky lg:top-28">
              <div className="rounded-2xl border border-[var(--line-on-cream)] p-6">
                {project.tools?.length > 0 && (
                  <div className="mb-6">
                    <h3 className="eyebrow mb-3 text-current/50">Tools</h3>
                    <div className="flex flex-wrap gap-2">
                      {project.tools.map((t) => <span key={t} className="rounded-full border border-current/15 px-3 py-1 text-xs">{t}</span>)}
                    </div>
                  </div>
                )}
                {project.platforms?.length > 0 && (
                  <div className="mb-6">
                    <h3 className="eyebrow mb-3 text-current/50">Platforms</h3>
                    <div className="flex flex-wrap gap-2">
                      {project.platforms.map((t) => <span key={t} className="rounded-full border border-current/15 px-3 py-1 text-xs">{t}</span>)}
                    </div>
                  </div>
                )}
                {project.publishedDate && (
                  <div className="mb-6">
                    <h3 className="eyebrow mb-2 text-current/50">Year</h3>
                    <p className="font-mono text-sm">{project.publishedDate}</p>
                  </div>
                )}
                {project.liveUrl && (
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-medium text-accent">
                    Visit live <FiExternalLink />
                  </a>
                )}
              </div>
            </aside>
          </div>

          {/* Related */}
          {related.length > 0 && (
            <div className="mt-16 border-t border-[var(--line-on-cream)] pt-10">
              <div className="mb-6 flex items-center justify-between">
                <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold">More work</h2>
                <Link to="/work" className="inline-flex items-center gap-1 text-sm text-accent">All work <FiArrowUpRight /></Link>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {related.map((r) => (
                  <Link key={r.id} to={`/work/${r.slug}`} data-cursor="link" className="group rounded-xl border border-[var(--line-on-cream)] p-5 transition-colors hover:border-[var(--color-accent)]">
                    <span className="eyebrow text-accent">{r.category}</span>
                    <p className="mt-2 font-[family-name:var(--font-display)] font-medium group-hover:text-[var(--color-accent)]">{r.title}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="mt-12">
            <Link to="/work" className="inline-flex items-center gap-2 text-sm font-medium hover:text-[var(--color-accent)]">
              <FiArrowLeft /> Back to all work
            </Link>
          </div>
        </article>
      </div>
    </PageTransition>
  );
}
