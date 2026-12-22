import { services } from "@/lib/site";
import type { Intent } from "@/lib/consultation";

/** A full-width split: the side under the pointer widens while the other steps back. */
export function BuySell({ onChoose }: { onChoose: (intent: Intent) => void }) {
  return (
    <section aria-label="Buying and selling" className="bg-ink">
      <div className="split flex flex-col lg:h-[min(90svh,920px)] lg:min-h-[600px] lg:flex-row">
        {services.map((s, i) => (
          <article
            key={s.id}
            id={s.id}
            className="split-panel relative flex h-[76svh] min-h-[520px] items-end overflow-hidden lg:h-auto lg:min-h-0"
          >
            <img
              src={s.photo.src}
              alt={s.photo.alt}
              width={s.photo.width}
              height={s.photo.height}
              sizes="(min-width: 1024px) 65vw, 100vw"
              loading="lazy"
              decoding="async"
              className="split-img absolute inset-y-0 left-0 h-full w-full max-w-none object-cover lg:left-1/2 lg:w-[65vw] lg:-translate-x-1/2"
            />
            <span
              aria-hidden="true"
              className="split-dim pointer-events-none absolute inset-0 bg-ink"
            />
            <div className="relative w-[min(calc(100%-24px),440px)] bg-paper p-7 pb-8 lg:p-10">
              <p className="eyebrow text-taupe">0{i + 1}</p>
              <h2 className="mt-3 font-serif text-[clamp(56px,6.4vw,96px)] font-light leading-[0.95] tracking-[-0.02em]">
                {s.title}
              </h2>
              <div className="split-more">
                <div className="min-h-0 overflow-hidden">
                  <p className="max-w-[32ch] pt-5 text-taupe">{s.text}</p>
                  <a
                    href="#contact"
                    onClick={() => onChoose(s.intent)}
                    className="link-line mb-1 mt-7"
                  >
                    {s.link}
                  </a>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
