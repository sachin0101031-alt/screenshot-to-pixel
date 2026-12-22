import { useEffect, useState } from "react";
import { contact } from "@/lib/site";
import { cn } from "@/lib/utils";

/** Slim Call / Book bar on phones, shown once the hero has scrolled away. */
export function MobileBar() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("top");
    if (!hero) return;
    const io = new IntersectionObserver(([entry]) => setShow(!(entry?.isIntersecting ?? true)), {
      threshold: 0,
    });
    io.observe(hero);
    return () => io.disconnect();
  }, []);

  return (
    <div
      className={cn(
        "fixed inset-x-0 bottom-0 z-30 grid auto-rows-[3.25rem] grid-cols-2 border-t border-line bg-paper pb-[env(safe-area-inset-bottom)] transition-transform duration-500 ease-editorial md:hidden",
        show ? "translate-y-0" : "translate-y-full",
      )}
      aria-hidden={!show}
    >
      <a
        href={contact.direct.href}
        tabIndex={show ? 0 : -1}
        className="flex items-center justify-center text-[12px] font-medium uppercase tracking-[0.2em]"
      >
        Call
      </a>
      <a
        href="#contact"
        tabIndex={show ? 0 : -1}
        className="flex items-center justify-center bg-ink text-[12px] font-medium uppercase tracking-[0.2em] text-paper"
      >
        Book
      </a>
    </div>
  );
}
