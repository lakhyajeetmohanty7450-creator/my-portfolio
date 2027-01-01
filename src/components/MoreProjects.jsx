import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";
import { PORTFOLIO_DATA } from "../data/portfolioData";

gsap.registerPlugin(ScrollTrigger);

export function MoreProjects() {
  const secRef = useRef(null);

  useEffect(() => {
    const sec = secRef.current;
    if (!sec || typeof window === "undefined") return;

    const items = Array.from(sec.querySelectorAll(".more-project-item"));
    const mqMobile = window.matchMedia("(max-width: 1280px)");
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const splits = [];
    const triggers = [];
    const controller = new AbortController();
    const { signal } = controller;

    if (!prefersReduced) {
      items.forEach((item) => {
        const title = item.querySelector(".mp-title");
        if (!title) return;
        const split = new SplitType(title, { types: "lines", lineClass: "split-line" });
        splits.push(split);

        gsap.set(split.lines, { yPercent: 110, autoAlpha: 0 });
        gsap.set(item, { "--border-scale": 0 });

        const st = ScrollTrigger.create({
          trigger: item,
          start: "top 85%",
          once: true,
          onEnter: () => {
            const tl = gsap.timeline();
            tl.to(item, { "--border-scale": 1, duration: 1, ease: "power3.inOut", clearProps: "--border-scale" });
            tl.to(
              split.lines,
              { yPercent: 0, autoAlpha: 1, duration: 0.8, stagger: 0.1, ease: "power3.out" },
              "-=0.6"
            );
          },
        });
        triggers.push(st);
      });
    }

    const getDir = (e, el) => {
      const rect = el.getBoundingClientRect();
      return e.clientY - rect.top < rect.height / 2 ? "top" : "bottom";
    };

    const bgPositions = { top: "translateY(-100%)", bottom: "translateY(100%)" };
    const clipPositions = { top: "inset(0 0 60% 0)", bottom: "inset(60% 0 0 0)" };

    items.forEach((item) => {
      const tile = item.querySelector(".mp-bg-tile");
      const thumb = item.querySelector(".mp-thumb");
      let leaveTimer = null;

      item.addEventListener(
        "mouseenter",
        (e) => {
          if (mqMobile.matches) return;
          if (leaveTimer) clearTimeout(leaveTimer);
          item.classList.remove("is-leaving");
          item.classList.add("is-hovered");
          const dir = getDir(e, item);

          if (tile) {
            tile.style.transition = "none";
            tile.style.transform = bgPositions[dir];
            tile.offsetHeight;
            tile.style.transition = "";
            tile.style.transform = "translateY(0%)";
          }
          if (thumb) {
            thumb.style.transition = "none";
            thumb.style.clipPath = clipPositions[dir];
            thumb.offsetHeight;
            thumb.style.transition = "";
            thumb.style.clipPath = "inset(0 0 0 0)";
          }
        },
        { signal }
      );

      item.addEventListener(
        "mouseleave",
        (e) => {
          if (mqMobile.matches) return;
          const dir = getDir(e, item);
          item.classList.remove("is-hovered");
          item.classList.add("is-leaving");
          if (tile) tile.style.transform = bgPositions[dir];
          if (thumb) thumb.style.clipPath = clipPositions[dir];
          leaveTimer = setTimeout(() => item.classList.remove("is-leaving"), 750);
        },
        { signal }
      );
    });

    // Mobile/tablet scroll-center activation
    let activeItem = null;
    const onScrollCenter = () => {
      if (!mqMobile.matches) {
        if (activeItem) {
          activeItem.classList.remove("is-active");
          activeItem = null;
        }
        return;
      }
      const center = window.innerHeight * 0.5;
      const secRect = sec.getBoundingClientRect();
      if (center < secRect.top || center > secRect.bottom) {
        if (activeItem) {
          activeItem.classList.remove("is-active");
          activeItem = null;
        }
        return;
      }

      let closest = null;
      let minDist = Infinity;
      items.forEach((item) => {
        const rect = item.getBoundingClientRect();
        const dist = Math.abs(rect.top + rect.height / 2 - center);
        if (dist < minDist) {
          minDist = dist;
          closest = item;
        }
      });

      if (closest !== activeItem) {
        activeItem?.classList.remove("is-active");
        closest?.classList.add("is-active");
        const thumb = closest?.querySelector(".mp-thumb");
        if (thumb) thumb.style.clipPath = "inset(0 0 0 0)";
        activeItem = closest;
      }
    };

    window.addEventListener("scroll", onScrollCenter, { passive: true, signal });
    window.addEventListener("resize", onScrollCenter, { passive: true, signal });
    onScrollCenter();

    return () => {
      controller.abort();
      triggers.forEach((st) => st.kill());
      splits.forEach((s) => s.revert());
    };
  }, []);

  return (
    <section ref={secRef} className="more-projects-sec" aria-labelledby="more-projects-title">
      <div className="container pad-120">
        <div className="more-projects-contain">
          <div className="more-projects-heading">
            <h2 id="more-projects-title" className="h2-tag">
              ( More builds &amp; labs )
            </h2>
          </div>

          <div className="more-projects-list">
            {PORTFOLIO_DATA.moreProjects.map((proj) => (
              <div key={proj.title} className="more-project-item" tabIndex={0} role="group" aria-label={proj.title}>
                <div className="mp-bg-wrap">
                  <div className="mp-bg-tile" />
                </div>
                <h3 className="mp-title">{proj.title}</h3>
                <div className="mp-tags" aria-hidden="true">
                  {proj.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <div className="mp-thumb-wrap">
                  <div className="mp-thumb">
                    <img src={proj.image} alt={proj.title} loading="lazy" decoding="async" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
