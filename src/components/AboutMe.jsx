import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";
import { PORTFOLIO_DATA } from "../data/portfolioData";

gsap.registerPlugin(ScrollTrigger);

export function AboutMe() {
  const statementRef = useRef(null);

  useEffect(() => {
    const el = statementRef.current;
    if (!el || typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const split = new SplitType(el, { types: "lines", lineClass: "split-line" });
    gsap.set(split.lines, { yPercent: 110, autoAlpha: 0 });

    const st = ScrollTrigger.create({
      trigger: el,
      start: "top 85%",
      once: true,
      onEnter: () => {
        gsap.to(split.lines, {
          yPercent: 0,
          autoAlpha: 1,
          duration: 0.8,
          stagger: 0.08,
          ease: "power3.out",
        });
      },
    });

    return () => {
      st.kill();
      split.revert();
    };
  }, []);

  return (
    <section className="about-me-sec" id="about" data-theme-change="theme-1" aria-labelledby="home-about-title">
      <div className="container pad-120">
        <div className="about-me-texts main-grid-8">
          <div className="about-me-left">
            <h2 id="home-about-title" className="h2-tag">
              ( About Me )
            </h2>
          </div>
          <div className="about-me-right">
            <p>
              <span className="sr-only">{PORTFOLIO_DATA.aboutStatement}</span>
              <span ref={statementRef} aria-hidden="true">
                {PORTFOLIO_DATA.aboutStatement}
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
