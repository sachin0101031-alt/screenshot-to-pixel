import { createFileRoute } from "@tanstack/react-router";
import { MeetAgent } from "@/components/home/MeetAgent";
import { Method } from "@/components/home/Method";
import { Reviews } from "@/components/home/Reviews";
import { ConsultationCta } from "@/components/site/ConsultationCta";
import { site } from "@/lib/site";

const title = `About ${site.agentName} | ${site.tagline}`;
const description = `Meet ${site.agentName}, ${site.tagline} in ${site.city}, and see how buyers and sellers are guided step by step.`;

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <section className="pt-32 pb-[72px] md:pt-40 lg:pb-[120px]" aria-label={`Meet ${site.agentFirstName}`}>
        <MeetAgent headingLevel="h1" />
      </section>
      <section className="bg-ivory section-y" aria-label="How I work">
        <Method />
      </section>
      <section className="section-y" aria-label="Client reviews">
        <Reviews />
      </section>
      <ConsultationCta />
    </>
  );
}
