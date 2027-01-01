import { useEffect, useRef } from "react";
import gsap from "gsap";
import SplitType from "split-type";
import { Github, Linkedin, Mail } from "lucide-react";
import { PORTFOLIO_DATA } from "../data/portfolioData";
import { playSfx } from "../utils/sfx";

const DIGITS = Array.from({ length: 30 }, (_, i) => i % 10);
const YEAR_TARGETS = [2, 0, 2, 7];

function PixelStarSmall() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <rect x="9" y="2" width="2" height="16" fill="var(--color-primary)" />
      <rect x="2" y="9" width="16" height="2" fill="var(--color-primary)" />
      <rect x="5" y="5" width="2" height="2" fill="var(--color-primary)" />
      <rect x="13" y="5" width="2" height="2" fill="var(--color-primary)" />
      <rect x="5" y="13" width="2" height="2" fill="var(--color-primary)" />
      <rect x="13" y="13" width="2" height="2" fill="var(--color-primary)" />
    </svg>
  );
}

function PixelStarLarge() {
  return (
    <svg width="56" height="56" viewBox="0 0 56 56" fill="none" aria-hidden="true">
      <rect x="26.3" width="3" height="56" fill="var(--color-primary)" />
      <rect y="26.5" width="56" height="3" fill="var(--color-primary)" />
      <rect x="32" y="20" width="4" height="4" fill="var(--color-primary)" />
      <rect x="28" y="24" width="4" height="4" fill="var(--color-primary)" />
      <rect x="24" y="28" width="4" height="4" fill="var(--color-primary)" />
      <rect x="20" y="32" width="4" height="4" fill="var(--color-primary)" />
      <rect x="16" y="36" width="4" height="4" fill="var(--color-primary)" />
      <rect x="12" y="40" width="4" height="4" fill="var(--color-primary)" />
      <rect x="8" y="44" width="4" height="4" fill="var(--color-primary)" />
      <rect x="8" y="8" width="4" height="4" fill="var(--color-primary)" />
      <rect x="12" y="12" width="4" height="4" fill="var(--color-primary)" />
      <rect x="16" y="16" width="4" height="4" fill="var(--color-primary)" />
      <rect x="20" y="20" width="4" height="4" fill="var(--color-primary)" />
      <rect x="24" y="24" width="4" height="4" fill="var(--color-primary)" />
      <rect x="28" y="28" width="4" height="4" fill="var(--color-primary)" />
      <rect x="32" y="32" width="4" height="4" fill="var(--color-primary)" />
      <rect x="36" y="36" width="4" height="4" fill="var(--color-primary)" />
      <rect x="40" y="40" width="4" height="4" fill="var(--color-primary)" />
      <rect x="44" y="44" width="4" height="4" fill="var(--color-primary)" />
      <rect x="36" y="16" width="4" height="4" fill="var(--color-primary)" />
      <rect x="40" y="12" width="4" height="4" fill="var(--color-primary)" />
      <rect x="44" y="8" width="4" height="4" fill="var(--color-primary)" />
    </svg>
  );
}

