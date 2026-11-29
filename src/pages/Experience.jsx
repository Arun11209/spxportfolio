import { Helmet } from "react-helmet-async";
import { FiAward } from "react-icons/fi";
import PageTransition from "@/components/layout/PageTransition";
import { useSetNavTone } from "@/context/NavTheme";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import ExperienceTimeline from "@/components/experience/ExperienceTimeline";
import { experience, extraCurricular } from "@/data/experience";

export default function Experience() {
  useSetNavTone("cream");
  return (
    <PageTransition>
      <Helmet>
        <title>Experience — Arun Gupta | Web & Digital Marketing</title>
        <meta name="description" content="Professional experience of Arun Gupta — Web Development & Digital Marketing Associate at TIRI Systems and Web Development Intern at Webninjaz Technology." />
        <link rel="canonical" href="https://arunspx007portfolio.netlify.app/experience" />
      </Helmet>

      <div className="surface-cream min-h-screen pt-32">
        <section className="container-page">
          <Reveal><span className="eyebrow text-accent">Experience</span></Reveal>
          <Reveal delay={0.08}>
            <h1 className="display-xl mt-4 text-5xl sm:text-6xl md:text-7xl">Where I've worked.</h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 max-w-2xl text-lg text-current/65">
              Two roles at the intersection of web development and digital marketing — building and optimising websites, then driving the SEO, content and campaigns that bring people to them.
            </p>
          </Reveal>
        </section>

        <section className="container-page py-16">
          <ExperienceTimeline items={experience} />
        </section>

        <section className="container-page pb-24">
          <SectionHeading eyebrow="Beyond Work" title="Extra-Curricular" align="left" />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {extraCurricular.map((e) => (
              <Reveal key={e}>
                <div className="flex items-start gap-3 rounded-2xl border border-[var(--line-on-cream)] p-6">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--color-accent)]/10 text-[var(--color-accent)]">
                    <FiAward />
                  </span>
                  <p className="leading-relaxed text-current/80">{e}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
