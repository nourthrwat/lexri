import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogCard from "@/components/cms/BlogCard";
import CategoryList from "@/components/cms/CategoryList";
import { categories, getCategory, getPost } from "@/lib/cms";

export function generateStaticParams() {
  return Object.keys(categories).map((slug) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps<"/blog-categories/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = getCategory(slug);
  if (!c) return {};
  return {
    title: c.name,
    description: c.description || undefined,
    openGraph: { title: c.name, description: c.description || undefined },
    twitter: { card: "summary_large_image", title: c.name, description: c.description || undefined },
  };
}

/** Blog category page (Webflow template: Blog Categories Template). */
export default async function CategoryPage({ params }: PageProps<"/blog-categories/[slug]">) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();
  const nav = category.nav.map((s) => categories[s]).filter(Boolean);
  const items = category.posts.map((s) => getPost(s)!).filter(Boolean);
  return (
    <div className="section">
      <div className="services-hero">
        <div className="container">
          <CategoryList items={nav} currentSlug={category.slug} wid="140e9dff-0eb9-8b9e-e772-e370567459ce" />
          <div className="blog-grid-wrapper w-dyn-list">
            {items.length ? (
              <div role="list" className="blog-grid w-dyn-items">
                {items.map((p) => (
                  <BlogCard key={p.slug} post={p} />
                ))}
              </div>
            ) : (
              <div className="w-dyn-empty">
                <div>No items found.</div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
