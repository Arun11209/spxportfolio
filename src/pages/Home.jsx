import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiArrowRight, FiArrowUpRight, FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import PageTransition from "@/components/layout/PageTransition";
import { useSetNavTone } from "@/context/NavTheme";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import ResumeButton from "@/components/ui/ResumeButton";
import Marquee from "@/components/ui/Marquee";
import ProjectCard from "@/components/projects/ProjectCard";
import FeaturedVideo from "@/components/video/FeaturedVideo";
import VideoLightbox from "@/components/video/VideoLightbox";
import { profile, expertise } from "@/data/profile";
import { featuredProjects } from "@/data/projects";
import { featuredVideo } from "@/data/videos";
import { techMarquee } from "@/data/skills";
import { experience } from "@/data/experience";

export default function Home() {
  useSetNavTone("ink");
  const [activeVideo, setActiveVideo] = useState(null);

  return (
    <PageTransition>
      <Helmet>
        <title>Arun Gupta | Digital Marketing & Brand Growth Professional</title>
        <meta name="description" content="Arun Gupta — Digital Marketing, SEO, Social Media & Brand Growth professional who combines marketing strategy with hands-on website development." />
        <link rel="canonical" href="https://arunspx007portfolio.netlify.app/" />
      </Helmet>

      {/* ---------------- HERO (off-black) ---------------- */}
      <section className="surface-ink relative overflow-hidden">
        <div className="grain" />
        {/* decorative geometry */}
        <div className="pointer-events-none absolute right-[-10%] top-[12%] h-[48vw] max-h-[560px] w-[48vw] max-w-[560px] rounded-full bg-[var(--color-accent)] opacity-20 blur-[120px]" />
        <div className="pointer-events-none absolute left-[55%] top-[20%] hidden h-64 w-64 rounded-full border border-[var(--line-on-ink)] md:block" />

        <div className="container-page relative flex min-h-[92vh] flex-col justify-center pt-28 pb-16">
          <Reveal direction="fade">
            <span className="eyebrow text-accent">{profile.name} — {profile.role}</span>
          </Reveal>

          <h1 className="mt-6 display-xl text-[15vw] leading-[0.92] sm:text-7xl md:text-8xl lg:text-[7.5rem]">
            {profile.heroLines.map((line, i) => (
              <motion.span
                key={line}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="block"
              >
                {i === 2 ? <span className="text-accent">{line}</span> : line}
              </motion.span>
            ))}
          </h1>

          <Reveal delay={0.5} className="mt-8 max-w-xl">
            <p className="text-lg leading-relaxed text-current/70">{profile.heroSupport}</p>
          </Reveal>

          <Reveal delay={0.6} className="mt-10 flex flex-wrap items-center gap-4">
            <Button as={Link} to="/work" variant="accent" icon={<FiArrowRight />}>Explore My Work</Button>
            <ResumeButton variant="outline" />
          </Reveal>

          <Reveal delay={0.7} className="mt-12 flex items-center gap-5">
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" data-cursor="link" className="text-current/50 transition-colors hover:text-[var(--color-accent)]"><FiLinkedin className="text-xl" /></a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" data-cursor="link" className="text-current/50 transition-colors hover:text-[var(--color-accent)]"><FiGithub className="text-xl" /></a>
            <a href={`mailto:${profile.email}`} aria-label="Email" data-cursor="link" className="text-current/50 transition-colors hover:text-[var(--color-accent)]"><FiMail className="text-xl" /></a>
          </Reveal>
        </div>
      </section>

      {/* ---------------- INTRO + EXPERTISE (cream) ---------------- */}
      <section className="surface-cream">
        <div className="container-page py-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <span className="eyebrow text-accent">Introduction</span>
              <Reveal delay={0.05}>
                <p className="mt-6 font-[family-name:var(--font-display)] text-2xl font-medium leading-snug md:text-3xl">
                  I help brands become easier to find, nicer to use and clearer to understand — joining up marketing and the website behind it.
                </p>
              </Reveal>
              <Reveal delay={0.12}>
                <p className="mt-6 max-w-xl leading-relaxed text-current/70">{profile.shortBio}</p>
              </Reveal>
            </div>
            <Reveal delay={0.15}>
              <h3 className="eyebrow mb-5 text-current/50">Core Expertise</h3>
              <div className="flex flex-wrap gap-2.5">
                {expertise.map((e) => (
                  <span key={e} className="rounded-full border border-[var(--line-on-cream)] px-3.5 py-2 text-sm transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]">{e}</span>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------------- FEATURED WORK (cream) ---------------- */}
      <section className="surface-cream border-t border-[var(--line-on-cream)]">
        <div className="container-page py-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading eyebrow="Selected Work" title="Featured Projects" align="left" />
            <Link to="/work" data-cursor="link" className="mb-16 inline-flex items-center gap-1 text-sm font-medium text-accent">View all work <FiArrowUpRight /></Link>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {featuredProjects.map((p, i) => (
              <ProjectCard key={p.id} project={p} tone="cream" index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- VIDEO (off-black) ---------------- */}
      {featuredVideo && (
        <section className="surface-ink">
          <div className="container-page py-24">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <SectionHeading eyebrow="Video & Reels" title="Selected Video Work" align="left" />
              <Link to="/work" data-cursor="link" className="mb-16 inline-flex items-center gap-1 text-sm font-medium text-accent">Full video portfolio <FiArrowUpRight /></Link>
            </div>
            <FeaturedVideo video={featuredVideo} onOpen={setActiveVideo} />
          </div>
        </section>
      )}

      {/* ---------------- EXPERIENCE PREVIEW (cream) ---------------- */}
      <section className="surface-cream">
        <div className="container-page py-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading eyebrow="Career" title="Professional Experience" align="left" />
            <Link to="/experience" data-cursor="link" className="mb-16 inline-flex items-center gap-1 text-sm font-medium text-accent">Full timeline <FiArrowUpRight /></Link>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {experience.map((role, i) => (
              <Reveal key={role.id} delay={(i % 2) * 0.08}>
                <div className="h-full rounded-2xl border border-[var(--line-on-cream)] p-7">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-accent">{role.period}</span>
                    {role.current && <span className="rounded-full bg-[var(--color-accent)] px-2.5 py-0.5 text-[11px] text-white">Present</span>}
                  </div>
                  <h3 className="mt-2 font-[family-name:var(--font-display)] text-xl font-semibold">{role.role}</h3>
                  <p className="mt-1 text-current/60">{role.org}</p>
                  <p className="mt-4 leading-relaxed text-current/70">{role.summary}</p>
                  {role.relatedWork?.[0] && (
                    <Link to={role.relatedWork[0].to} data-cursor="link" className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-accent">
                      View {role.org.split(" ")[0]} work <FiArrowUpRight />
                    </Link>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- TOOLSET MARQUEE (off-black band) ---------------- */}
      <section className="surface-ink border-y border-[var(--line-on-ink)]">
        <div className="py-10">
          <Marquee items={techMarquee} />
        </div>
      </section>

      {/* ---------------- CONTACT CTA (off-black) ---------------- */}
      <section className="surface-ink">
        <div className="container-page py-28 text-center">
          <Reveal><span className="eyebrow text-accent">Let's work together</span></Reveal>
          <Reveal delay={0.08}>
            <h2 className="mx-auto mt-6 max-w-3xl display-xl text-4xl sm:text-5xl md:text-6xl">
              Looking for someone to grow your brand online?
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mx-auto mt-6 max-w-xl text-lg text-current/65">
              I'm open to digital marketing, social media and brand growth roles — and happy to talk through what your brand needs next.
            </p>
          </Reveal>
          <Reveal delay={0.24} className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Button as={Link} to="/contact" variant="accent" icon={<FiArrowRight />}>Get in Touch</Button>
            <ResumeButton variant="outline" />
          </Reveal>
        </div>
      </section>

      <VideoLightbox video={activeVideo} onClose={() => setActiveVideo(null)} />
    </PageTransition>
  );
}
