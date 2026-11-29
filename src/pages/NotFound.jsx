import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";
import { Helmet } from "react-helmet-async";
import PageTransition from "@/components/layout/PageTransition";
import { useSetNavTone } from "@/context/NavTheme";
import Button from "@/components/ui/Button";

export default function NotFound() {
  useSetNavTone("cream");
  return (
    <PageTransition>
      <Helmet>
        <title>Page Not Found | Arun Gupta</title>
        <meta name="robots" content="noindex" />
      </Helmet>

      <section className="surface-cream flex min-h-[100svh] flex-col items-center justify-center px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="relative mb-6 flex h-24 w-24 items-center justify-center"
        >
          <span className="absolute h-full w-full rounded-full border border-dashed border-[var(--color-accent)]/50" style={{ animation: "spin-slow 12s linear infinite" }} />
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-accent)] font-[family-name:var(--font-display)] text-xl font-bold text-white">AG</span>
        </motion.div>

        <h1 className="display-xl text-7xl text-[var(--color-ink)] sm:text-8xl">404</h1>
        <p className="mt-4 max-w-md text-current/60">
          This page wandered off the map. It doesn't exist — or it moved somewhere I haven't linked yet.
        </p>
        <div className="mt-8">
          <Button as={Link} to="/" variant="accent" icon={<FiArrowLeft />} iconPosition="left" data-cursor="link">
            Back to Home
          </Button>
        </div>
      </section>
    </PageTransition>
  );
}