export function Hero({ loaderDone, onOpenSnake }) {
  const secRef = useRef(null);
  const stageRef = useRef(null);
  const heroTextsRef = useRef(null);
  const heroBoxesRef = useRef(null);
  const bioRef = useRef(null);
  const odoRef = useRef(null);
  const odoBusyRef = useRef(true);

  // Mouse-reactive 3D camera tilt so Type in the Scene floats over the grid plane
  useEffect(() => {
    const sec = secRef.current;
    const stage = stageRef.current;
    if (!sec || !stage || typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce), (hover: none)").matches) return;

    const onMove = (e) => {
      const rx = ((e.clientY / window.innerHeight) - 0.5) * -5;
      const ry = ((e.clientX / window.innerWidth) - 0.5) * 6;
      gsap.to(stage, {
        rotateX: rx,
        rotateY: ry,
        duration: 0.7,
        ease: "power2.out",
        transformPerspective: 1400,
      });
    };

    const onLeave = () => {
      gsap.to(stage, { rotateX: 0, rotateY: 0, duration: 0.9, ease: "power3.out" });
    };

    sec.addEventListener("mousemove", onMove, { passive: true });
    sec.addEventListener("mouseleave", onLeave);
    return () => {
      sec.removeEventListener("mousemove", onMove);
      sec.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  useEffect(() => {
    if (!loaderDone) return;
    const texts = heroTextsRef.current;
    const boxes = heroBoxesRef.current;
    if (!texts || !boxes) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const bioSplit = bioRef.current
      ? new SplitType(bioRef.current, { types: "lines", lineClass: "split-line" })
      : null;

    if (prefersReduced) {
      gsap.set(texts, { visibility: "visible" });
      gsap.set(texts.querySelectorAll(".hero-word, .split-line"), { yPercent: 0 });
      gsap.set(boxes.querySelectorAll(".grid-box"), { autoAlpha: 1, scale: 1 });
      boxes.style.setProperty("--border-opacity", "1");
      odoBusyRef.current = false;
      return () => bioSplit?.revert();
    }

    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.set(texts, { visibility: "visible" });

    const words = texts.querySelectorAll(".hero-h1 .hero-word");
    if (words.length) {
      tl.fromTo(words, { yPercent: 110 }, { yPercent: 0, duration: 0.8, stagger: 0.1 });
      tl.set(texts.querySelectorAll(".hero-word-mask"), { overflow: "visible" }, "-=0.3");
    }

    const bioLines = texts.querySelectorAll(".hero-bio .split-line");
    if (bioLines.length) {
      tl.fromTo(bioLines, { yPercent: 100, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.8, stagger: 0.1 }, "-=0.5");
    }

    const allBoxes = Array.from(boxes.querySelectorAll(".grid-box")).filter(
      (el) => window.getComputedStyle(el).display !== "none"
    );
    const specialBoxes = allBoxes.filter((el) => el.className.includes("type-"));
    const emptyBoxes = allBoxes.filter((el) => !el.className.includes("type-"));

    if (specialBoxes.length) {
      tl.fromTo(
        specialBoxes,
        { autoAlpha: 0, scale: 0.4 },
        {
          autoAlpha: 1,
          scale: 1,
          ease: "elastic.out(1, 0.75)",
          duration: 1,
          stagger: { amount: 0.5, from: "random" },
        },
        0.35
      );
      tl.to(boxes, { "--border-opacity": 1, duration: 0.4, ease: "power2.out" }, "<0.3");
    }

    if (emptyBoxes.length) {
      tl.fromTo(emptyBoxes, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6, ease: "power2.out" }, 0.75);
    }

    // Odometer initial roll
    const reels = odoRef.current ? odoRef.current.querySelectorAll(".odo-reel") : [];
    reels.forEach((reel, idx) => {
      const target = 10 + YEAR_TARGETS[idx];
      const isLast = idx === reels.length - 1;
      gsap.fromTo(
        reel,
        { yPercent: 0 },
        {
          yPercent: -target * 100,
          duration: 1.5 + idx * 0.28,
          delay: 0.45 + idx * 0.08,
          ease: "power3.out",
          onComplete: () => {
            if (isLast) odoBusyRef.current = false;
          },
        }
      );
    });

    return () => {
      tl.kill();
      bioSplit?.revert();
    };
  }, [loaderDone]);

  const handleOdometerHover = () => {
    if (odoBusyRef.current || !odoRef.current) return;
    odoBusyRef.current = true;
    const reels = odoRef.current.querySelectorAll(".odo-reel");
    reels.forEach((reel, idx) => {
      const currentY = Number(gsap.getProperty(reel, "yPercent")) || 0;
      let steps = Math.round(Math.abs(currentY) / 100);
      if (steps >= 20) {
        steps -= 10;
        gsap.set(reel, { yPercent: -steps * 100 });
      }
      const next = steps + 10;
      const isLast = idx === reels.length - 1;
      gsap.to(reel, {
        yPercent: -next * 100,
        duration: 1.15 + idx * 0.2,
        delay: idx * 0.06,
        ease: "power3.out",
        onComplete: () => {
          if (isLast) odoBusyRef.current = false;
        },
      });
    });
  };

  return (
    <section ref={secRef} className="hero-home-sec camera-section">
      <div className="hero-fullbleed-bg" aria-hidden="true" />
      <div ref={stageRef} className="hero-stage-3d">
        <div ref={heroTextsRef} className="hero-texts">
          <h1 className="hero-h1" aria-label={PORTFOLIO_DATA.name}>
            <span className="hero-word-mask">
              <span className="hero-word">
                L<em>a</em>khyaj<em>ee</em>t
              </span>
            </span>
            <span className="hero-word-mask">
              <span className="hero-word">
                M<em>o</em>h<em>a</em>nty
              </span>
            </span>
          </h1>
          <p className="hero-bio">
            <span className="sr-only">{PORTFOLIO_DATA.heroBio}</span>
            <span ref={bioRef} aria-hidden="true">
              {PORTFOLIO_DATA.heroBio}
            </span>
          </p>
        </div>

        <div ref={heroBoxesRef} className="hero-boxes main-grid-8">
          <button
            type="button"
            className="grid-box type-snake"
            aria-label="Play Snake Game"
            onClick={() => {
              playSfx("click");
              onOpenSnake();
            }}
          >
            <svg width="64" height="64" viewBox="0 0 64 64" fill="none" className="expand-icon" aria-hidden="true">
              <g opacity="0.4" fill="var(--color-primary)">
                <path d="M16 48L16.8 40H17.6L18 46L24 46.4V47.2L16 48Z" />
                <path d="M48 16L47.2 24L46.4 24L46 18L40 17.6L40 16.8L48 16Z" />
              </g>
            </svg>
            <span className="snake-badge">Play</span>
          </button>

          <div className="grid-box type-ig">
            <a
              href={PORTFOLIO_DATA.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="social-box"
              aria-label="GitHub profile (placeholder link)"
              onClick={() => playSfx("click")}
            >
              <Github className="social-icon" size={32} strokeWidth={1.5} />
            </a>
          </div>

          {[1, 2, 3, 4].map((num) => (
            <div key={num} className={`grid-box type-stars type-${num}`}>
              <div className="stars-group" aria-hidden="true">
                <div className="star-box"><PixelStarSmall /></div>
                <div className="star-box"><PixelStarSmall /></div>
                <div className="star-box"><PixelStarSmall /></div>
                <div className="star-box"><PixelStarSmall /></div>
              </div>
            </div>
          ))}

          <div ref={odoRef} className="grid-box type-odometer" onMouseEnter={handleOdometerHover}>
            <span className="sr-only">2027</span>
            <div className="odometer-grid" aria-hidden="true">
              {YEAR_TARGETS.map((_, cellIdx) => (
                <div key={cellIdx} className={`odo-cell d${cellIdx + 1}`}>
                  <div className="odo-reel-contain">
                    <div className="odo-reel">
                      {DIGITS.map((digit, dIdx) => (
                        <span key={dIdx}>{digit}</span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid-box type-role">
            <span>{PORTFOLIO_DATA.roleLabel}</span>
          </div>

          <div className="grid-box type-linkedin">
            <a
              href={PORTFOLIO_DATA.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="social-box"
              aria-label="LinkedIn profile (placeholder link)"
              onClick={() => playSfx("click")}
            >
              <Linkedin className="social-icon" size={32} strokeWidth={1.5} />
            </a>
          </div>

          <div className="grid-box type-email">
            <a
              href={`mailto:${PORTFOLIO_DATA.contact.email}`}
              className="social-box"
              aria-label={`Email ${PORTFOLIO_DATA.contact.email}`}
              onClick={() => playSfx("click")}
            >
              <Mail className="social-icon" size={32} strokeWidth={1.5} />
            </a>
          </div>

          <div className="grid-box type-arrow" aria-hidden="true">
            <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
              <path d="M16 16H48V48H43V24.5L19.5 48L16 44.5L39.5 21H16V16Z" fill="var(--color-primary)" />
            </svg>
          </div>

          <div className="grid-box type-star" aria-hidden="true">
            <PixelStarLarge />
          </div>

          {Array.from({ length: 28 }).map((_, i) => (
            <div key={`empty-${i}`} className="grid-box" aria-hidden="true" />
          ))}
        </div>
      </div>
    </section>
  );
}
