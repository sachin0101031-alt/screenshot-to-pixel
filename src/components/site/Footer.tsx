import { Link } from "@tanstack/react-router";
import { agent, contact, navItems } from "@/lib/site";
import { SectionLink } from "./SectionLink";

export function Footer({ onHome = true }: { onHome?: boolean }) {
  return (
    <footer className="bg-sand pb-13 md:pb-0">
      <div className="shell pb-10 pt-20 lg:pt-28">
        <p className="font-serif text-[clamp(52px,15vw,206px)] font-light leading-[0.95] tracking-[-0.03em]">
          {agent.name}
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 lg:mt-8">
          <p className="eyebrow text-[13px] text-ink">{agent.role}</p>
          <span aria-hidden="true" className="h-4 w-px bg-stone" />
          <p className="text-[16px] text-ink lg:text-[18px]">{agent.brokerage}</p>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-x-8 gap-y-12 border-t border-stone pt-10 md:grid-cols-12 lg:mt-20 lg:pt-14">
          <nav aria-label="Footer" className="md:col-span-3">
            <h2 className="eyebrow font-sans text-[11px] text-taupe">Explore</h2>
            <ul className="mt-5 space-y-2.5 text-[16px]">
              {navItems.map((item) => (
                <li key={item.id}>
                  <SectionLink id={item.id} onHome={onHome} className="nav-line">
                    {item.label}
                  </SectionLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <h2 className="eyebrow font-sans text-[11px] text-taupe">Contact</h2>
            <ul className="mt-5 space-y-2.5 text-[16px]">
              <li>
                <span className="text-taupe">Direct </span>
                <a href={contact.direct.href} className="nav-line">
                  {contact.direct.label}
                </a>
              </li>
              <li>
                <span className="text-taupe">Office </span>
                <a href={contact.office.href} className="nav-line">
                  {contact.office.label}
                </a>
              </li>
            </ul>
          </div>

          <div className="col-span-2 md:col-span-5">
            <h2 className="eyebrow font-sans text-[11px] text-taupe">Write or visit</h2>
            <a
              href={contact.email.href}
              className="nav-line mt-5 inline-block break-all text-[16px]"
            >
              {contact.email.label}
            </a>
            <address className="mt-2.5 text-[16px] not-italic">
              {contact.address.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-line pt-6 text-[14px] text-taupe">
          <p>
            &copy; {new Date().getFullYear()} {agent.name}. All rights reserved.
          </p>
          <Link to="/privacy" className="nav-line text-ink">
            Privacy
          </Link>
        </div>
      </div>
    </footer>
  );
}
