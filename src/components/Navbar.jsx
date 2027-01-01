import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Layers } from "lucide-react";
import { HoverChar } from "./HoverChar";
import { getMuted, playSfx, toggleMute } from "../utils/sfx";

const NAV_ITEMS = [
  { id: "top", label: "Home", href: "#top" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "about", label: "About me", href: "#about" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "contact", label: "Contact me", href: "#contact" },
];

export function Navbar({ loaderDone, exploded, onToggleExploded }) {
  const navRef = useRef(null);
  const [activeId, setActiveId] = useState("top");
  const [muted, setMuted] = useState(() => getMuted());

  useEffect(() => {
    const onMuteChange = () => setMuted(getMuted());
    window.addEventListener("sfx:mute-change", onMuteChange);
    return () => window.removeEventListener("sfx:mute-change", onMuteChange);
  }, []);

  useEffect(() => {
    if (!loaderDone || !navRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const links = navRef.current.querySelectorAll(".nav-desktop .nav-link, .nav-desktop .btn-volume, .nav-desktop .btn-explode-hud");
    const anim = gsap.fromTo(
      links,
      { y: -20, autoAlpha: 0 },
      { y: 0, autoAlpha: 1, duration: 0.65, stagger: 0.08, ease: "power3.out" }
    );
    return () => anim.kill();
  }, [loaderDone]);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (e, href, id) => {
    e.preventDefault();
    playSfx("click");
    setActiveId(id);
    if (id === "top") {
      window.lenis ? window.lenis.scrollTo(0) : window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const target = document.querySelector(href);
    if (target) {
      window.lenis ? window.lenis.scrollTo(target) : target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleToggleSound = () => {
    const nowMuted = toggleMute();
    setMuted(nowMuted);
    if (!nowMuted) playSfx("click");
  };

  const VolumeIcon = () => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className={muted ? "is-muted" : ""} aria-hidden="true">
      <rect x="2" y="6" width="1.33" height="4" fill="var(--color-primary)" />
      <rect x="4.67" y="4.67" width="1.33" height="1.33" fill="var(--color-primary)" />
      <rect x="3.33" y="5.33" width="1.33" height="1.33" fill="var(--color-primary)" />
      <rect x="4.67" y="10" width="1.33" height="1.33" fill="var(--color-primary)" />
      <rect x="3.33" y="9.33" width="1.33" height="1.33" fill="var(--color-primary)" />
      <rect x="6" y="11.33" width="1.33" height="1.33" fill="var(--color-primary)" />
      <rect x="7.33" y="12.67" width="1.33" height="1.33" fill="var(--color-primary)" />
      <rect x="6" y="3.33" width="1.33" height="1.33" fill="var(--color-primary)" />
      <rect x="7.33" y="2" width="1.33" height="1.33" fill="var(--color-primary)" />
      <rect x="11.33" y="4.67" width="1.33" height="1.33" fill="var(--color-primary)" />
      <rect x="11.33" y="10" width="1.33" height="1.33" fill="var(--color-primary)" />
      <rect x="12.67" y="6" width="1.33" height="4" fill="var(--color-primary)" />
      <rect x="8.67" y="2.67" width="1.33" height="10.67" fill="var(--color-primary)" />
      <path className="mute-line" d="M2 14L14 2" stroke="var(--color-primary)" strokeWidth="1.33" strokeLinecap="round" />
    </svg>
  );

  return (
    <>
      <nav ref={navRef} className="navbar" aria-label="Main Navigation">
        <div className="container nav-desktop">
          <div className="nav-contain main-grid-8">
            <div className="nav-left">
              <a
                href="#top"
                className={`nav-link ${activeId === "top" ? "active" : ""}`}
                onClick={(e) => handleNavClick(e, "#top", "top")}
              >
                <span className="num" />
                <HoverChar>Home</HoverChar>
              </a>
            </div>
            <div className="nav-middle">
              {NAV_ITEMS.slice(1).map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  className={`nav-link ${activeId === item.id ? "active" : ""}`}
                  onClick={(e) => handleNavClick(e, item.href, item.id)}
                >
                  <span className="num" />
                  <HoverChar>{item.label}</HoverChar>
                </a>
              ))}
            </div>
            <div className="nav-right">
              <button
                type="button"
                className={`btn-explode-hud ${exploded ? "active" : ""}`}
                aria-pressed={exploded}
                onClick={() => {
                  playSfx("click");
                  onToggleExploded();
                }}
              >
                <Layers size={13} />
                <span>{exploded ? "Exploded: On" : "Exploded View"}</span>
              </button>
              <button
                type="button"
                className="btn-volume"
                aria-label={muted ? "Unmute sound" : "Mute sound"}
                aria-pressed={!muted}
                onClick={handleToggleSound}
              >
                <VolumeIcon />
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="nav-mobile-wrapper">
        <nav className="nav-mobile" aria-label="Mobile Navigation">
          <div className="nav-mobile-main">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className={`nav-mobile-link ${activeId === item.id ? "active" : ""}`}
                onClick={(e) => handleNavClick(e, item.href, item.id)}
              >
                <span className="nav-mobile-link-text">{item.label}</span>
              </a>
            ))}
          </div>
          <div className="nav-mobile-vol">
            <button
              type="button"
              className="btn-volume"
              aria-label={muted ? "Unmute sound" : "Mute sound"}
              aria-pressed={!muted}
              onClick={handleToggleSound}
            >
              <VolumeIcon />
            </button>
          </div>
        </nav>
      </div>
    </>
  );
}
