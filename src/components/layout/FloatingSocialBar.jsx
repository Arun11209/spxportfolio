import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { profile } from "@/data/profile";

const links = [
  { href: profile.linkedin, icon: FiLinkedin, label: "LinkedIn" },
  { href: profile.github, icon: FiGithub, label: "GitHub" },
  { href: `mailto:${profile.email}`, icon: FiMail, label: "Email" },
];

export default function FloatingSocialBar() {
  return (
    <div className="fixed bottom-0 left-6 z-30 hidden flex-col items-center gap-5 lg:flex xl:left-8">
      <div className="flex flex-col items-center gap-5 pb-6">
        {links.map(({ href, icon: Icon, label }) => (
          <a
            key={label}
            href={href}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel="noopener noreferrer"
            data-cursor="link"
            aria-label={label}
            className="text-current/45 transition-all duration-300 hover:-translate-y-1 hover:text-[var(--color-accent)]"
          >
            <Icon className="text-lg" />
          </a>
        ))}
      </div>
      <span className="h-24 w-px bg-current/25" />
    </div>
  );
}
