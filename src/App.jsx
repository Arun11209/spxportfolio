import { lazy, Suspense, useCallback, useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { NavThemeProvider } from "@/context/NavTheme";
import { useLenis } from "@/hooks/useLenis";
import Loader from "@/components/layout/Loader";
import CustomCursor from "@/components/layout/CustomCursor";
import ScrollProgress from "@/components/layout/ScrollProgress";
import ScrollToTop from "@/components/layout/ScrollToTop";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingSocialBar from "@/components/layout/FloatingSocialBar";
import BackToTop from "@/components/layout/BackToTop";

import Home from "@/pages/Home";
const Work = lazy(() => import("@/pages/Work"));
const ProjectDetail = lazy(() => import("@/pages/ProjectDetail"));
const CaseStudies = lazy(() => import("@/pages/CaseStudies"));
const CaseStudyDetail = lazy(() => import("@/pages/CaseStudyDetail"));
const About = lazy(() => import("@/pages/About"));
const Experience = lazy(() => import("@/pages/Experience"));
const Contact = lazy(() => import("@/pages/Contact"));
const NotFound = lazy(() => import("@/pages/NotFound"));

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Suspense fallback={<div className="min-h-[60vh]" />}>
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/work" element={<Work />} />
          <Route path="/work/:slug" element={<ProjectDetail />} />
          <Route path="/case-studies" element={<CaseStudies />} />
          <Route path="/case-studies/:slug" element={<CaseStudyDetail />} />
          <Route path="/about" element={<About />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </AnimatePresence>
  );
}

export default function App() {
  useLenis();
  // Intro loader: plays 0 → 100% once per full page load, then the site
  // mounts underneath so the hero animates in as the curtain lifts.
  const [loading, setLoading] = useState(true);
  const handleLoaded = useCallback(() => setLoading(false), []);

  return (
    <NavThemeProvider>
      <AnimatePresence>{loading && <Loader key="loader" onDone={handleLoaded} />}</AnimatePresence>

      <div className="cursor-active relative min-h-screen">
        <CustomCursor />
        <ScrollProgress />
        <ScrollToTop />
        <Navbar />
        <FloatingSocialBar />

        <main className="min-h-screen">
          {!loading && <AnimatedRoutes />}
        </main>

        <Footer />
        <BackToTop />
      </div>
    </NavThemeProvider>
  );
}
