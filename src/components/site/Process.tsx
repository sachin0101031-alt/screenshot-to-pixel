import { useEffect, useRef, useState } from "react";
import { gsap, MOTION_OK, ScrollTrigger, setupMotion } from "@/lib/motion";
import { processSteps } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Headline } from "./Headline";

const TALL = `(min-width: 1024px) and (min-height: 700px) and ${MOTION_OK}`;
const NARROW = `(max-width: 1023.98px) and ${MOTION_OK}`;

/* Floor plan geometry (viewBox 640 x 520). The route enters at the bottom left and leaves bottom right. */
const ROUTE = "M220 520 L220 350 L220 130 L520 130 L520 350 L520 520";
const ROUTE_LENGTH = 1080;
const STOPS = [170, 390, 690, 910].map((d) => d / ROUTE_LENGTH);
const ROOMS = [
  { x: 20, y: 240, w: 280, h: 220, node: [220, 350], label: [44, 286] },
  { x: 20, y: 20, w: 280, h: 220, node: [220, 130], label: [44, 66] },
  { x: 300, y: 20, w: 320, h: 220, node: [520, 130], label: [324, 66] },
  { x: 300, y: 240, w: 320, h: 220, node: [520, 350], label: [324, 286] },
] as const;

export function Process() {
  const section = useRef<HTMLElement>(null);
  const route = useRef<SVGPathElement>(null);
  const list = useRef<HTMLOListElement>(null);
  const rail = useRef<HTMLSpanElement>(null);
  // Every room is lit until scroll animation takes over, so nothing depends on scripts.
  const [lit, setLit] = useState<number>(processSteps.length);

  useEffect(() => {
    setupMotion();
    const mm = gsap.matchMedia();

    mm.add(TALL, () => {
      const path = route.current;
      if (!section.current || !path) return;
      const apply = (v: number) => {
        path.style.strokeDashoffset = String(1 - v);
        setLit(STOPS.filter((s) => v >= s).length);
      };
      const st = ScrollTrigger.create({
        trigger: section.current,
        start: "top 40%",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => apply(self.progress),
        onRefresh: (self) => apply(self.progress),
      });
      apply(st.progress);
      return () => {
        path.style.strokeDashoffset = "0";
        setLit(processSteps.length);
      };
    });

    mm.add(NARROW, () => {
      const line = rail.current;
      if (!list.current || !line) return;
      const count = processSteps.length;
      const apply = (v: number) => {
        line.style.transform = `scaleY(${v})`;
        setLit(processSteps.filter((_, i) => v >= (i + 0.35) / count).length);
      };
      const st = ScrollTrigger.create({
        trigger: list.current,
        start: "top 72%",
        end: "bottom 62%",
        scrub: true,
        onUpdate: (self) => apply(self.progress),
        onRefresh: (self) => apply(self.progress),
      });
      apply(st.progress);
      return () => {
        line.style.transform = "";
        setLit(processSteps.length);
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={section}
      aria-labelledby="process-title"
      className="process-tall relative bg-ink text-paper"
    >
      <div className="py-16 lg:sticky lg:top-0 lg:flex lg:h-svh lg:min-h-[700px] lg:items-center lg:pb-10 lg:pt-(--header-h)">
        <div className="shell grid grid-cols-1 lg:grid-cols-12 lg:items-center lg:gap-x-8">
          <div className="hidden lg:col-span-7 lg:block">
            <svg
              viewBox="0 0 640 520"
              fill="none"
              aria-hidden="true"
              className="mx-auto block max-h-[72svh] w-full"
            >
              {ROOMS.map((room, i) => (
                <rect
                  key={i}
                  x={room.x}
                  y={room.y}
                  width={room.w}
                  height={room.h}
                  fill="var(--paper)"
                  className="transition-opacity duration-[900ms] ease-editorial"
                  opacity={i < lit ? 0.09 : 0}
                />
              ))}
              <g stroke="var(--stone)" strokeWidth="1" vectorEffect="non-scaling-stroke">
                {/* Outer walls, with the front door bottom left and the way out bottom right */}
                <path d="M190 460 H20 V20 H620 V460 H550 M490 460 H250" />
                {/* Inner walls and openings */}
                <path d="M20 240 H190 M250 240 H490 M550 240 H620 M300 20 V100 M300 160 V460" />
                {/* Door swings */}
                <path
                  d="M250 460 V400 M250 400 A60 60 0 0 0 190 460 M550 460 V400 M550 400 A60 60 0 0 0 490 460"
                  opacity="0.55"
                />
                <path
                  d="M250 240 V180 M250 180 A60 60 0 0 0 190 240 M300 100 H360 M360 100 A60 60 0 0 1 300 160 M550 240 V300 M550 300 A60 60 0 0 1 490 240"
                  opacity="0.55"
                />
                {/* Windows */}
                <path
                  d="M60 26 H160 M400 26 H560 M26 300 V410 M26 70 V180 M614 70 V180 M614 300 V410"
                  opacity="0.55"
                />
              </g>
              <path
                ref={route}
                d={ROUTE}
                pathLength={1}
                stroke="var(--sand)"
                strokeWidth="1.5"
                strokeDasharray="1"
                strokeDashoffset="0"
                vectorEffect="non-scaling-stroke"
              />
              {ROOMS.map((room, i) => {
                const on = i < lit;
                return (
                  <g
                    key={i}
                    className="transition-opacity duration-[900ms] ease-editorial"
                    opacity={on ? 1 : 0.5}
                  >
                    <rect
                      x={room.node[0] - 4}
                      y={room.node[1] - 4}
                      width="8"
                      height="8"
                      fill={on ? "var(--paper)" : "var(--stone)"}
                    />
                    <text
                      x={room.label[0]}
                      y={room.label[1]}
                      fill="var(--sand)"
                      fontSize="11"
                      letterSpacing="2.4"
                      className="font-sans font-medium"
                    >
                      0{i + 1}
                    </text>
                    <text
                      x={room.label[0]}
                      y={room.label[1] + 30}
                      fill="var(--paper)"
                      fontSize="24"
                      className="font-serif font-light"
                    >
                      {processSteps[i]?.title}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="lg:col-span-4 lg:col-start-9">
            <p className="eyebrow flex items-center gap-4 text-sand">
              <span aria-hidden="true" className="h-px w-10 bg-stone" />
              How it works
            </p>
            <Headline
              id="process-title"
              className="display-section mt-5 max-w-[12ch] lg:max-w-[14ch] lg:text-[clamp(34px,3.2vw,48px)]"
            >
              A simple, considered process
            </Headline>
            <ol ref={list} className="relative mt-9 border-t border-stone lg:mt-8">
              <span
                ref={rail}
                aria-hidden="true"
                className="absolute bottom-0 left-8 top-0 z-10 w-px origin-top bg-sand lg:hidden"
              />
              {processSteps.map((step, i) => {
                const on = i < lit;
                return (
                  <li
                    key={step.title}
                    className="grid grid-cols-[64px_minmax(0,1fr)] gap-x-5 lg:grid-cols-[2.75rem_minmax(0,1fr)] lg:gap-x-3"
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "relative border-x border-b border-stone transition-colors duration-[900ms] ease-editorial lg:hidden",
                        on ? "bg-paper/10" : "bg-transparent",
                      )}
                    >
                      <span className="absolute left-2 top-2 text-[10px] font-medium tracking-[0.18em] text-sand">
                        0{i + 1}
                      </span>
                      <span className="absolute -bottom-px left-1/2 h-px w-5 -translate-x-1/2 bg-ink" />
                    </span>
                    <span
                      aria-hidden="true"
                      className="hidden border-b border-line pt-6 text-[12px] font-medium tracking-[0.2em] text-sand lg:block"
                    >
                      0{i + 1}
                    </span>
                    <div
                      className={cn(
                        "border-b border-line py-6 transition-opacity duration-[900ms] ease-editorial lg:py-5",
                        on ? "opacity-100" : "opacity-50",
                      )}
                    >
                      <h3 className="font-serif text-[clamp(26px,2.2vw,32px)] font-light leading-[1.1]">
                        {step.title}
                      </h3>
                      <p className="mt-2 max-w-[36ch] text-[16px] leading-[1.6] text-sand">
                        {step.text}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
