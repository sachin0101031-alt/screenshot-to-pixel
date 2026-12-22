import { motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import type { SitePhoto } from "@/lib/site";

export const EASE = [0.22, 0.61, 0.36, 1] as const;

/*
 * Scroll reveals are armed only after the page is interactive and only for elements
 * still below the fold. Server-rendered HTML is therefore fully visible, so content
 * never stays hidden if scripts or animation fail.
 */
function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const reduced = useReducedMotion();
  const inView = useInView(ref, { once: true, margin: "0px 0px -8% 0px" });
  const [armed, setArmed] = useState(false);

  useEffect(() => {
    if (reduced || !ref.current) return;
    if (ref.current.getBoundingClientRect().top > window.innerHeight * 0.92) setArmed(true);
  }, [reduced]);

  return { ref, hidden: armed && !inView };
}

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "li" | "section" | "header";
};

/** Fades content up by 20px, once, when it scrolls into view. */
export function Reveal({ children, className, delay = 0, as = "div" }: RevealProps) {
  const { ref, hidden } = useReveal<HTMLDivElement>();
  const Tag = motion[as] as typeof motion.div;
  return (
    <Tag
      ref={ref}
      className={className}
      initial={false}
      animate={
        hidden
          ? { opacity: 0, y: 20, transition: { duration: 0 } }
          : { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE, delay } }
      }
    >
      {children}
    </Tag>
  );
}

type PhotoProps = {
  photo: SitePhoto;
  className?: string;
  imgClassName?: string;
  sizes?: string;
  priority?: boolean;
  delay?: number;
};

/** An image that uncovers with a soft upward mask, once, when it scrolls into view. */
export function RevealPhoto({
  photo,
  className,
  imgClassName,
  sizes,
  priority,
  delay = 0,
}: PhotoProps) {
  const { ref, hidden } = useReveal<HTMLDivElement>();
  return (
    <motion.div
      ref={ref}
      className={cn("overflow-hidden bg-sand", className)}
      initial={false}
      animate={
        hidden
          ? { clipPath: "inset(0% 0% 100% 0%)", transition: { duration: 0 } }
          : { clipPath: "inset(0% 0% 0% 0%)", transition: { duration: 0.9, ease: EASE, delay } }
      }
    >
      <motion.div
        className="h-full w-full"
        initial={false}
        animate={
          hidden
            ? { scale: 1.06, transition: { duration: 0 } }
            : { scale: 1, transition: { duration: 1.2, ease: EASE, delay } }
        }
      >
        <img
          src={photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          sizes={sizes}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          className={cn("h-full w-full object-cover", imgClassName)}
          style={{ objectPosition: photo.position ?? "50% 50%" }}
        />
      </motion.div>
    </motion.div>
  );
}
