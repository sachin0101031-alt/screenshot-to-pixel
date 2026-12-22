import Lenis from "lenis";
import { useEffect } from "react";
import { gsap, MOTION_OK, ScrollTrigger, setLenis, setupMotion } from "@/lib/motion";

/** Smooth page scrolling, driven by the same clock as the scroll animations. */
export function SmoothScroll() {
  useEffect(() => {
    setupMotion();
    const refresh = () => ScrollTrigger.refresh();
    void document.fonts?.ready.then(refresh);
    window.addEventListener("load", refresh);

    if (!window.matchMedia(MOTION_OK).matches) {
      return () => window.removeEventListener("load", refresh);
    }

    const lenis = new Lenis({ anchors: true, lerp: 0.1 });
    setLenis(lenis);
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Panels and menus lock the page; smooth scrolling pauses while one is open.
    const body = document.body;
    const sync = () => (body.hasAttribute("data-scroll-locked") ? lenis.stop() : lenis.start());
    const observer = new MutationObserver(sync);
    observer.observe(body, { attributes: true, attributeFilter: ["data-scroll-locked"] });

    return () => {
      window.removeEventListener("load", refresh);
      observer.disconnect();
      gsap.ticker.remove(tick);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  return null;
}
