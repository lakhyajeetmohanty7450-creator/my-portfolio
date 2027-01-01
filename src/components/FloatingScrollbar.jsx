import { useEffect, useRef } from "react";

export function FloatingScrollbar() {
  const wrapRef = useRef(null);
  const trackRef = useRef(null);
  const thumbRef = useRef(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const track = trackRef.current;
    const thumb = thumbRef.current;
    if (!wrap || !track || !thumb) return;

    let hideTimer = null;
    let isDragging = false;
    let startY = 0;
    let startThumbTop = 0;

    const showBar = () => {
      wrap.classList.add("is-visible");
      if (hideTimer) clearTimeout(hideTimer);
      if (!isDragging) {
        hideTimer = setTimeout(() => wrap.classList.remove("is-visible"), 1100);
      }
    };

    const updateThumb = () => {
      const lenis = window.lenis;
      const scroll = lenis ? lenis.scroll : window.scrollY;
      const limit = lenis ? lenis.limit : document.documentElement.scrollHeight - window.innerHeight;
      if (!limit || limit <= 10) {
        wrap.style.display = "none";
        return;
      }
      wrap.style.display = "";
      const maxTop = track.clientHeight - thumb.clientHeight;
      const y = Math.max(0, Math.min(1, scroll / limit)) * maxTop;
      thumb.style.transform = `translate3d(0, ${y}px, 0)`;
    };

    const onScroll = () => {
      updateThumb();
      showBar();
    };

    const onMouseMoveEdge = (e) => {
      if (window.innerWidth - e.clientX < 100) showBar();
    };

    const onTrackClick = (e) => {
      if (e.target === thumb || isDragging) return;
      const rect = track.getBoundingClientRect();
      const maxTop = rect.height - thumb.clientHeight;
      const targetTop = Math.max(0, Math.min(maxTop, e.clientY - rect.top - thumb.clientHeight / 2));
      const ratio = maxTop > 0 ? targetTop / maxTop : 0;
      const lenis = window.lenis;
      if (lenis) {
        lenis.scrollTo(ratio * lenis.limit, { duration: 0.9 });
      } else {
        window.scrollTo({
          top: ratio * (document.documentElement.scrollHeight - window.innerHeight),
          behavior: "smooth",
        });
      }
      showBar();
    };

    const onPointerDown = (e) => {
      if (e.button !== 0) return;
      e.preventDefault();
      e.stopPropagation();
      isDragging = true;
      startY = e.clientY;
      const maxTop = track.clientHeight - thumb.clientHeight;
      const lenis = window.lenis;
      const scroll = lenis ? lenis.scroll : window.scrollY;
      const limit = lenis ? lenis.limit : document.documentElement.scrollHeight - window.innerHeight;
      startThumbTop = (limit > 0 ? scroll / limit : 0) * maxTop;

      document.documentElement.classList.add("scrollbar-grabbing");
      thumb.classList.add("is-dragging");
      wrap.classList.add("is-visible");

      const onMove = (ev) => {
        if (!isDragging) return;
        const nextTop = Math.max(0, Math.min(maxTop, startThumbTop + (ev.clientY - startY)));
        const ratio = maxTop > 0 ? nextTop / maxTop : 0;
        const activeLenis = window.lenis;
        if (activeLenis) {
          activeLenis.scrollTo(ratio * activeLenis.limit, { immediate: true });
        } else {
          window.scrollTo(0, ratio * (document.documentElement.scrollHeight - window.innerHeight));
        }
      };

      const onUp = () => {
        isDragging = false;
        document.documentElement.classList.remove("scrollbar-grabbing");
        thumb.classList.remove("is-dragging");
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
        showBar();
      };

      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerup", onUp);
    };

    const attachLenis = () => {
      if (window.lenis) {
        window.lenis.on("scroll", onScroll);
      } else {
        window.addEventListener("scroll", onScroll, { passive: true });
      }
    };

    attachLenis();
    updateThumb();
    track.addEventListener("click", onTrackClick);
    thumb.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("mousemove", onMouseMoveEdge, { passive: true });
    window.addEventListener("resize", updateThumb, { passive: true });

    return () => {
      if (hideTimer) clearTimeout(hideTimer);
      window.lenis?.off?.("scroll", onScroll);
      window.removeEventListener("scroll", onScroll);
      track.removeEventListener("click", onTrackClick);
      thumb.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("mousemove", onMouseMoveEdge);
      window.removeEventListener("resize", updateThumb);
    };
  }, []);

  return (
    <div ref={wrapRef} id="floating-scrollbar" className="floating-scrollbar" aria-hidden="true">
      <div ref={trackRef} className="scrollbar-track">
        <div ref={thumbRef} className="scrollbar-thumb" />
      </div>
    </div>
  );
}
