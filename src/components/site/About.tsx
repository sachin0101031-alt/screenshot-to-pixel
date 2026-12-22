import { agent, portraits } from "@/lib/site";
import { Reveal, RevealPhoto } from "./Reveal";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="bg-sand">
      <div className="shell section-y grid grid-cols-1 items-end gap-y-12 md:grid-cols-12 md:gap-x-8">
        <div className="md:col-span-6 lg:col-span-5 lg:col-start-2">
          <RevealPhoto
            photo={portraits.about}
            sizes="(min-width: 768px) 40vw, 100vw"
            className="aspect-[4/5]"
          />
        </div>
        <div className="md:col-span-6 md:pb-4 lg:col-span-5 lg:col-start-8 lg:pb-12">
          <Reveal>
            <p className="eyebrow flex items-center gap-4 text-taupe">
              <span aria-hidden="true" className="h-px w-10 bg-stone" />
              {agent.role}
            </p>
            <h2 id="about-title" className="display-section mt-6">
              Meet Chiara
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="measure mt-8 lg:mt-10">
              I believe good real estate advice starts with listening. My role is to understand what
              matters to you, explain every step clearly and help you move forward with confidence.
            </p>
            <p className="mt-8 font-serif text-[28px] italic leading-none lg:text-[32px]">{agent.name}</p>
            <a href="#contact" className="link-line mt-10">
              Book a consultation
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
