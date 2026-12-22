import * as Dialog from "@radix-ui/react-dialog";
import { motion, useScroll } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { agent, contact, navItems } from "@/lib/site";
import { cn } from "@/lib/utils";
import { SectionLink } from "./SectionLink";

function Wordmark({ onHome }: { onHome: boolean }) {
  const inner = (
    <>
      <span className="block font-serif text-[22px] leading-none tracking-[-0.01em] lg:text-[26px]">
        {agent.name}
      </span>
      <span className="mt-1.5 block text-[10px] font-medium uppercase leading-none tracking-[0.22em] text-taupe lg:text-[11px]">
        {agent.role}
      </span>
    </>
  );
  return onHome ? (
    <a
      href="#top"
      className="block shrink-0"
      aria-label={`${agent.name}, ${agent.role} — back to top`}
    >
      {inner}
    </a>
  ) : (
    <Link to="/" className="block shrink-0" aria-label={`${agent.name}, ${agent.role} — home`}>
      {inner}
    </Link>
  );
}

export function Header({ onHome = true }: { onHome?: boolean }) {
  const [scrolled, setScrolled] = useState(!onHome);
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState<string | null>(null);
  const { scrollYProgress } = useScroll();

  // Underline the nav item for the section crossing the middle of the screen.
  useEffect(() => {
    if (!onHome) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (isIntersecting) setCurrent(target.id);
          else setCurrent((c) => (c === target.id ? null : c));
        }
      },
      { rootMargin: "-45% 0px -54% 0px" },
    );
    for (const { id } of navItems) {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    }
    return () => io.disconnect();
  }, [onHome]);

  useEffect(() => {
    if (!onHome) return;
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [onHome]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 border-b transition-[background-color,border-color] duration-500 ease-editorial",
        scrolled ? "border-line bg-paper" : "border-transparent bg-paper lg:bg-transparent",
      )}
    >
      <div className="shell flex h-(--header-h) items-center justify-between gap-6">
        <div className="flex min-w-0 items-center gap-4 lg:gap-6">
          <Wordmark onHome={onHome} />
          <span aria-hidden="true" className="h-9 w-px shrink-0 bg-stone" />
          <p className="max-w-[9.5rem] text-[12px] leading-[1.35] text-ink sm:max-w-none lg:text-[13px] lg:tracking-[0.04em]">
            {agent.brokerage}
          </p>
        </div>

        <nav aria-label="Main" className="hidden items-center gap-9 xl:flex">
          <ul className="flex items-center gap-8">
            {navItems.map((item) => (
              <li key={item.id}>
                <SectionLink
                  id={item.id}
                  onHome={onHome}
                  className={cn(
                    "nav-line text-[13px] font-medium uppercase tracking-[0.18em]",
                    current === item.id && "bg-size-[100%_1px]",
                  )}
                >
                  {item.label}
                </SectionLink>
              </li>
            ))}
          </ul>
          <SectionLink id="contact" onHome={onHome} className="btn-primary h-12 px-6">
            Book a consultation
          </SectionLink>
        </nav>

        <Dialog.Root open={open} onOpenChange={setOpen}>
          <Dialog.Trigger
            className="-mr-2 flex h-11 shrink-0 cursor-pointer items-center gap-3 px-2 text-[12px] font-medium uppercase tracking-[0.2em] xl:hidden"
            aria-label="Open menu"
          >
            <span aria-hidden="true">Menu</span>
            <span aria-hidden="true" className="flex w-6 flex-col gap-[6px]">
              <span className="h-px w-full bg-ink" />
              <span className="h-px w-full bg-ink" />
            </span>
          </Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Content
              data-lenis-prevent
              aria-describedby={undefined}
              className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-paper data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0 duration-300 xl:hidden"
            >
              <Dialog.Title className="sr-only">Menu</Dialog.Title>
              <div className="shell flex h-(--header-h) shrink-0 items-center justify-between border-b border-line">
                <div>
                  <span className="block font-serif text-[22px] leading-none">{agent.name}</span>
                  <span className="mt-1.5 block text-[10px] font-medium uppercase leading-none tracking-[0.22em] text-taupe">
                    {agent.role}
                  </span>
                </div>
                <Dialog.Close className="-mr-2 flex h-11 cursor-pointer items-center px-2 text-[12px] font-medium uppercase tracking-[0.2em]">
                  Close
                </Dialog.Close>
              </div>
              <nav aria-label="Mobile" className="shell flex flex-1 flex-col justify-center py-10">
                <ul>
                  {navItems.map((item, i) => (
                    <li key={item.id} className="border-b border-line">
                      <SectionLink
                        id={item.id}
                        onHome={onHome}
                        onClick={() => setOpen(false)}
                        className="flex items-baseline justify-between py-4 font-serif text-[clamp(40px,11vw,64px)] font-light leading-[1.1]"
                      >
                        {item.label}
                        <span className="font-sans text-[12px] font-medium tracking-[0.2em] text-taupe">
                          0{i + 1}
                        </span>
                      </SectionLink>
                    </li>
                  ))}
                </ul>
                <SectionLink
                  id="contact"
                  onHome={onHome}
                  onClick={() => setOpen(false)}
                  className="btn-primary mt-10 w-full"
                >
                  Book a consultation
                </SectionLink>
              </nav>
              <div className="shell flex shrink-0 flex-wrap justify-between gap-x-8 gap-y-2 border-t border-line py-6 text-[15px]">
                <p className="w-full text-taupe">{agent.brokerage}</p>
                <a href={contact.direct.href} className="nav-line">
                  {contact.direct.label}
                </a>
                <a href={contact.email.href} className="nav-line break-all">
                  {contact.email.label}
                </a>
              </div>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </div>
      <motion.span
        aria-hidden="true"
        className="absolute inset-x-0 -bottom-px h-px origin-left bg-ink"
        style={{ scaleX: scrollYProgress }}
      />
    </header>
  );
}
