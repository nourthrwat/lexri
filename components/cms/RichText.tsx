"use client";

import { BASE, richHtml } from "@/lib/asset";
import { useRouter } from "next/navigation";
import type { MouseEvent } from "react";

/** Webflow rich text (.w-richtext). Internal links inside it navigate client-side. */
export default function RichText({ html, className }: { html: string; className: string }) {
  const router = useRouter();
  function onClick(e: MouseEvent<HTMLDivElement>) {
    const a = (e.target as HTMLElement).closest("a");
    const href = a?.getAttribute("href");
    if (!a || !href || !href.startsWith("/") || a.target || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    router.push(BASE && href.startsWith(`${BASE}/`) ? href.slice(BASE.length) : href);
  }
  return <div className={className} onClick={onClick} dangerouslySetInnerHTML={{ __html: richHtml(html) }} />;
}
