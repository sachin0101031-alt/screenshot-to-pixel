import * as Dialog from "@radix-ui/react-dialog";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { homes, type Home } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Reveal, RevealPhoto } from "./Reveal";

function Facts({ home, className }: { home: Home; className?: string }) {
  return (
    <dl className={cn("flex flex-wrap gap-y-1 text-[14px] leading-none text-taupe", className)}>
      <div className="pr-4">
        <dt className="sr-only">Area</dt>
        <dd>{home.area}</dd>
      </div>
      <div className="flex gap-1.5 border-l border-stone px-4">
        <dd>{home.beds}</dd>
        <dt>beds</dt>
      </div>
      <div className="flex gap-1.5 border-l border-stone pl-4">
        <dd>{home.baths}</dd>
        <dt>baths</dt>
      </div>
    </dl>
  );
}

function HomeCard({
  home,
  onOpen,
  aspect,
  sizes,
  large,
}: {
  home: Home;
  onOpen: (home: Home) => void;
  aspect: string;
  sizes: string;
  large?: boolean;
}) {
  const cover = home.photos[0];
  if (!cover) return null;
  return (
    <button
      type="button"
      onClick={() => onOpen(home)}
      className="home-card group block w-full cursor-pointer text-left"
      onPointerMove={(e) => {
        const el = e.currentTarget;
        const r = el.getBoundingClientRect();
        el.style.setProperty("--x", `${e.clientX - r.left}px`);
        el.style.setProperty("--y", `${e.clientY - r.top}px`);
      }}
      aria-label={`${home.name}, ${home.area}. ${home.beds} beds, ${home.baths} baths. Price on request. View details`}
    >
      <span className="relative block overflow-hidden">
        <RevealPhoto photo={cover} sizes={sizes} className={aspect} imgClassName="home-card-img" />
        <span
          aria-hidden="true"
          className="eyebrow pointer-events-none absolute left-(--x) top-(--y) hidden -translate-x-1/2 -translate-y-1/2 bg-paper px-5 py-3 text-[11px] text-ink opacity-0 transition-opacity duration-500 ease-editorial group-hover:opacity-100 [@media(hover:hover)]:block"
        >
          View
        </span>
      </span>
      <Reveal
        className={cn(
          "mt-5 lg:mt-6",
          large && "sm:grid sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start sm:gap-x-10",
        )}
      >
        <div className="min-w-0">
          <h3
            className={cn(
              "font-serif font-light",
              large
                ? "text-[clamp(28px,3vw,44px)] leading-[1.1]"
                : "text-[clamp(26px,2.2vw,32px)] leading-[1.1]",
            )}
          >
            {home.name}
          </h3>
          <Facts home={home} className="mt-4" />
        </div>
        <div
          className={cn(
            "mt-5 flex items-baseline justify-between gap-6 border-t border-stone pt-4",
            large && "sm:mt-2 sm:block sm:border-0 sm:pt-0 sm:text-right",
          )}
        >
          <p className="text-[14px] text-ink">Price on request</p>
          <span
            className={cn(
              "link-line text-[11px] group-hover:bg-size-[100%_1px,100%_1px]",
              large && "sm:mt-3",
            )}
          >
            View details
          </span>
        </div>
      </Reveal>
    </button>
  );
}

