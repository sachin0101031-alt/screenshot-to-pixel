import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useState } from "react";
import { stories } from "@/lib/site";
import { cn } from "@/lib/utils";
import { EASE, Reveal } from "./Reveal";

export function Stories() {
  const [index, setIndex] = useState(0);
  const reduced = useReducedMotion();
  const count = stories.length;
  const story = stories[index] ?? stories[0];
  const step = (d: number) => setIndex((i) => (i + d + count) % count);
  if (!story) return null;

  return (
    <section aria-labelledby="stories-title" className="bg-ink text-paper">
      <div className="shell section-y grid grid-cols-1 gap-y-12 lg:grid-cols-12 lg:gap-x-8">
        <Reveal className="lg:col-span-3">
          <h2 id="stories-title" className="eyebrow flex items-center gap-4 text-sand">
            <span aria-hidden="true" className="h-px w-10 bg-stone" />
            Client stories
          </h2>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-9">
          <div role="group" aria-roledescription="carousel" aria-label="Client stories">
            <div aria-live="polite" className="min-h-[160px] md:min-h-[200px] lg:min-h-[270px]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.figure
                  key={index}
                  initial={reduced ? false : { opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? { opacity: 1 } : { opacity: 0, y: -12 }}
                  transition={{ duration: reduced ? 0 : 0.6, ease: EASE }}
                >
                  <blockquote className="font-serif text-[clamp(36px,5.6vw,84px)] font-light italic leading-[1.08] tracking-[-0.015em]">
                    &ldquo;{story.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-8 text-[13px] font-medium uppercase tracking-[0.2em] text-sand lg:mt-10">
                    {story.name}
                  </figcaption>
                </motion.figure>
              </AnimatePresence>
            </div>

            <div
              className={cn(
                "mt-10 flex items-center justify-between border-t border-stone pt-6",
                count < 2 && "hidden",
              )}
            >
              <p className="text-[13px] tracking-[0.2em] text-sand">
                {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label="Previous story"
                  className="flex h-12 w-12 cursor-pointer items-center justify-center text-paper transition-colors duration-500 hover:text-stone"
                >
                  <ArrowLeft strokeWidth={1} className="size-8" />
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label="Next story"
                  className="flex h-12 w-12 cursor-pointer items-center justify-center text-paper transition-colors duration-500 hover:text-stone"
                >
                  <ArrowRight strokeWidth={1} className="size-8" />
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
