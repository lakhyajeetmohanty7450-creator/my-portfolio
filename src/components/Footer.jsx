import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";
import { HoverChar } from "./HoverChar";
import { PORTFOLIO_DATA } from "../data/portfolioData";
import { playSfx } from "../utils/sfx";

gsap.registerPlugin(ScrollTrigger);

export function Footer() {
  const footerRef = useRef(null);
  const pageNameRef = useRef(null);
  const titleRef = useRef(null);
  const infoRef = useRef(null);
  const [istTime, setIstTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      try {
        const now = new Date();
        const formatted = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }).format(now);
        setIstTime(`IST - ${formatted}`);
      } catch {
        setIstTime("IST");
      }
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const footer = footerRef.current;
    const pageName = pageNameRef.current;
    if (!footer || !pageName || typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(pageName, { "--fill-progress": "100%" });
      return;
    }

    const titleSplit = titleRef.current ? new SplitType(titleRef.current, { types: "lines", lineClass: "split-line" }) : null;
    const infoSplit = infoRef.current ? new SplitType(infoRef.current, { types: "lines", lineClass: "split-line" }) : null;

    if (titleSplit?.lines) gsap.set(titleSplit.lines, { yPercent: 110, autoAlpha: 0 });
    if (infoSplit?.lines) gsap.set(infoSplit.lines, { yPercent: 110, autoAlpha: 0 });

    const topSt = ScrollTrigger.create({
      trigger: footer.querySelector(".footer-top"),
      start: "top 85%",
      once: true,
      onEnter: () => {
        if (titleSplit?.lines) {
          gsap.to(titleSplit.lines, { yPercent: 0, autoAlpha: 1, duration: 0.8, stagger: 0.1, ease: "power3.out" });
        }
        if (infoSplit?.lines) {
          gsap.to(infoSplit.lines, { yPercent: 0, autoAlpha: 1, duration: 0.8, stagger: 0.05, ease: "power3.out", delay: 0.2 });
        }
      },
    });

    const fillTl = gsap.timeline({
      scrollTrigger: {
        trigger: footer,
        start: "bottom bottom",
        end: "+=700",
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
        scrub: true,
        invalidateOnRefresh: true,
      },
    });
    fillTl.fromTo(pageName, { "--fill-progress": "0%" }, { "--fill-progress": "100%", ease: "none", duration: 1 }, 0);

    return () => {
      topSt.kill();
      fillTl.scrollTrigger?.kill();
      fillTl.kill();
      titleSplit?.revert();
      infoSplit?.revert();
    };
  }, []);

  const handleToTop = (e) => {
    e.preventDefault();
    playSfx("click");
    window.lenis ? window.lenis.scrollTo(0) : window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer ref={footerRef} className="footer" data-theme-change="theme-1">
      <div className="container">
        <div className="footer-top main-grid-8">
          <div className="footer-top-left">
            <h2 ref={titleRef}>
              Let&apos;s work
              <br />
              <em>together</em>
            </h2>
          </div>
          <div className="footer-top-right">
            <p ref={infoRef} className="footer-top-info">
              {PORTFOLIO_DATA.contact.availabilityNote}
            </p>
            <a
              href="#contact"
              className="btn-primary"
              onClick={(e) => {
                e.preventDefault();
                playSfx("click");
                const el = document.getElementById("contact");
                if (el) window.lenis ? window.lenis.scrollTo(el) : el.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Contact me
            </a>
          </div>
        </div>

        <div className="footer-middle">
          <div ref={pageNameRef} className="footer-page-name">
            <span className="sr-only">{PORTFOLIO_DATA.name}</span>
            <span className="text-stroke" aria-hidden="true">
              L<em>a</em>khyaj<em>ee</em>t M<em>o</em>h<em>a</em>nty
            </span>
            <span className="text-fill" aria-hidden="true">
              L<em>a</em>khyaj<em>ee</em>t M<em>o</em>h<em>a</em>nty
            </span>
          </div>

          <div className="footer-boxes main-grid-8" aria-hidden="true">
            {Array.from({ length: 24 }).map((_, i) => (
              <div key={i} className="grid-box" />
            ))}
          </div>
        </div>

        <div className="footer-bottom main-grid-8">
          <div className="footer-bottom-left">
            <p className="copyright">&copy; {new Date().getFullYear()} {PORTFOLIO_DATA.name}. All rights reserved.</p>
          </div>
          <div className="footer-bottom-right">
            <div className="footer-socials">
              <a href={`mailto:${PORTFOLIO_DATA.contact.email}`} onClick={() => playSfx("click")}>
                <HoverChar>Email</HoverChar>
              </a>
              <a
                href={PORTFOLIO_DATA.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playSfx("click")}
              >
                <HoverChar>GitHub</HoverChar>
              </a>
              <a
                href={PORTFOLIO_DATA.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playSfx("click")}
              >
                <HoverChar>LinkedIn</HoverChar>
              </a>
            </div>
            <div className="footer-info">
              <a href="#top" className="btn-to-top" onClick={handleToTop}>
                <HoverChar>To top</HoverChar>
              </a>
              <time className="time">{istTime}</time>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
