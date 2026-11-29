import { Link } from "react-router-dom";
import { FiGithub, FiLinkedin, FiMail, FiPhone, FiMapPin, FiDownload, FiArrowUpRight } from "react-icons/fi";
import { profile } from "@/data/profile";
import Reveal from "@/components/ui/Reveal";

const NAV_LINKS = [
  { to: "/work", label: "Work" },
  { to: "/case-studies", label: "Case Studies" },
  { to: "/about", label: "About" },
  { to: "/experience", label: "Experience" },
  { to: "/contact", label: "Contact" },
];

const SOCIALS = [
  { href: profile.linkedin, icon: FiLinkedin, label: "LinkedIn" },
  { href: profile.github, icon: FiGithub, label: "GitHub" },
  { href: `mailto:${profile.email}`, icon: FiMail, label: "Email" },
];

export default function Footer() {
  return (
    <footer className="surface-ink relative">
      <div className="container-page pt-20 pb-8">
        <Reveal className="grid grid-cols-1 gap-12 md:grid-cols-[1.4fr_1fr_1.1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--color-accent)] font-[family-name:var(--font-display)] text-sm font-bold text-white">
                {profile.initials}
              </span>
              <span className="font-[family-name:var(--font-display)] text-lg font-semibold">Arun Gupta</span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-current/60">{profile.summary}</p>
            <a
              href={profile.resumeUrl}
              download={profile.resumeFileName}
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-current/25 px-4 py-2 text-sm transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
            >
              <FiDownload /> Download Resume
            </a>
            <p className="eyebrow mt-6 text-current/40">{profile.footerLine}</p>
          </div>

          <div>
            <h3 className="eyebrow mb-5 text-current/50">Navigate</h3>
            <ul className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} data-cursor="link" className="text-sm text-current/65 transition-colors hover:text-[var(--color-accent)]">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="eyebrow mb-5 text-current/50">Get in Touch</h3>
            <ul className="flex flex-col gap-3 text-sm text-current/65">
              <li className="flex items-center gap-2.5">
                <FiMail className="shrink-0 text-current/40" />
                <a href={`mailto:${profile.email}`} data-cursor="link" className="hover:text-[var(--color-accent)]">{profile.email}</a>
              </li>
              <li className="flex items-center gap-2.5">
                <FiPhone className="shrink-0 text-current/40" />
                <a href={`tel:${profile.phone}`} data-cursor="link" className="hover:text-[var(--color-accent)]">{profile.phone}</a>
              </li>
              <li className="flex items-center gap-2.5">
                <FiMapPin className="shrink-0 text-current/40" />
                {profile.location}
              </li>
            </ul>

            <div className="mt-6 flex items-center gap-3">
              {SOCIALS.map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  data-cursor="link"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-current/20 text-current/70 transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
                >
                  <Icon className="text-sm" />
                </a>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-current/12 pt-6 text-xs text-current/45 sm:flex-row">
          <span>© {new Date().getFullYear()} Arun Gupta. All rights reserved.</span>
          <Link to="/contact" data-cursor="link" className="inline-flex items-center gap-1 hover:text-[var(--color-accent)]">
            Let's work together <FiArrowUpRight />
          </Link>
        </div>
      </div>
    </footer>
  );
}
