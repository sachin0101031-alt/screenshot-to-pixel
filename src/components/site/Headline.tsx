import { createElement, useEffect, useRef, type ReactNode } from "react";
import { gsap, MOTION_OK, SplitText, setupMotion } from "@/lib/motion";

type Props = {
  children: ReactNode;
  as?: "h2" | "h3" | "p";
  id?: string;
  className?: string;
};

/**
 * A heading whose lines rise in one after another when it scrolls into view.
 * The text is in the page from the start, so it stays readable if scripts fail.
 */
export function Headline({ children, as = "h2", id, className }: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    setupMotion();
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      // Hidden or already on screen: leave it as it is.
      if (el.offsetParent === null || el.getBoundingClientRect().top < window.innerHeight * 0.9)
        return;
      const split = SplitText.create(el, {
        type: "lines",
        mask: "lines",
        linesClass: "hl-line",
        autoSplit: true,
        onSplit: (self) =>
          gsap.from(self.lines, {
            yPercent: 110,
            duration: 0.9,
            stagger: 0.09,
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          }),
      });
      return () => split.revert();
    });
    return () => mm.revert();
  }, []);

  return createElement(as, { ref, id, className }, children);
}
