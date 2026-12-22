import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import type Lenis from "lenis";

/** Motion only runs for visitors who have not asked for reduced motion. */
export const MOTION_OK = "(prefers-reduced-motion: no-preference)";

let ready = false;

/** Registers the plugins and the one easing curve the whole site uses. Safe to call often. */
export function setupMotion() {
  if (ready || typeof window === "undefined") return;
  gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase);
  CustomEase.create("editorial", "0.22,0.61,0.36,1");
  gsap.defaults({ ease: "editorial", duration: 0.9 });
  ready = true;
}

let lenis: Lenis | null = null;

export function setLenis(instance: Lenis | null) {
  lenis = instance;
}

/** Scrolls the page to a pixel position, smoothly when smooth scrolling is running. */
export function scrollPageTo(y: number) {
  if (lenis) lenis.scrollTo(y);
  else window.scrollTo({ top: y });
}

export { gsap, ScrollTrigger, SplitText };
