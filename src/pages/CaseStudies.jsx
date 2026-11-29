import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";
import PageTransition from "@/components/layout/PageTransition";
import { useSetNavTone } from "@/context/NavTheme";
import Reveal from "@/components/ui/Reveal";
import CoverArt from "@/components/ui/CoverArt";
import { caseStudies } from "@/data/caseStudies";

export default function CaseStudies() {
  useSetNavTone("cream");
  return (
    <PageTransition>
      <Helmet>
        <title>Case Studies — Arun Gupta | Strategy & Execution</title>
        <meta name="description" content="Editorial case studies on Arun Gupta's digital marketing, SEO and brand work — context, strategy, execution and learnings." />
        <link rel="canonical" href="https://arunspx007portfolio.netlify.app/case-studies" />
      </Helmet>

      <div className="surface-cream min-h-screen pt-32">
        <section className="container-page">
          <Reveal><span className="eyebrow text-accent">Case Studies</span></Reveal>
          <Reveal delay={0.08}>
            <h1 className="display-xl mt-4 text-5xl sm:text-6xl md:text-7xl">The thinking,<br />end to end.</h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 max-w-2xl text-lg text-current/65">
              A closer read on selected work — the business context, the strategy, how it was executed, and what I took from it. Written as reports, not highlight reels.
            </p>
          </Reveal>
        </section>

        <section className="container-page py-16">
          <div className="flex flex-col gap-6">
            {caseStudies.map((cs, i) => (
              <motion.div
                key={cs.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: (i % 3) * 0.06 }}
              >
                <Link
                  to={`/case-studies/${cs.slug}`}
                  data-cursor="view"
                  className="group grid grid-cols-1 overflow-hidden rounded-2xl border border-[var(--line-on-cream)] transition-colors hover:border-[var(--color-accent)] md:grid-cols-[1fr_1.3fr]"
                >
                  <div className="aspect-[16/10] overflow-hidden md:aspect-auto">
                    <div className="h-full w-full transition-transform duration-700 group-hover:scale-105">
                      <CoverArt seed={cs.title} label={cs.category} variant={i % 2 === 0 ? "ink" : "cream"} />
                    </div>
                  </div>
                  <div className="flex flex-col justify-center gap-4 p-8 md:p-10">
                    <div className="flex items-center gap-3">
                      <span className="eyebrow text-accent">{cs.category}</span>
                      <span className="font-mono text-xs opacity-50">{cs.year}</span>
                    </div>
                    <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold leading-snug md:text-3xl">{cs.title}</h2>
                    <p className="leading-relaxed text-current/70">{cs.summary}</p>
                    <span className="mt-1 inline-flex items-center gap-1 text-sm font-medium text-accent">
                      Read case study <FiArrowUpRight className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
