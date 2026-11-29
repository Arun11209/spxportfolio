import { Helmet } from "react-helmet-async";
import { FiMail, FiPhone, FiMapPin, FiGithub, FiLinkedin } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { whatsappChatLink } from "@/lib/whatsapp";
import PageTransition from "@/components/layout/PageTransition";
import { useSetNavTone } from "@/context/NavTheme";
import Reveal from "@/components/ui/Reveal";
import ContactForm from "@/components/contact/ContactForm";
import { profile } from "@/data/profile";

const DETAILS = [
  { icon: FiMail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { icon: FaWhatsapp, label: "WhatsApp", value: profile.phone, href: whatsappChatLink },
  { icon: FiPhone, label: "Phone", value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}` },
  { icon: FiLinkedin, label: "LinkedIn", value: "in/arungupta258", href: profile.linkedin },
  { icon: FiGithub, label: "GitHub", value: profile.githubUsername, href: profile.github },
  { icon: FiMapPin, label: "Location", value: profile.location, href: null },
];

export default function Contact() {
  useSetNavTone("ink");
  return (
    <PageTransition>
      <Helmet>
        <title>Contact — Arun Gupta</title>
        <meta name="description" content="Get in touch with Arun Gupta about digital marketing, social media and brand growth roles or projects." />
        <link rel="canonical" href="https://arunspx007portfolio.netlify.app/contact" />
      </Helmet>

      <div className="surface-ink min-h-screen pt-32">
        <section className="container-page pb-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
            {/* Left */}
            <div>
              <Reveal><span className="eyebrow text-accent">Contact</span></Reveal>
              <Reveal delay={0.08}>
                <h1 className="display-xl mt-4 text-4xl sm:text-5xl md:text-6xl">
                  Have a project or opportunity in mind?
                </h1>
              </Reveal>
              <Reveal delay={0.16}>
                <p className="mt-6 max-w-md text-lg text-current/65">
                  Let's connect and explore how digital strategy, creative execution and technology can create meaningful results.
                </p>
              </Reveal>

              <Reveal delay={0.22}>
                <ul className="mt-10 flex flex-col gap-4">
                  {DETAILS.map(({ icon: Icon, label, value, href }) => (
                    <li key={label} className="flex items-center gap-4">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--line-on-ink)] text-current/70">
                        <Icon />
                      </span>
                      <div>
                        <p className="eyebrow text-current/45">{label}</p>
                        {href ? (
                          <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" data-cursor="link" className="text-current/90 transition-colors hover:text-[var(--color-accent)]">
                            {value}
                          </a>
                        ) : (
                          <p className="text-current/90">{value}</p>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>

            {/* Right — form */}
            <Reveal delay={0.2}>
              <div className="rounded-3xl border border-[var(--line-on-ink)] p-6 sm:p-8">
                <ContactForm />
              </div>
            </Reveal>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
