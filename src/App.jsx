import { useCallback, useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLenis } from "./hooks/useLenis";
import { initThemeTriggers } from "./utils/themeController";
import { Loader } from "./components/Loader";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { FeaturedProjects } from "./components/FeaturedProjects";
import { MoreProjects } from "./components/MoreProjects";
import { AboutMe } from "./components/AboutMe";
import { ServicesSection } from "./components/ServicesSection";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";
import { FloatingScrollbar } from "./components/FloatingScrollbar";
import { SnakeGameModal } from "./components/SnakeGameModal";
import { ProjectModal } from "./components/ProjectModal";

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const [loaderDone, setLoaderDone] = useState(false);
  const [snakeOpen, setSnakeOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [exploded, setExploded] = useState(false);

  useLenis();

  useEffect(() => {
    const cleanupThemes = initThemeTriggers();

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const cameraTriggers = [];
    if (!prefersReduced) {
      const sections = Array.from(document.querySelectorAll(".camera-section-scroll"));
      sections.forEach((sec) => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sec,
            start: "top 95%",
            end: "bottom 5%",
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        });

        // Pure GPU-composited transform + opacity (avoids costly per-frame full-section filter: blur repaints)
        tl.fromTo(
          sec,
          { rotateX: 2.2, scale: 0.98, opacity: 0.78 },
          { rotateX: 0, scale: 1, opacity: 1, duration: 0.35, ease: "sine.out" }
        )
          .to(sec, { rotateX: 0, scale: 1, opacity: 1, duration: 0.3, ease: "none" })
          .to(sec, { rotateX: -1.8, scale: 0.985, opacity: 0.82, duration: 0.35, ease: "sine.in" });

        if (tl.scrollTrigger) cameraTriggers.push(tl.scrollTrigger);
      });
    }

    ScrollTrigger.sort();
    ScrollTrigger.refresh();
    return () => {
      cleanupThemes();
      cameraTriggers.forEach((st) => st.kill());
    };
  }, []);

  const handleLoaderComplete = useCallback(() => {
    setLoaderDone(true);
    requestAnimationFrame(() => {
      window.lenis?.resize();
      ScrollTrigger.refresh();
    });
  }, []);

  return (
    <div className={exploded ? "is-exploded" : ""}>
      <a href="#main-content" className="skip-to-content">
        Skip to content
      </a>

      <div className="lowkey-vignette" aria-hidden="true" />
      <Loader onComplete={handleLoaderComplete} />
      <Navbar
        loaderDone={loaderDone}
        exploded={exploded}
        onToggleExploded={() => setExploded((prev) => !prev)}
      />

      <main id="main-content" className="main-content camera-stage" tabIndex={-1}>
        <Hero loaderDone={loaderDone} onOpenSnake={() => setSnakeOpen(true)} />
        <div className="camera-section camera-section-scroll">
          <FeaturedProjects onSelectProject={setSelectedProject} />
        </div>
        <div className="camera-section camera-section-scroll">
          <MoreProjects />
        </div>
        <div className="camera-section camera-section-scroll">
          <AboutMe />
        </div>
        <ServicesSection />
        <div className="camera-section camera-section-scroll">
          <ContactSection />
        </div>
      </main>

      <Footer />
      <FloatingScrollbar />

      <SnakeGameModal isOpen={snakeOpen} onClose={() => setSnakeOpen(false)} />
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}

export default App;
