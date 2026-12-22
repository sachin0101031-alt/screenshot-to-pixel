import * as Dialog from "@radix-ui/react-dialog";
import { useEffect, useState } from "react";
import { guides } from "@/lib/site";
import { Headline } from "./Headline";
import { Reveal } from "./Reveal";

type Guide = (typeof guides)[number];

export function Resources() {
  const [active, setActive] = useState<Guide | null>(null);
  const [shown, setShown] = useState<Guide | null>(null);
  useEffect(() => {
    if (active) setShown(active);
  }, [active]);

  return (
    <section aria-labelledby="resources-title" className="bg-paper">
      <div className="shell py-16 lg:py-24">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-4 pb-8 lg:pb-12">
          <Headline id="resources-title" className="display-section max-w-[14ch]">
            Helpful reading before you move
          </Headline>
          <p className="eyebrow pb-2 text-taupe">Homebuyer resources</p>
        </div>

        <ul className="border-t border-stone">
          {guides.map((guide, i) => (
            <Reveal as="li" key={guide.title} delay={i * 0.06} className="border-b border-line">
              <button
                type="button"
                onClick={() => setActive(guide)}
                aria-label={`${guide.title}. Read guide`}
                className="guide-row group block w-full cursor-pointer py-7 text-left lg:py-10"
              >
                <span className="grid grid-cols-[2.5rem_minmax(0,1fr)] items-baseline gap-x-4 lg:grid-cols-12 lg:gap-x-8">
                  <span className="text-[13px] font-medium tracking-[0.2em] text-taupe lg:col-span-1">
                    0{i + 1}
                  </span>
                  <span className="font-serif text-[clamp(30px,4.6vw,68px)] font-light leading-[1.05] tracking-[-0.015em] lg:col-span-8">
                    {guide.title}
                  </span>
                  <span className="eyebrow col-start-2 mt-3 text-[11px] text-taupe lg:col-span-3 lg:col-start-auto lg:mt-0 lg:text-right">
                    {guide.topic}
                  </span>
                </span>
                <span className="guide-row-more">
                  <span className="block min-h-0 overflow-hidden">
                    <span className="grid grid-cols-1 gap-y-5 pt-6 lg:grid-cols-12 lg:items-end lg:gap-x-8 lg:pt-10">
                      <span className="block aspect-[16/9] overflow-hidden bg-sand lg:order-2 lg:col-span-8 lg:aspect-[16/6]">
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
                      <span className="lg:order-1 lg:col-span-3 lg:col-start-2">
                        <span className="link-line text-[11px] group-hover:bg-size-[100%_1px,100%_1px]">
                          Read guide
                        </span>
                      </span>
                    </span>
                  </span>
                </span>
              </button>
            </Reveal>
          ))}
        </ul>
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
            <Dialog.Description className="mt-8 text-taupe">
              This guide is coming soon.
            </Dialog.Description>
            <Dialog.Close className="link-line mt-10">Close</Dialog.Close>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  );
}
