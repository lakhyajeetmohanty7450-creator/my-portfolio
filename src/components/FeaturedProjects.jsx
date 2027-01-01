import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";
import { PORTFOLIO_DATA } from "../data/portfolioData";
import { playSfx } from "../utils/sfx";

gsap.registerPlugin(ScrollTrigger);

export function FeaturedProjects({ onSelectProject }) {
  const secRef = useRef(null);

  useEffect(() => {
    const sec = secRef.current;
    if (!sec || typeof window === "undefined") return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cards = Array.from(sec.querySelectorAll(".case-card"));
    const splits = [];
    const triggers = [];

    cards.forEach((card) => {
      const thumb = card.querySelector(".case-card-thumb");
      const title = card.querySelector(".case-card-title");
      const tags = card.querySelector(".case-card-tags");
      const parallaxImg = card.querySelector("[data-parallax-img]");

      if (parallaxImg && !prefersReduced) {
        const pTween = gsap.fromTo(
          parallaxImg,
          { yPercent: -16.66 },
          {
            yPercent: 0,
            ease: "none",
            scrollTrigger: {
              trigger: thumb,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
              invalidateOnRefresh: true,
            },
          }
        );
        if (pTween.scrollTrigger) triggers.push(pTween.scrollTrigger);
      }

      if (!title || !thumb || prefersReduced) return;

      const split = new SplitType(title, { types: "lines", lineClass: "split-line" });
      splits.push(split);

      gsap.set(thumb, { clipPath: "inset(0% 0% 100% 0%)" });
      gsap.set(split.lines, { yPercent: 110, autoAlpha: 0 });
      if (tags) gsap.set(tags, { autoAlpha: 0, y: 15 });

      const st = ScrollTrigger.create({
        trigger: card,
        start: "top 85%",
        once: true,
        onEnter: () => {
          const tl = gsap.timeline();
          tl.to(thumb, {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1,
            ease: "power3.inOut",
            clearProps: "clipPath",
          });
          if (split.lines?.length) {
            tl.to(
              split.lines,
              { yPercent: 0, autoAlpha: 1, duration: 0.7, stagger: 0.08, ease: "power3.out" },
              "-=0.35"
            );
          }
          if (tags) {
            tl.to(tags, { autoAlpha: 1, y: 0, duration: 0.5, ease: "power3.out" }, "-=0.3");
          }
        },
      });
      triggers.push(st);
    });

    return () => {
      triggers.forEach((st) => st.kill());
      splits.forEach((s) => s.revert());
    };
  }, []);

  return (
    <section ref={secRef} className="cases-sec" id="projects" aria-label="Featured Projects">
      <div className="container pad-120">
        <div className="cases-contain main-grid-8">
          {PORTFOLIO_DATA.featuredProjects.map((project, idx) => (
            <button
              key={project.id}
              type="button"
              className="case-card"
              onClick={() => {
                playSfx("click");
                onSelectProject(project);
              }}
            >
              <div className="case-card-thumb">
                <div className="case-overlay" />
                <div className="case-explode-wireframe" aria-hidden="true" />
                <img
                  src={project.image}
                  alt={project.title}
                  loading={idx === 0 ? "eager" : "lazy"}
                  decoding="async"
                  data-parallax-img="true"
                />
                <div className="case-card-preview" aria-hidden="true">
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span className="h2-tag" style={{ fontSize: "0.75rem" }}>
                      PROJECT {project.number}
                    </span>
                    <span className="h2-tag" style={{ fontSize: "0.72rem", opacity: 0.6 }}>
                      OPEN CASE STUDY &nearr;
                    </span>
                  </div>
                  <div>
                    <h3 style={{ fontSize: "1.75rem", marginBottom: "0.5rem" }}>{project.title}</h3>
                    <p style={{ fontSize: "0.9rem", opacity: 0.78 }}>{project.summary}</p>
                  </div>
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", opacity: 0.6 }}>
                    {project.previewMetric}
                  </div>
                </div>
              </div>
              <h2 className="case-card-title">{project.title}</h2>
              <div className="case-card-tags">
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
