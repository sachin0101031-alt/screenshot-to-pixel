import * as Dialog from "@radix-ui/react-dialog";
import { useEffect, useState } from "react";
import { guides } from "@/lib/site";
import { Reveal } from "./Reveal";

type Guide = (typeof guides)[number];

export function Resources() {
  const [active, setActive] = useState<Guide | null>(null);
  const [shown, setShown] = useState<Guide | null>(null);
  useEffect(() => {
    if (active) setShown(active);
  }, [active]);

  return (
    <section aria-labelledby="resources-title">
      <div className="shell section-y">
        <div className="grid grid-cols-1 gap-y-10 lg:grid-cols-12 lg:gap-x-8">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow text-taupe">Homebuyer resources</p>
            <h2 id="resources-title" className="display-section mt-6 max-w-[12ch]">
              Helpful reading before you move
            </h2>
          </Reveal>

          <ul className="border-t border-stone lg:col-span-7 lg:col-start-6">
            {guides.map((guide, i) => (
              <Reveal as="li" key={guide.title} delay={i * 0.06} className="border-b border-line">
                <button
                  type="button"
                  onClick={() => setActive(guide)}
                  className="guide-row group grid w-full cursor-pointer grid-cols-[72px_minmax(0,1fr)] items-center gap-x-5 py-6 text-left sm:grid-cols-[112px_minmax(0,1fr)_auto] sm:gap-x-8 lg:py-8"
                >
                  <span className="block aspect-square overflow-hidden bg-sand">
                    <img
                      src={guide.photo.src}
                      alt={guide.photo.alt}
                      width={guide.photo.width}
                      height={guide.photo.height}
                      loading="lazy"
                      decoding="async"
                      className="guide-row-img h-full w-full object-cover"
                    />
                  </span>
                  <span className="block min-w-0">
                    <span className="eyebrow block text-[11px] text-taupe">
                      0{i + 1} — {guide.topic}
                    </span>
                    <span className="mt-2 block font-serif text-[clamp(24px,2.6vw,38px)] font-light leading-[1.12]">
                      {guide.title}
                    </span>
                  </span>
                  <span className="link-line hidden text-[11px] group-hover:bg-size-[100%_1px,100%_1px] sm:inline-block">
                    Read guide
                  </span>
                </button>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>

      <Dialog.Root open={active !== null} onOpenChange={(o) => !o && setActive(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-ink/45 duration-500 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0" />
          <Dialog.Content className="fixed left-1/2 top-1/2 z-50 w-[calc(100%-48px)] max-w-[560px] -translate-x-1/2 -translate-y-1/2 bg-paper p-8 duration-500 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0 motion-reduce:animate-none md:p-14">
            <p className="eyebrow text-taupe">Guide{shown ? ` — ${shown.topic}` : ""}</p>
            <Dialog.Title className="mt-5 font-serif text-[clamp(30px,4vw,44px)] font-light leading-[1.1]">
              {shown?.title}
            </Dialog.Title>
            <span aria-hidden="true" className="mt-8 block h-px w-full bg-line" />
            <Dialog.Description className="mt-8 text-taupe">This guide is coming soon.</Dialog.Description>
            <Dialog.Close className="link-line mt-10">Close</Dialog.Close>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  );
}
