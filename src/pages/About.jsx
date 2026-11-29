import { Helmet } from "react-helmet-async";
import PageTransition from "@/components/layout/PageTransition";
import { useSetNavTone } from "@/context/NavTheme";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import ResumeButton from "@/components/ui/ResumeButton";
import { Icon } from "@/lib/iconMap";
import { profile, expertise } from "@/data/profile";
import { skillGroups, certifications, nonTechnicalSkills } from "@/data/skills";
import { education } from "@/data/experience";

export default function About() {
  useSetNavTone("cream");
  return (
    <PageTransition>
      <Helmet>
        <title>About — Arun Gupta | Digital Marketing & Web</title>
        <meta name="description" content="About Arun Gupta — digital marketing, SEO and brand growth paired with hands-on web development. Skills, education and certifications." />
        <link rel="canonical" href="https://arunspx007portfolio.netlify.app/about" />
      </Helmet>

      <div className="surface-cream min-h-screen pt-32">
        {/* Intro */}
        <section className="container-page">
          <Reveal><span className="eyebrow text-accent">About</span></Reveal>
          <Reveal delay={0.08}>
            <h1 className="display-xl mt-4 max-w-4xl text-4xl sm:text-5xl md:text-6xl">
              The thinking behind the digital execution.
            </h1>
          </Reveal>
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[1.5fr_1fr]">
            <Reveal delay={0.14}>
              <p className="text-lg leading-relaxed text-current/75">{profile.shortBio}</p>
              <p className="mt-5 leading-relaxed text-current/70">{profile.summary}</p>
              <div className="mt-8"><ResumeButton /></div>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="rounded-2xl border border-[var(--line-on-cream)] p-6">
                <h3 className="eyebrow mb-4 text-current/50">Core Expertise</h3>
                <ul className="flex flex-col gap-2.5">
                  {expertise.map((e) => (
                    <li key={e} className="flex items-start gap-2.5 text-current/80">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent)]" />
                      {e}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Skills */}
        <section className="container-page py-20">
          <SectionHeading eyebrow="Toolkit" title="Skills & Capabilities" description="Grouped by discipline — marketing and social at the front, with the web and analytics skills that back them up." align="left" />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {skillGroups.map((group, gi) => (
              <Reveal key={group.id} delay={(gi % 2) * 0.08}>
                <div className="h-full rounded-2xl border border-[var(--line-on-cream)] p-6">
                  <h3 className="mb-5 font-[family-name:var(--font-display)] text-lg font-semibold">{group.title}</h3>
                  <div className="flex flex-wrap gap-2.5">
                    {group.items.map((item) => (
                      <span key={item.name} className="inline-flex items-center gap-2 rounded-full border border-current/15 px-3.5 py-2 text-sm transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]">
                        <Icon name={item.icon} className="text-base" />
                        {item.name}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-6">
            <div className="rounded-2xl border border-[var(--line-on-cream)] p-6">
              <h3 className="eyebrow mb-4 text-current/50">Non-Technical Strengths</h3>
              <div className="flex flex-wrap gap-2.5">
                {nonTechnicalSkills.map((s) => (
                  <span key={s} className="rounded-full bg-[var(--color-ink)] px-3.5 py-2 text-sm text-[var(--color-cream)]">{s}</span>
                ))}
              </div>
            </div>
          </Reveal>
        </section>

        {/* Education + Certifications */}
        <section className="container-page pb-24">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
            <div>
              <SectionHeading eyebrow="Education" title="Academic Background" align="left" />
              <div className="flex flex-col gap-4">
                {education.map((ed) => (
                  <Reveal key={ed.id}>
                    <div className="rounded-2xl border border-[var(--line-on-cream)] p-6">
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-mono text-xs opacity-50">{ed.period}</span>
                        {ed.current && <span className="rounded-full bg-[var(--color-accent)] px-2.5 py-0.5 text-[11px] text-white">Current</span>}
                      </div>
                      <h3 className="mt-2 font-[family-name:var(--font-display)] text-lg font-semibold">{ed.title}</h3>
                      <p className="mt-1 text-sm text-current/60">{ed.org}</p>
                      <p className="mt-3 text-sm leading-relaxed text-current/70">{ed.detail}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            <div>
              <SectionHeading eyebrow="Certifications" title="Certifications" align="left" />
              <div className="flex flex-col gap-4">
                {certifications.map((c) => (
                  <Reveal key={c.title}>
                    <div className="rounded-2xl border border-[var(--line-on-cream)] p-6">
                      <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold leading-snug">{c.title}</h3>
                      <p className="mt-1 text-sm text-accent">{c.org}</p>
                      <ul className="mt-3 flex flex-col gap-2">
                        {c.points.map((p) => (
                          <li key={p} className="flex items-start gap-2.5 text-sm leading-relaxed text-current/70">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent)]" />
                            {p}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
