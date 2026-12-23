import { asset } from "@/lib/asset";
import Link from "next/link";
import type { Post } from "@/lib/cms";

/** One tool card in a blog grid (.blog-item). */
export default function BlogCard({ post, hoverId }: { post: Post; hoverId?: string }) {
  return (
    <div role="listitem" className="blog-item w-dyn-item">
      <Link href={`/post/${post.slug}`} className="blog-link-holder w-inline-block">
        <div data-w-id={hoverId} className="blog-thumbnail-holder">
          <img
            src={asset(post.thumbnail.src)}
            loading="lazy"
            alt=""
            sizes={post.thumbnail.sizes}
            srcSet={asset(post.thumbnail.srcSet)}
            className="blog-thumbnail"
          />
        </div>
        <div className="blog-content-holder">
          <div className="blog-category">{post.categoryName}</div>
          <div className="blog-title">{post.title}</div>
        </div>
      </Link>
    </div>
  );
}
