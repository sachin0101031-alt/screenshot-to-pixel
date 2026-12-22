import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { About } from "@/components/site/About";
import { BuySell } from "@/components/site/BuySell";
import { Consultation, type ConsultationPrefill } from "@/components/site/Consultation";
import { DayDusk } from "@/components/site/DayDusk";
import { FeaturedHomes } from "@/components/site/FeaturedHomes";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { MobileBar } from "@/components/site/MobileBar";
import { Process } from "@/components/site/Process";
import { Resources } from "@/components/site/Resources";
import { SmoothScroll } from "@/components/site/SmoothScroll";
import { Stories } from "@/components/site/Stories";
import { scrollPageTo } from "@/lib/motion";

const title = "Chiara Da Silva | Real Estate Agent in Woodbridge, Ontario";
const description = "Personal real estate guidance for buyers and sellers in Woodbridge, Ontario.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [prefill, setPrefill] = useState<ConsultationPrefill | null>(null);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-ink focus:px-5 focus:py-3 focus:text-paper"
      >
        Skip to content
      </a>
      <SmoothScroll />
      <Header />
      <main id="main">
        <Hero />
        <BuySell onChoose={(intent) => setPrefill({ intent, key: Date.now() })} />
        <FeaturedHomes
          onRequestViewing={(home) => {
            setPrefill({
              message: `I would like to request a viewing of the ${home.name.toLowerCase()} in ${home.area}.`,
              key: Date.now(),
            });
            const form = document.getElementById("contact");
            if (form) {
              const offset = parseFloat(getComputedStyle(form).getPropertyValue("--header-h"));
              scrollPageTo(form.getBoundingClientRect().top + window.scrollY - (offset || 0));
            }
            form?.querySelector<HTMLElement>('[name="name"]')?.focus({ preventScroll: true });
          }}
        />
        <DayDusk />
        <Process />
        <About />
        <Resources />
        <Stories />
        <Consultation prefill={prefill} />
      </main>
      <Footer />
      <MobileBar />
    </>
  );
}
