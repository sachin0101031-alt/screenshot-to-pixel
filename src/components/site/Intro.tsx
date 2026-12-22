import { Reveal } from "./Reveal";

export function Intro() {
  return (
    <section aria-label="Introduction" className="border-t border-line">
      <div className="shell section-y grid grid-cols-12 gap-x-8">
        <Reveal className="col-span-12 lg:col-span-10 lg:col-start-3">
          <p className="font-serif text-[clamp(32px,4.9vw,72px)] font-light leading-[1.12] tracking-[-0.015em]">
            Buying or selling a home is personal.{" "}
            <span className="italic text-taupe">The guidance should be too.</span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
