import type { MetadataRoute } from "next";
import { categories, posts } from "@/lib/cms";

const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.lexri.com";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "/",
    "/our-app",
    "/blog",
    "/contact",
    "/privacy-policy",
    "/terms-and-conditions",
    "/how-to-delete-your-account",
    "/support",
  ];
  return [
    ...pages.map((p) => ({ url: SITE + (p === "/" ? "/" : `${p}/`) })),
    ...posts.map((p) => ({ url: `${SITE}/post/${p.slug}/` })),
    ...Object.keys(categories).map((s) => ({ url: `${SITE}/blog-categories/${s}/` })),
  ];
}
