import { asset } from "@/lib/asset";
import type { Metadata } from "next";
import Link from "next/link";
import BlogCard from "@/components/cms/BlogCard";
import CategoryList from "@/components/cms/CategoryList";
import { blogCategoryLinks, blogPosts, featured, getPost } from "@/lib/cms";

export const metadata: Metadata = {
  title: "Lexri",
  description: "Lexri",
  openGraph: { title: "Lexri", description: "Lexri", images: ["/images/65cc8127585d6f8bf8ef79ed_preview-2-.png"] },
  twitter: {
    card: "summary_large_image",
    title: "Lexri",
    description: "Lexri",
    images: ["/images/65cc8127585d6f8bf8ef79ed_preview-2-.png"],
  },
};

/** "AI Tools" page (Webflow page: Blog). */
export default function BlogPage() {
  return (
    <div className="section">
      <div className="services-hero">
        <div className="container">
          <div className="fade-in-move-on-scroll">
            <div className="featured-blog-wrapper w-dyn-list">
              <div role="list" className="featured-blog-item-holder w-dyn-items">
                {featured.map((f) => {
                  const post = getPost(f.slug)!;
                  return (
                    <div role="listitem" className="featured-blog-item w-dyn-item" key={f.slug}>
                      <Link href={`/post/${f.slug}`} className="featured-blog-holder w-inline-block">
                        <div className="featured-blog-content-holder">
                          <div className="featured-text">
                            Any Specific Need
                            <br />
                          </div>
                          <div className="featured-blog-title">{post.title}</div>
                          <div className={`featured-blog-paragraph${f.paragraph ? "" : " w-dyn-bind-empty"}`}>
                            {f.paragraph}
                          </div>
                          <div className="featured-blog-button-holder">
                            <div className="button">
                              <div>View</div>
                            </div>
                          </div>
                        </div>
                        <div className="featured-blog-thumbnail-image-holder">
                          <img
                            src={asset(f.image.src)}
                            loading="lazy"
                            alt=""
                            sizes={f.image.sizes}
                            srcSet={asset(f.image.srcSet)}
                            className="featured-blog-thumbnail-image"
                          />
                        </div>
                      </Link>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
          <CategoryList items={blogCategoryLinks()} allCurrent wid="45716436-8d5b-57f4-47fb-c876fe8cb578" />
          <div className="blog-grid-wrapper w-dyn-list">
            <div role="list" className="blog-grid w-dyn-items">
              {blogPosts().map((p) => (
                <BlogCard key={p.slug} post={p} hoverId="5644e10d-c60f-b86c-e758-541f3572925b" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
