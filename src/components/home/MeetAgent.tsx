import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Portrait } from "@/components/site/Portrait";
import { Reveal } from "@/components/site/Reveal";
import { site } from "@/lib/site";

export function MeetAgent({ headingLevel = "h2" }: { headingLevel?: "h1" | "h2" }) {
  const Heading = headingLevel;
  return (
    <div className="container-site grid items-center gap-10 lg:grid-cols-[0.9fr_1fr] lg:gap-20">
      <Reveal>
        <Portrait className="aspect-[4/5] w-full rounded-[20px]" />
      </Reveal>
      <Reveal delay={0.1}>
        <p className="eyebrow mb-4 text-champagne-deep">Meet {site.agentFirstName}</p>
        <Heading className="type-section">
          Hi, I'm {site.agentFirstName}.{" "}
          <span className="serif-accent font-normal text-champagne-deep">
            It starts with listening.
          </span>
        </Heading>
        <div className="mt-7 space-y-5 text-muted-foreground">
          <p>
            I believe good real estate advice starts with listening. My role is to understand what
            matters to you, explain every step clearly and help you move forward with confidence.
          </p>
          <p>
            Whether you are buying or selling, you will know where things stand and what comes next.
          </p>
          <p className="text-sm">Draft bio. {site.agentFirstName}'s own words go here.</p>
        </div>
        <dl className="mt-9 grid gap-6 border-t border-border pt-8 sm:grid-cols-2">
          <div>
            <dt className="eyebrow text-muted-foreground">Brokerage</dt>
            <dd className="mt-2 text-lg font-semibold">{site.brokerage}</dd>
          </div>
          <div>
            <dt className="eyebrow text-muted-foreground">Based in</dt>
            <dd className="mt-2 text-lg font-semibold">{site.cityState}</dd>
          </div>
        </dl>
        <Button asChild size="lg" className="mt-10">
          <Link to="/book">Book a Consultation</Link>
        </Button>
      </Reveal>
    </div>
  );
}