function HomePanel({
  home,
  onClose,
  onRequest,
}: {
  home: Home | null;
  onClose: () => void;
  onRequest: (home: Home) => void;
}) {
  const [index, setIndex] = useState(0);
  const [shown, setShown] = useState<Home | null>(home);
  const requested = useRef<Home | null>(null);

  useEffect(() => {
    if (home) {
      setShown(home);
      setIndex(0);
    }
  }, [home]);

  const current = shown;
  const count = current?.photos.length ?? 0;
  const photo = current?.photos[index] ?? current?.photos[0];
  const step = (d: number) => setIndex((i) => (count ? (i + d + count) % count : 0));

  return (
    <Dialog.Root open={home !== null} onOpenChange={(o) => !o && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-ink/45 duration-500 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0" />
        <Dialog.Content
          data-lenis-prevent
          onCloseAutoFocus={(e) => {
            // The page can scroll again only once the panel has gone, so move to the form now.
            const target = requested.current;
            if (!target) return;
            requested.current = null;
            e.preventDefault();
            onRequest(target);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") step(1);
            if (e.key === "ArrowLeft") step(-1);
          }}
          className="fixed inset-y-0 right-0 z-50 flex w-full max-w-[920px] flex-col overflow-y-auto overscroll-contain bg-paper duration-500 ease-editorial data-[state=closed]:animate-out data-[state=closed]:slide-out-to-right data-[state=open]:animate-in data-[state=open]:slide-in-from-right motion-reduce:animate-none"
        >
          {current && photo && (
            <>
              <div className="sticky top-0 z-10 flex h-16 shrink-0 items-center justify-between border-b border-line bg-paper px-6 md:px-12">
                <p className="eyebrow text-taupe">Sample listing</p>
                <Dialog.Close className="-mr-2 flex h-11 cursor-pointer items-center px-2 text-[12px] font-medium uppercase tracking-[0.2em]">
                  Close
                </Dialog.Close>
              </div>

              <div className="px-6 pb-14 pt-6 md:px-12 md:pt-10">
                <div
                  role="group"
                  aria-roledescription="gallery"
                  aria-label={`Photos of ${current.name}`}
                >
                  <div className="aspect-[3/2] overflow-hidden bg-sand">
                    <img
                      key={photo.src}
                      src={photo.src}
                      alt={photo.alt}
                      width={photo.width}
                      height={photo.height}
                      className="h-full w-full object-cover duration-700 animate-in fade-in-0 motion-reduce:animate-none"
                    />
                  </div>
                  <div className="mt-4 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
                    <ul className="flex gap-2">
                      {current.photos.map((p, i) => (
                        <li key={p.src}>
                          <button
                            type="button"
                            onClick={() => setIndex(i)}
                            aria-label={`Show photo ${i + 1} of ${count}`}
                            aria-current={i === index}
                            className={cn(
                              "block h-14 w-20 cursor-pointer overflow-hidden border bg-sand transition-opacity duration-500 md:h-16 md:w-24",
                              i === index
                                ? "border-ink"
                                : "border-transparent opacity-60 hover:opacity-100",
                            )}
                          >
                            <img
                              src={p.src}
                              alt=""
                              loading="lazy"
                              className="h-full w-full object-cover"
                            />
                          </button>
                        </li>
                      ))}
                    </ul>
                    <div className="flex items-center justify-between gap-1 sm:justify-start">
                      <p
                        aria-live="polite"
                        className="mr-auto whitespace-nowrap text-[13px] tracking-[0.12em] text-taupe sm:mr-3"
                      >
                        {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
                      </p>
                      <button
                        type="button"
                        onClick={() => step(-1)}
                        aria-label="Previous photo"
                        className="flex h-11 w-11 cursor-pointer items-center justify-center transition-colors duration-500 hover:text-taupe"
                      >
                        <ArrowLeft strokeWidth={1} className="size-6" />
                      </button>
                      <button
                        type="button"
                        onClick={() => step(1)}
                        aria-label="Next photo"
                        className="flex h-11 w-11 cursor-pointer items-center justify-center transition-colors duration-500 hover:text-taupe"
                      >
                        <ArrowRight strokeWidth={1} className="size-6" />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="mt-10 grid gap-x-12 gap-y-8 md:mt-14 md:grid-cols-[minmax(0,1fr)_240px]">
                  <div>
                    <Dialog.Title className="font-serif text-[clamp(34px,4.5vw,56px)] font-light leading-[1.05] tracking-[-0.015em]">
                      {current.name}
                    </Dialog.Title>
                    <Dialog.Description className="measure mt-6 text-taupe">
                      {current.description}
                    </Dialog.Description>
                  </div>
                  <dl className="self-start border-t border-line text-[15px]">
                    {[
                      ["Area", current.area],
                      ["Bedrooms", String(current.beds)],
                      ["Bathrooms", String(current.baths)],
                      ["Price", "On request"],
                    ].map(([k, v]) => (
                      <div key={k} className="flex justify-between gap-6 border-b border-line py-3">
                        <dt className="text-taupe">{k}</dt>
                        <dd>{v}</dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 md:mt-12">
                  <button
                    type="button"
                    onClick={() => {
                      requested.current = current;
                      onClose();
                    }}
                    className="btn-primary w-full sm:w-auto"
                  >
                    Request a viewing
                  </button>
                  <p className="text-[14px] text-taupe">Sample listing for design preview.</p>
                </div>
              </div>
            </>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

export function FeaturedHomes({ onRequestViewing }: { onRequestViewing: (home: Home) => void }) {
  const [active, setActive] = useState<Home | null>(null);
  const [feature, second, third] = homes;

  return (
    <section id="homes" aria-labelledby="homes-title" className="bg-sand">
      <div className="shell section-y">
        <Reveal
          as="header"
          className="flex flex-wrap items-end justify-between gap-x-12 gap-y-5 border-b border-stone pb-8 lg:pb-10"
        >
          <h2 id="homes-title" className="display-section">
            Selected homes
          </h2>
          <p className="eyebrow pb-2 text-ink">Sample listings for design preview</p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-y-16 md:grid-cols-12 md:gap-x-8 lg:mt-20 lg:gap-y-28">
          {feature && (
            <div className="md:col-span-8">
              <HomeCard
                home={feature}
                onOpen={setActive}
                large
                aspect="aspect-[3/2]"
                sizes="(min-width: 768px) 62vw, 100vw"
              />
            </div>
          )}
          {second && (
            <div className="md:col-span-4 md:mt-[52%]">
              <HomeCard
                home={second}
                onOpen={setActive}
                aspect="aspect-[4/5]"
                sizes="(min-width: 768px) 31vw, 100vw"
              />
            </div>
          )}
          {third && (
            <div className="md:col-span-6 md:col-start-2 lg:col-start-3 lg:-mt-[14%]">
              <HomeCard
                home={third}
                onOpen={setActive}
                aspect="aspect-[3/2]"
                sizes="(min-width: 768px) 46vw, 100vw"
              />
            </div>
          )}
        </div>
      </div>

      <HomePanel home={active} onClose={() => setActive(null)} onRequest={onRequestViewing} />
    </section>
  );
}
