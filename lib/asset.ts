/**
 * GitHub Pages serves a project site from a sub-folder (/lexri), so every plain
 * path to a file in /public needs that prefix. It is empty on a custom domain
 * and in local development. (next/link adds it by itself.)
 */
export const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Prefixes /images, /fonts and /lottie paths in a src, a srcSet or an HTML string. */
export function asset(value: string): string;
export function asset(value: string | undefined): string | undefined;
export function asset(value: string | undefined) {
  if (!BASE || !value) return value;
  return value.replace(/(^|[\s"'(,])\/(images|fonts|lottie)\//g, `$1${BASE}/$2/`);
}

/** Prefixes files and internal links in CMS rich text. */
export function richHtml(html: string) {
  return BASE ? asset(html).replace(/href="\/(?!\/)/g, `href="${BASE}/`) : html;
}
