import { Link } from "@tanstack/react-router";
import type { MouseEventHandler, ReactNode } from "react";

type Props = {
  id: string;
  /** True on the home page, where the section is on the same page. */
  onHome: boolean;
  className?: string;
  children: ReactNode;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
};

/** Links to a section of the home page, from the home page or from any other page. */
export function SectionLink({ id, onHome, className, children, onClick }: Props) {
  if (onHome) {
    return (
      <a href={`#${id}`} className={className} onClick={onClick}>
        {children}
      </a>
    );
  }
  return (
    <Link to="/" hash={id} className={className} onClick={onClick}>
      {children}
    </Link>
  );
}
