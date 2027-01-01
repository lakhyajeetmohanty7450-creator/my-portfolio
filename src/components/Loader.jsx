import { useEffect, useRef } from "react";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import SplitType from "split-type";

gsap.registerPlugin(CustomEase);
CustomEase.create("loader", "0.65, 0.01, 0.05, 0.99");

export function Loader({ onComplete }) {
  const wrapRef = useRef(null);
  const bgRef = useRef(null);
  const progressRef = useRef(null);
  const containerRef = useRef(null);
  const logoTopRef = useRef(null);
  const text1Ref = useRef(null);
  const text2Ref = useRef(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const alreadyPlayed =
      typeof sessionStorage !== "undefined" &&
      sessionStorage.getItem("loaderPlayed") === "true";

    if (prefersReduced || alreadyPlayed) {
      document.documentElement.classList.add("skip-loader");
      wrap.style.display = "none";
      onComplete?.();
      return;
    }

    try {
      sessionStorage.setItem("loaderPlayed", "true");
    } catch {
      // Ignore storage errors
    }

    const split1 = new SplitType(text1Ref.current, { types: "chars" });
    const split2 = new SplitType(text2Ref.current, { types: "chars" });

    gsap.set([split1.chars, split2.chars], { autoAlpha: 0, yPercent: 125 });

    const tl = gsap.timeline({
      defaults: { ease: "loader", duration: 2.6 },
      onComplete: () => {
        document.documentElement.classList.add("skip-loader");
        wrap.style.display = "none";
        window.dispatchEvent(new CustomEvent("loaderComplete"));
        onComplete?.();
      },
    });

    tl.to(progressRef.current, { scaleX: 1 }, 0)
      .to(logoTopRef.current, { clipPath: "inset(0% 0% 0% 0%)" }, 0)
      .to(split1.chars, { autoAlpha: 1, yPercent: 0, duration: 0.55, stagger: 0.02 }, 0)
      .to(split1.chars, { autoAlpha: 0, yPercent: -125, duration: 0.35, stagger: 0.02 }, ">+=0.35")
      .to(split2.chars, { autoAlpha: 1, yPercent: 0, duration: 0.55, stagger: 0.02 }, "<")
      .add("hideContent", 2.15)
      .to(split2.chars, { autoAlpha: 0, yPercent: -125, duration: 0.35, stagger: 0.02 }, "hideContent-=0.4")
      .to(containerRef.current, { autoAlpha: 0, duration: 0.45 }, "hideContent")
      .to(progressRef.current, { scaleX: 0, transformOrigin: "right center", duration: 0.45 }, "hideContent")
      .to(bgRef.current, { yPercent: -101, duration: 0.9 }, "hideContent");

    return () => {
      tl.kill();
      split1.revert();
      split2.revert();
    };
  }, [onComplete]);

  return (
    <div ref={wrapRef} data-load-wrap className="loader" role="status" aria-label="Loading portfolio">
      <div ref={bgRef} className="loader__bg">
        <div ref={progressRef} className="loader__bg-bar" />
      </div>
      <div ref={containerRef} className="loader__container">
        <div className="loader__logo-wrap">
          <div className="loader__logo-item is--base">
            L<em>a</em>khyaj<em>ee</em>t
          </div>
          <div ref={logoTopRef} className="loader__logo-item is--top">
            L<em>a</em>khyaj<em>ee</em>t
          </div>
        </div>
        <div className="loader__text-wrap">
          <span ref={text1Ref} className="loader__text-el">Hold tight</span>
          <span ref={text2Ref} className="loader__text-el">Hi there!</span>
        </div>
      </div>
    </div>
  );
}
