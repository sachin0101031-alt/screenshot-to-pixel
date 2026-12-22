import { createFileRoute, Link } from "@tanstack/react-router";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { contact } from "@/lib/site";

const title = "Privacy | Chiara Da Silva, Real Estate Agent";
const description =
  "How this website handles your information: the consultation form on this design preview does not send or store anything.";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Privacy,
});

function Privacy() {
  return (
    <>
      <Header onHome={false} />
      <main className="shell grid grid-cols-1 gap-y-10 pb-20 pt-[calc(var(--header-h)+64px)] lg:grid-cols-12 lg:gap-x-8 lg:pb-[140px] lg:pt-[calc(var(--header-h)+120px)]">
        <div className="lg:col-span-5">
          <p className="eyebrow text-taupe">Privacy</p>
          <h1 className="display-section mt-6 max-w-[12ch]">
            How this site handles your information
          </h1>
        </div>
        <div className="measure space-y-10 lg:col-span-6 lg:col-start-7">
          <section className="border-t border-stone pt-6">
            <h2 className="font-serif text-[28px] leading-[1.15] lg:text-[32px]">
              A design preview
            </h2>
            <p className="mt-4 text-taupe">
              This website is a design preview. The consultation form checks what you type and then
              discards it. Nothing you enter is sent, saved or shared.
            </p>
          </section>
          <section className="border-t border-line pt-6">
            <h2 className="font-serif text-[28px] leading-[1.15] lg:text-[32px]">
              Calls and email
            </h2>
            <p className="mt-4 text-taupe">
              Phone and email links open your own phone or mail app. Anything you choose to share
              that way goes directly to Chiara and is used only to reply to you.
            </p>
          </section>
          <section className="border-t border-line pt-6">
            <h2 className="font-serif text-[28px] leading-[1.15] lg:text-[32px]">Fonts</h2>
            <p className="mt-4 text-taupe">
              The typefaces on this site are loaded from Google Fonts, so your browser contacts
              Google when a page opens. No cookies are set by this site for analytics or
              advertising.
            </p>
          </section>
          <section className="border-t border-line pt-6">
            <h2 className="font-serif text-[28px] leading-[1.15] lg:text-[32px]">Questions</h2>
            <p className="mt-4 text-taupe">
              Write to{" "}
              <a href={contact.email.href} className="nav-line break-all text-ink">
                {contact.email.label}
              </a>
              .
            </p>
            <Link to="/" className="link-line mt-10">
              Back to the home page
            </Link>
          </section>
        </div>
      </main>
      <Footer onHome={false} />
    </>
  );
}
