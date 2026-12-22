import { processSteps } from "@/lib/site";
import { Reveal } from "./Reveal";

export function Process() {
  return (
    <section aria-labelledby="process-title">
      <div className="shell section-y grid grid-cols-1 gap-y-12 lg:grid-cols-12 lg:gap-x-8">
        <Reveal className="lg:col-span-5">
          <h2 id="process-title" className="display-section max-w-[11ch] lg:sticky lg:top-[calc(var(--header-h)+48px)]">
            A simple, considered process
          </h2>
        </Reveal>
        <ol className="border-t border-stone lg:col-span-6 lg:col-start-7">
          {processSteps.map((step, i) => (
            <Reveal
              as="li"
              key={step.title}
              delay={i * 0.06}
              className="grid grid-cols-[3.25rem_minmax(0,1fr)] gap-x-4 border-b border-line py-8 lg:grid-cols-[5.5rem_minmax(0,1fr)] lg:py-11"
            >
              <span className="pt-2 text-[13px] font-medium tracking-[0.2em] text-taupe lg:pt-3.5">
                0{i + 1}
              </span>
              <div>
                <h3 className="font-serif text-[clamp(28px,2.8vw,40px)] font-light leading-[1.1]">
                  {step.title}
                </h3>
                <p className="mt-3 max-w-[38ch] text-taupe">{step.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
