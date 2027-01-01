import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function setTheme(theme) {
  if (typeof document !== "undefined" && theme) {
    document.documentElement.dataset.theme = theme;
  }
}

export function initThemeTriggers() {
  if (typeof window === "undefined") return () => {};
  if (!document.documentElement.dataset.theme) {
    setTheme("theme-1");
  }

  const triggers = [];
  const elements = Array.from(document.querySelectorAll("[data-theme-change]"));
  elements.forEach((el) => {
    const targetTheme = el.getAttribute("data-theme-change");
    if (!targetTheme) return;
    const st = ScrollTrigger.create({
      trigger: el,
      start: "top 50%",
      end: "bottom 50%",
      onEnter: () => setTheme(targetTheme),
      onEnterBack: () => setTheme(targetTheme),
    });
    triggers.push(st);
  });

  return () => {
    triggers.forEach((st) => st.kill());
  };
}
