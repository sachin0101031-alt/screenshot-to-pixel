import {
  animate,
  useInView,
  useReducedMotion,
  type AnimationPlaybackControls,
} from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { dayDusk } from "@/lib/site";
import { Headline } from "./Headline";

const clamp = (v: number) => Math.min(100, Math.max(0, v));

/** One home, photographed twice from the same spot. Drag, swipe or use the arrow keys. */
export function DayDusk() {
  const [pos, setPos] = useState(50);
  const frame = useRef<HTMLDivElement>(null);
  const handle = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const hint = useRef<AnimationPlaybackControls | null>(null);
  const reduced = useReducedMotion();
  const seen = useInView(frame, { once: true, amount: 0.55 });

  useEffect(() => {
    if (!seen || reduced) return;
    hint.current = animate(0, 1, {
      duration: 2.4,
      ease: "easeInOut",
      // One swing each way, settling back in the middle.
      onUpdate: (t) => setPos(50 + Math.sin(t * Math.PI * 2) * 22),
    });
    return () => hint.current?.stop();
  }, [seen, reduced]);

  const moveTo = (clientX: number) => {
    const rect = frame.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    setPos(clamp(((clientX - rect.left) / rect.width) * 100));
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    hint.current?.stop();
    dragging.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    handle.current?.focus({ preventScroll: true });
    moveTo(e.clientX);
  };
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (dragging.current) moveTo(e.clientX);
  };
  const stop = () => {
    dragging.current = false;
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 10 : 2;
    const next: Record<string, number> = {
      ArrowLeft: pos - step,
      ArrowDown: pos - step,
      ArrowRight: pos + step,
      ArrowUp: pos + step,
      PageDown: pos - 10,
      PageUp: pos + 10,
      Home: 0,
      End: 100,
    };
    const value = next[e.key];
    if (value === undefined) return;
    e.preventDefault();
    hint.current?.stop();
    setPos(clamp(value));
  };

  return (
    <section aria-labelledby="light-title" className="bg-paper">
      <div className="shell grid grid-cols-1 items-end gap-y-5 pb-8 pt-16 lg:grid-cols-12 lg:gap-x-8 lg:pb-12 lg:pt-24">
        <Headline
          id="light-title"
          className="font-serif text-[clamp(44px,6.4vw,96px)] font-light leading-none tracking-[-0.02em] lg:col-span-8"
        >
          See it in its best light.
        </Headline>
        <p className="max-w-[30ch] text-taupe lg:col-span-3 lg:col-start-10 lg:pb-3">
          Drag the line to compare the same home in daylight and at dusk.
        </p>
      </div>

      <div
        ref={frame}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={stop}
        onPointerCancel={stop}
        className="relative aspect-[4/5] w-full cursor-ew-resize touch-pan-y overflow-hidden bg-ink select-none sm:aspect-[16/9] lg:max-h-[88svh]"
      >
        <img
          src={dayDusk.dusk.src}
          alt={dayDusk.dusk.alt}
          width={dayDusk.dusk.width}
          height={dayDusk.dusk.height}
          sizes="100vw"
          loading="lazy"
          decoding="async"
          draggable={false}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <img
          src={dayDusk.day.src}
          alt={dayDusk.day.alt}
          width={dayDusk.day.width}
          height={dayDusk.day.height}
          sizes="100vw"
          loading="lazy"
          decoding="async"
          draggable={false}
          className="absolute inset-0 h-full w-full object-cover"
          style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
        />
        <p className="eyebrow pointer-events-none absolute left-0 top-0 bg-paper px-4 py-3 text-[11px] text-ink">
          Day
        </p>
        <p className="eyebrow pointer-events-none absolute right-0 top-0 bg-ink px-4 py-3 text-[11px] text-paper">
          Dusk
        </p>
        <div
          ref={handle}
          role="slider"
          tabIndex={0}
          aria-label="Compare daylight and dusk"
          aria-orientation="horizontal"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(pos)}
          aria-valuetext={`${Math.round(pos)}% daylight, ${100 - Math.round(pos)}% dusk`}
          onKeyDown={onKeyDown}
          className="group absolute inset-y-0 w-px bg-paper outline-hidden"
          style={{ left: `${pos}%` }}
        >
          <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center bg-paper text-ink outline-offset-4 outline-paper group-focus-visible:outline-2">
            <ArrowLeft strokeWidth={1} className="size-5" />
            <ArrowRight strokeWidth={1} className="size-5" />
          </span>
        </div>
      </div>
    </section>
  );
}
