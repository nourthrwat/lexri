"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { initInteractions, destroyInteractions } from "@/lib/ix/engine";
import pages from "@/content/wf-pages.json";

const PAGE_IDS = pages as Record<string, string>;

/** Webflow page id for a route; interactions are scoped to it. */
export function pageIdFor(pathname: string): string | undefined {
  const path = pathname.replace(/\/$/, "") || "/";
  if (PAGE_IDS[path]) return PAGE_IDS[path];
  if (path.startsWith("/post/")) return PAGE_IDS["/post/[slug]"];
  if (path.startsWith("/blog-categories/")) return PAGE_IDS["/blog-categories/[slug]"];
  return PAGE_IDS["/404"];
}

/** Starts the Webflow interactions for the current page and restarts them on navigation. */
export default function Interactions() {
  const pathname = usePathname();
  useEffect(() => {
    const id = pageIdFor(pathname);
    document.documentElement.setAttribute("data-wf-page", id ?? "");
    // wait one frame so the new page is in the DOM and laid out
    const frame = requestAnimationFrame(() => initInteractions(id));
    return () => {
      cancelAnimationFrame(frame);
      destroyInteractions();
    };
  }, [pathname]);
  return null;
}
