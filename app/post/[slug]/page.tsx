import type { Metadata } from "next";
import { asset } from "@/lib/asset";
import Link from "next/link";
import { notFound } from "next/navigation";
import BlogCard from "@/components/cms/BlogCard";
import RichText from "@/components/cms/RichText";
import ShareLinks from "@/components/cms/ShareLinks";
import { getPost, posts } from "@/lib/cms";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps<"/post/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  const description = post.description || undefined;
  const images = post.ogImage ? [post.ogImage] : undefined;
  return {
    title: post.metaTitle,
    description,
    openGraph: { title: post.metaTitle, description, images },
    twitter: { card: "summary_large_image", title: post.metaTitle, description, images },
  };
}

// Initial state for the "Blog Post Page On Load" interaction (Webflow renders it inline)
const onLoad = {
  opacity: 0,
  transform: "translate3d(0, 30px, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)",
};

/** AI tool page (Webflow template: Blog Posts Template). */
export default async function PostPage({ params }: PageProps<"/post/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const related = post.related.map((s) => getPost(s)!).filter(Boolean);
  return (
    <>
      <div className="section">
        <div className="container">
          <div style={onLoad} className="blog-post-main-image-holder">
            <img
              loading="lazy"
              alt=""
              src={asset(post.mainImage.src)}
              sizes={post.mainImage.sizes}
              srcSet={asset(post.mainImage.srcSet)}
              className="blog-post-main-image"
            />
          </div>
          <div style={onLoad} className="blog-post-info-holder">
            <div className="blog-date">{post.date}</div>
            <div className="black-line" />
            <div className="blog-post-share-holder">
              <div className="blog-date">Share This</div>
              <ShareLinks title={post.title} />
            </div>
          </div>
          <div style={onLoad} className="blog-rich-text-holder">
            <div className="blog-title-wrapper">
              <div className="blog-title-big">{post.title}</div>
              <RichText className="rich-text blog-subheading w-richtext" html={post.subheadingHtml} />
            </div>
            <RichText className="rich-text w-richtext" html={post.bodyHtml} />
          </div>
        </div>
      </div>
      <div className="section">
        <div className="blog-holder">
          <div className="container">
            <div className="left-title-container white-text">
              <div className="sub-heading">{post.relatedSubheading}</div>
              <div className="left-title-wrapper">
                <div className="_52-heading">{post.relatedHeading}</div>
              </div>
            </div>
            <div className="blog-grid-wrapper w-dyn-list">
              <div role="list" className="blog-grid w-dyn-items">
                {related.map((p) => (
                  <BlogCard key={p.slug} post={p} />
                ))}
              </div>
            </div>
            <div className="button-center-holder">
              <Link href="/blog" className="button w-button">
                Show All
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
