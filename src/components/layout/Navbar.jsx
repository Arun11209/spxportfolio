import { useEffect, useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FiMenu, FiX, FiDownload } from "react-icons/fi";
import { profile } from "@/data/profile";
import { useNavTheme } from "@/context/NavTheme";

const NAV_LINKS = [
  { to: "/", label: "Home", end: true },
  { to: "/work", label: "Work" },
  { to: "/case-studies", label: "Case Studies" },
  { to: "/about", label: "About" },
  { to: "/experience", label: "Experience" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { tone } = useNavTheme();
  const dark = tone === "ink";

  useEffect(() => {
    function onScroll() { setScrolled(window.scrollY > 24); }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  // Colour tokens that flip with the page tone behind the bar.
  const textColor = dark ? "text-[var(--color-cream)]" : "text-[var(--color-ink)]";
  const barBg = scrolled
    ? dark
      ? "bg-[var(--color-ink)]/85 backdrop-blur-md border-[var(--line-on-ink)]"
      : "bg-[var(--color-cream)]/85 backdrop-blur-md border-[var(--line-on-cream)]"
    : "bg-transparent border-transparent";

  return (
    <>
      <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? "py-2.5" : "py-4"}`}>
        <nav className="container-page">
          <div className={`flex items-center justify-between rounded-full border px-4 py-2.5 transition-all duration-300 ${barBg} ${textColor}`}>
            <Link to="/" className="flex items-center gap-2.5" aria-label="Arun Gupta — home" data-cursor="link">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--color-accent)] font-[family-name:var(--font-display)] text-sm font-bold text-white">
                {profile.initials}
              </span>
              <span className="hidden font-[family-name:var(--font-display)] text-sm font-semibold tracking-tight sm:block">
                Arun Gupta
              </span>
            </Link>

            <div className="hidden items-center gap-0.5 lg:flex">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.end}
                  data-cursor="link"
                  className="relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors"
                >
                  {({ isActive }) => (
                    <>
                      {isActive && (
                        <motion.span
                          layoutId="nav-pill"
                          className="absolute inset-0 rounded-full bg-[var(--color-accent)]"
                          transition={{ type: "spring", stiffness: 350, damping: 30 }}
                        />
                      )}
                      <span className={`relative z-10 ${isActive ? "text-white" : "opacity-65 hover:opacity-100"}`}>
                        {link.label}
                      </span>
                    </>
                  )}
                </NavLink>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <a
                href={profile.resumeUrl}
                download={profile.resumeFileName}
                data-cursor="link"
                className="hidden items-center gap-2 rounded-full bg-[var(--color-accent)] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[var(--color-accent-deep)] sm:flex"
              >
                <FiDownload /> Resume
              </a>
              <button
                onClick={() => setMobileOpen(true)}
                data-cursor="link"
                aria-label="Open menu"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-current/25 lg:hidden"
              >
                <FiMenu />
              </button>
            </div>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-[var(--color-ink)] text-[var(--color-cream)] lg:hidden"
          >
            <div className="container-page flex items-center justify-between py-5">
              <span className="font-[family-name:var(--font-display)] text-sm font-semibold">Arun Gupta</span>
              <button onClick={() => setMobileOpen(false)} aria-label="Close menu" className="flex h-10 w-10 items-center justify-center rounded-full border border-current/25">
                <FiX />
              </button>
            </div>
            <div className="container-page mt-6 flex flex-col">
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.to}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <NavLink
                    to={link.to}
                    end={link.end}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `block border-b border-current/10 py-4 font-[family-name:var(--font-display)] text-2xl font-medium ${isActive ? "text-accent" : "opacity-80"}`
                    }
                  >
                    {link.label}
                  </NavLink>
                </motion.div>
              ))}
              <a
                href={profile.resumeUrl}
                download={profile.resumeFileName}
                onClick={() => setMobileOpen(false)}
                className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-[var(--color-accent)] px-6 py-3.5 font-medium text-white"
              >
                <FiDownload /> Download Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
