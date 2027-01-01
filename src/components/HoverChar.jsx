import { useEffect, useRef } from "react";
import gsap from "gsap";
import SplitType from "split-type";

export function HoverChar({ children, className = "" }) {
  const rootRef = useRef(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const primary = el.querySelector(".hover-char-line.is-primary");
    const secondary = el.querySelector(".hover-char-line.is-secondary");
    if (!primary || !secondary) return;

    const splitPrimary = new SplitType(primary, { types: "words,chars", charClass: "char", wordClass: "word" });
    const splitSecondary = new SplitType(secondary, { types: "words,chars", charClass: "char", wordClass: "word" });

    const tl = gsap.timeline({
      paused: true,
      defaults: { duration: 0.45, ease: "power3.inOut", stagger: 0.02 },
    });

    tl.to(splitPrimary.chars, { yPercent: -100, rotationX: 90, opacity: 0 }, 0);
    tl.fromTo(
      splitSecondary.chars,
      { yPercent: 100, rotationX: -90, opacity: 0 },
      { yPercent: 0, rotationX: 0, opacity: 1 },
      0
    );

    const trigger = el.closest("a, button") || el;
    const onEnter = () => tl.play();
    const onLeave = () => tl.reverse();

    trigger.addEventListener("mouseenter", onEnter);
    trigger.addEventListener("mouseleave", onLeave);
    trigger.addEventListener("focus", onEnter);
    trigger.addEventListener("blur", onLeave);

    return () => {
      trigger.removeEventListener("mouseenter", onEnter);
      trigger.removeEventListener("mouseleave", onLeave);
      trigger.removeEventListener("focus", onEnter);
      trigger.removeEventListener("blur", onLeave);
      tl.kill();
      splitPrimary.revert();
      splitSecondary.revert();
    };
  }, [children]);

  return (
    <span ref={rootRef} data-hover-char className={className}>
      <span className="hover-char-wrap" aria-hidden="true">
        <span className="hover-char-line is-primary">{children}</span>
        <span className="hover-char-line is-secondary">{children}</span>
      </span>
      <span className="sr-only">{children}</span>
    </span>
  );
}
