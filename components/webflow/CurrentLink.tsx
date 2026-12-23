"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";

/** A Link that gets Webflow's w--current class when it points at the current page. */
export default function CurrentLink({ href, className = "", ...rest }: ComponentProps<typeof Link> & { href: string }) {
  const pathname = usePathname().replace(/\/$/, "") || "/";
  const cur = pathname === href;
  return (
    <Link
      href={href}
      aria-current={cur ? "page" : undefined}
      className={cur ? `${className} w--current`.trim() : className}
      {...rest}
    />
  );
}
