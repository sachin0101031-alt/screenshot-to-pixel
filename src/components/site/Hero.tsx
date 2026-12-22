import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { agent, portraits } from "@/lib/site";
import { EASE } from "./Reveal";

const lines = ["Find the home", "that feels like yours."];

export function Hero() {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const [desktop, setDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const sync = () => setDesktop(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const drift = useTransform(scrollYProgress, [0, 1], ["0%", "6%"]);
  const parallax = desktop && !reduced;

  // Reduced motion is handled in CSS ([data-reveal]) so server and browser render the same markup.
  const rise = (i: number) => ({
    initial: { y: "105%" },
    animate: { y: "0%" },
    transition: { duration: 0.9, ease: EASE, delay: 0.25 + i * 0.14 },
  });
  const fade = (delay: number) => ({
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: EASE, delay },
  });

  return (
    <section
      ref={ref}
      id="top"
      aria-labelledby="hero-title"
      className="relative flex flex-col lg:min-h-[max(100svh,720px)] lg:justify-end"
    >
      {/* Portrait: first on mobile, runs to the right screen edge on desktop */}
      <motion.div
        data-reveal
        className="relative mt-(--header-h) h-[40svh] min-h-[280px] w-full overflow-hidden bg-sand lg:absolute lg:inset-y-0 lg:right-0 lg:mt-0 lg:h-auto lg:w-[45vw]"
        initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
        animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
        transition={{ duration: 1.1, ease: EASE, delay: 0.1 }}
      >
        <motion.img
          data-reveal
          initial={{ scale: 1.14 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.2, ease: EASE, delay: 0.1 }}
          src={portraits.hero.src}
          alt={portraits.hero.alt}
          width={portraits.hero.width}
          height={portraits.hero.height}
          fetchPriority="high"
          loading="eager"
          decoding="async"
          sizes="(min-width: 1024px) 45vw, 100vw"
          className="h-full w-full object-cover lg:h-[106%]"
          style={{
            objectPosition: portraits.hero.position,
            ...(parallax ? { y: drift } : {}),
          }}
        />
      </motion.div>

      <div className="shell relative z-10 pb-14 pt-9 lg:pb-[clamp(72px,11vh,128px)] lg:pt-[calc(var(--header-h)+64px)]">
        <motion.p
          data-reveal
          className="eyebrow flex items-center gap-4 text-taupe"
          {...fade(0.15)}
        >
          <span aria-hidden="true" className="h-px w-10 bg-stone" />
          {agent.area}
        </motion.p>

        <h1 id="hero-title" className="display-hero mt-6 lg:mt-9">
          {lines.map((line, i) => (
            <span key={line} className="-mb-[0.14em] block overflow-hidden pb-[0.14em]">
              <motion.span data-reveal className="block" {...rise(i)}>
                {line}
                {i < lines.length - 1 ? " " : ""}
              </motion.span>
            </span>
          ))}
        </h1>

        <div className="mt-7 lg:mt-12 lg:grid lg:grid-cols-12 lg:gap-x-8">
          <motion.p
            data-reveal
            className="max-w-[34ch] text-taupe lg:col-span-4 lg:col-start-1"
            {...fade(0.65)}
          >
            Personal real estate guidance for buyers and sellers in Woodbridge and the surrounding
            area.
          </motion.p>
          <motion.div
            data-reveal
            className="mt-8 flex flex-wrap items-center gap-x-9 gap-y-5 lg:col-span-7 lg:col-start-1 lg:mt-10"
            {...fade(0.8)}
          >
            <a href="#contact" className="btn-primary w-full sm:w-auto">
              Book a consultation
            </a>
            <a href="#homes" className="link-line">
              View homes
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
