import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PORTFOLIO_DATA } from "../data/portfolioData";
import { setTheme } from "../utils/themeController";

gsap.registerPlugin(ScrollTrigger);

export function ServicesSection() {
  const secRef = useRef(null);
  const wrapperRef = useRef(null);
  const boxRef = useRef(null);
  const icon1Ref = useRef(null);
  const icon2Ref = useRef(null);
  const slot1Ref = useRef(null);
  const slot2Ref = useRef(null);
  const slot3Ref = useRef(null);
  const slot4Ref = useRef(null);

  useEffect(() => {
    const sec = secRef.current;
    const wrapper = wrapperRef.current;
    const box = boxRef.current;
    const icon1 = icon1Ref.current;
    const icon2 = icon2Ref.current;
    const s1 = slot1Ref.current;
    const s2 = slot2Ref.current;
    const s3 = slot3Ref.current;
    const s4 = slot4Ref.current;

    if (!sec || !wrapper || !box || !s1 || !s2 || !s3 || !s4) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const createGridReveal = (selector, staggerFactor = 0.5) => {
      const group = sec.querySelector(selector);
      if (!group) return null;
      const grid = group.querySelector(".service-boxes");
      if (!grid) return null;
      const boxes = Array.from(group.querySelectorAll(".grid-box")).filter(
        (el) => window.getComputedStyle(el).display !== "none"
      );
      if (!boxes.length) return null;

      const rect = grid.getBoundingClientRect();
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      const dists = boxes.map((b) => {
        const br = b.getBoundingClientRect();
        return Math.hypot(br.left - rect.left + br.width / 2 - cx, br.top - rect.top + br.height / 2 - cy);
      });
      const maxDist = Math.max(...dists, 1);

      const tl = gsap.timeline({ paused: true });
      tl.fromTo(
        boxes,
        { opacity: 0, scale: 0.4 },
        {
          opacity: 1,
          scale: 1,
          ease: "elastic.out(1, 0.75)",
          duration: 1.2,
          stagger: (idx) => (dists[idx] / maxDist) * staggerFactor,
        },
        0
      );
      return tl;
    };

    const mm = gsap.matchMedia();

    mm.add("(min-width: 769px)", () => {
      const calcOffsets = () => {
        const curX = gsap.getProperty(wrapper, "x");
        gsap.set(wrapper, { x: 0 });
        const r1 = s1.getBoundingClientRect();
        const r2 = s2.getBoundingClientRect();
        const r3 = s3.getBoundingClientRect();
        const r4 = s4.getBoundingClientRect();
        gsap.set(wrapper, { x: curX });
        return {
          d2: { x: r2.left - r1.left, y: r2.top - r1.top },
          d3: { x: r3.left - r1.left, y: r3.top - r1.top },
          d4: { x: r4.left - r1.left, y: r4.top - r1.top },
        };
      };

      let offsets = calcOffsets();
      const maxScroll = () => wrapper.scrollWidth - window.innerWidth;
      let played2 = false;
      let played4 = false;
      let anim2 = createGridReveal(".service-group-2");
      let anim4 = createGridReveal(".service-group-4");

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sec,
          pin: true,
          scrub: 0.65,
          start: "top top",
          end: () => `+=${maxScroll() * 1.15}`,
          invalidateOnRefresh: true,
          anticipatePin: 1,
          refreshPriority: 1,
          onRefresh: () => {
            offsets = calcOffsets();
            if (!played2) {
              anim2?.kill();
              anim2 = createGridReveal(".service-group-2");
            }
            if (!played4) {
              anim4?.kill();
              anim4 = createGridReveal(".service-group-4");
            }
          },
          onLeave: () => setTheme("theme-1"),
          onLeaveBack: () => setTheme("theme-1"),
          onUpdate: (self) => {
            if (self.progress < 0.5) {
              setTheme("theme-2");
              icon1?.classList.remove("hide");
              icon2?.classList.add("hide");
            } else {
              setTheme("theme-3");
              icon1?.classList.add("hide");
              icon2?.classList.remove("hide");
            }
            if (self.progress >= 0.18 && !played2) {
              played2 = true;
              anim2?.play();
            }
            if (self.progress >= 0.68 && !played4) {
              played4 = true;
              anim4?.play();
            }
          },
        },
      });

      tl.to(
        wrapper,
        {
          keyframes: [
            { x: 0, duration: 0 },
            { x: () => -maxScroll() / 3, duration: 0.3, ease: "none" },
            { x: () => -maxScroll() / 3, duration: 0.08, ease: "none" },
            { x: () => (-maxScroll() * 2) / 3, duration: 0.27, ease: "none" },
            { x: () => -maxScroll(), duration: 0.27, ease: "none" },
            { x: () => -maxScroll(), duration: 0.08, ease: "none" },
          ],
          ease: "none",
        },
        0
      );

      gsap.set(box, { opacity: 1 });
      tl.to(box, { x: () => offsets.d2.x, rotation: 180, ease: "none", duration: 0.26 }, 0.04)
        .to(
          box,
          {
            keyframes: [
              { y: () => offsets.d2.y - 180, ease: "power1.out", duration: 0.13 },
              { y: () => offsets.d2.y, ease: "power1.in", duration: 0.13 },
            ],
            ease: "none",
          },
          0.04
        )
        .to(box, { scale: 0, ease: "none", duration: 0.04 }, 0.26)
        .to(box, { x: () => offsets.d3.x, rotation: 360, ease: "none", duration: 0.27 }, 0.38)
        .to(
          box,
          {
            keyframes: [
              { y: () => Math.max(offsets.d2.y, offsets.d3.y) + 160, ease: "power1.out", duration: 0.135 },
              { y: () => offsets.d3.y, ease: "power1.in", duration: 0.135 },
            ],
            ease: "none",
          },
          0.38
        )
        .to(box, { scale: 1, ease: "none", duration: 0.04 }, 0.38)
        .to(box, { scale: 0, ease: "none", duration: 0.04 }, 0.88)
        .to(box, { x: () => offsets.d4.x, rotation: 540, ease: "none", duration: 0.27 }, 0.65)
        .to(
          box,
          {
            keyframes: [
              { y: () => Math.min(offsets.d3.y, offsets.d4.y) - 180, ease: "power1.out", duration: 0.135 },
              { y: () => offsets.d4.y, ease: "power1.in", duration: 0.135 },
            ],
            ease: "none",
          },
          0.65
        )
        .call(() => {
          if (!played2) {
            played2 = true;
            anim2?.play();
          }
        }, null, 0.3)
        .call(() => {
          if (!played4) {
            played4 = true;
            anim4?.play();
          }
        }, null, 0.92);

      return () => {
        anim2?.kill();
        anim4?.kill();
      };
    });

    mm.add("(max-width: 768px)", () => {
      let played2 = false;
      let played4 = false;
      const anim2 = createGridReveal(".service-group-2");
      const anim4 = createGridReveal(".service-group-4");

      const st2 = ScrollTrigger.create({
        trigger: ".service-group-2",
        start: "center center",
        onEnter: () => {
          if (!played2) {
            played2 = true;
            anim2?.play();
          }
        },
      });
      const st4 = ScrollTrigger.create({
        trigger: ".service-group-4",
        start: "center center",
        onEnter: () => {
          if (!played4) {
            played4 = true;
            anim4?.play();
          }
        },
      });
      const stTheme = ScrollTrigger.create({
        trigger: ".service-design",
        start: "top 60%",
        end: "bottom top",
        onEnter: () => setTheme("theme-2"),
        onLeaveBack: () => setTheme("theme-1"),
      });

      return () => {
        st2.kill();
        st4.kill();
        stTheme.kill();
        anim2?.kill();
        anim4?.kill();
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section ref={secRef} className="services-sec" id="skills" aria-label="Skills & Engineering Focus">
      <div ref={wrapperRef} className="services-wrapper">
        {/* Panel 1: AI & ML */}
        <div className="service-group service-design">
          <h2 className="h2-tag">( AI &amp; ML )</h2>
          <div className="service-title">
            Building systems
            <br />
            with
            <span ref={slot1Ref} className="transition-box-outer slot-1">
              <div ref={boxRef} className="transition-box">
                <div ref={icon1Ref} className="transition-icon-1">
                  <svg width="56" height="56" viewBox="0 0 56 56" fill="none" aria-hidden="true">
                    <rect x="26.3" width="3" height="56" fill="var(--color-primary)" />
                    <rect y="26.5" width="56" height="3" fill="var(--color-primary)" />
                    <rect x="12" y="12" width="4" height="4" fill="var(--color-primary)" />
                    <rect x="40" y="12" width="4" height="4" fill="var(--color-primary)" />
                    <rect x="12" y="40" width="4" height="4" fill="var(--color-primary)" />
                    <rect x="40" y="40" width="4" height="4" fill="var(--color-primary)" />
                  </svg>
                </div>
                <div ref={icon2Ref} className="transition-icon-2 hide">
                  <svg width="56" height="56" viewBox="0 0 56 56" fill="none" aria-hidden="true">
                    <rect x="8" y="20" width="16" height="4" fill="var(--color-primary)" />
                    <rect x="32" y="20" width="16" height="4" fill="var(--color-primary)" />
                    <rect x="8" y="32" width="16" height="4" fill="var(--color-primary)" />
                    <rect x="32" y="32" width="16" height="4" fill="var(--color-primary)" />
                    <rect x="24" y="12" width="8" height="32" fill="var(--color-primary)" />
                  </svg>
                </div>
              </div>
            </span>
            <em>intelligent</em> and
            <br />
            <em>practical</em> engineering.
          </div>
        </div>

        {/* Panel 2: Core & AI/ML Grid */}
        <div className="service-group service-group-2">
          <div ref={slot2Ref} className="slot-target slot-2" />
          <div className="service-title">AI &amp; Core</div>
          <div className="service-boxes-outer">
            <div className="container">
              <div className="service-boxes main-grid-8">
                {PORTFOLIO_DATA.skillsPanel1.map((skill) => (
                  <div key={skill} className="grid-box">
                    <span>{skill}</span>
                  </div>
                ))}
                {Array.from({ length: 23 }).map((_, idx) => (
                  <div key={`s1-empty-${idx}`} className="grid-box" aria-hidden="true" />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Panel 3: Full-Stack */}
        <div className="service-group service-dev">
          <h2 className="h2-tag">( Full-Stack )</h2>
          <div className="service-title">
            Shipped with
            <br />
            <em>clean</em> and
            <span ref={slot3Ref} className="transition-box-outer slot-3" />
            <em>scalable</em>
            <br />
            architecture.
          </div>
        </div>

        {/* Panel 4: Full-Stack Grid */}
        <div className="service-group service-group-4">
          <div ref={slot4Ref} className="slot-target slot-4" />
          <div className="service-title">Full-Stack</div>
          <div className="service-boxes-outer">
            <div className="container">
              <div className="service-boxes main-grid-8">
                {PORTFOLIO_DATA.skillsPanel2.map((skill) => (
                  <div key={skill} className="grid-box">
                    <span>{skill}</span>
                  </div>
                ))}
                {Array.from({ length: 23 }).map((_, idx) => (
                  <div key={`s2-empty-${idx}`} className="grid-box" aria-hidden="true" />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
