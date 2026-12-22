import { services } from "@/lib/site";
import type { Intent } from "@/lib/consultation";
import { cn } from "@/lib/utils";
import { Reveal, RevealPhoto } from "./Reveal";

export function BuySell({ onChoose }: { onChoose: (intent: Intent) => void }) {
  return (
    <section aria-label="Buying and selling" className="pb-20 lg:pb-[140px]">
      <div className="shell grid grid-cols-1 items-start gap-y-14 md:grid-cols-12 md:gap-x-8">
        {services.map((s, i) => (
          <article
            key={s.id}
            id={s.id}
            className={cn(
              "service-panel group relative",
              i === 0 ? "md:col-span-7" : "md:col-span-5 md:mt-[22%]",
            )}
          >
            <RevealPhoto
              photo={s.photo}
              delay={i * 0.12}
              sizes="(min-width: 768px) 50vw, 100vw"
              className={i === 0 ? "aspect-[4/5] md:aspect-[5/6]" : "aspect-[4/5] md:aspect-[4/5]"}
              imgClassName="service-panel-img"
            />
            <Reveal
              delay={0.15 + i * 0.12}
              className="relative -mt-16 mr-6 bg-paper pr-6 pt-6 lg:absolute lg:bottom-0 lg:left-0 lg:mr-0 lg:mt-0 lg:w-[min(84%,400px)] lg:p-10 lg:pb-0 lg:pl-0"
            >
              <p className="eyebrow text-taupe">0{i + 1}</p>
              <h2 className="mt-3 font-serif text-[clamp(44px,5vw,72px)] font-light leading-none">
                {s.title}
              </h2>
              <div className="service-panel-more">
                <div className="overflow-hidden">
                  <p className="max-w-[32ch] pt-5 text-taupe">{s.text}</p>
                  <a
                    href="#contact"
                    onClick={() => onChoose(s.intent)}
                    className="link-line mt-7 mb-1"
                  >
                    {s.link}
                  </a>
                </div>
              </div>
            </Reveal>
          </article>
        ))}
      </div>
    </section>
  );
}
