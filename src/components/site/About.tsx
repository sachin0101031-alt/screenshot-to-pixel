import { useEffect, useRef } from "react";
import { gsap, MOTION_OK, setupMotion } from "@/lib/motion";
import { agent, portraits } from "@/lib/site";
import { Headline } from "./Headline";
import { Reveal } from "./Reveal";

export function About() {
  const frame = useRef<HTMLDivElement>(null);
  const door = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLImageElement>(null);
  const photo = portraits.about;

  // The portrait opens like a doorway as it scrolls into view.
  useEffect(() => {
    setupMotion();
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      gsap
        .timeline({
          scrollTrigger: { trigger: frame.current, start: "top 92%", end: "top 40%", scrub: true },
        })
        .fromTo(
          door.current,
          { clipPath: "inset(0% 46% 0% 46%)" },
          { clipPath: "inset(0% 0% 0% 0%)", ease: "none" },
          0,
        )
        .fromTo(img.current, { scale: 1.2 }, { scale: 1, ease: "none" }, 0);
    });
    return () => mm.revert();
  }, []);

  return (
    <section id="about" aria-labelledby="about-title" className="bg-sand">
      <div className="shell grid grid-cols-1 items-end gap-y-12 py-16 lg:grid-cols-12 lg:gap-x-8 lg:py-24">
        <div className="lg:col-span-5">
          <div
            ref={frame}
            className="relative mx-auto aspect-[3/4] w-full max-w-[520px] border border-stone p-2 lg:mx-0 lg:aspect-auto lg:h-[min(86svh,900px)] lg:min-h-[600px] lg:max-w-none lg:p-3"
          >
            <div ref={door} className="h-full w-full overflow-hidden bg-paper">
              <img
                ref={img}
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                sizes="(min-width: 1024px) 40vw, 100vw"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
                style={{ objectPosition: photo.position ?? "50% 50%" }}
              />
            </div>
            <span
              aria-hidden="true"
              className="absolute -inset-x-4 -bottom-px h-px bg-stone lg:-inset-x-8"
            />
          </div>
        </div>

        <div className="lg:col-span-6 lg:col-start-7 lg:pb-10 xl:col-span-5 xl:col-start-8">
          <p className="eyebrow flex items-center gap-4 text-taupe">
            <span aria-hidden="true" className="h-px w-10 bg-stone" />
            {agent.role}
          </p>
          <Headline
            id="about-title"
            className="mt-6 font-serif text-[clamp(56px,8.4vw,132px)] font-light leading-[0.95] tracking-[-0.025em]"
          >
            Meet Chiara
          </Headline>
          <Reveal delay={0.1}>
            <p className="measure mt-8 lg:mt-10">
              I believe good real estate advice starts with listening. My role is to understand what
              matters to you, explain every step clearly and help you move forward with confidence.
            </p>
            <p className="mt-8 font-serif text-[28px] italic leading-none lg:text-[32px]">
              {agent.name}
            </p>
            <a href="#contact" className="link-line mt-10">
              Book a consultation
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
