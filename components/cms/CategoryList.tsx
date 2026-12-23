import Link from "next/link";
import { categoryLabel, type Category } from "@/lib/cms";

/** The category filter row (.category-list) above a blog grid. */
export default function CategoryList({
  items,
  currentSlug,
  allCurrent,
  wid,
}: {
  items: Category[];
  currentSlug?: string;
  allCurrent?: boolean;
  wid: string;
}) {
  return (
    <div data-w-id={wid} style={{ opacity: 0 }} className="category-list">
      <Link
        href="/blog"
        aria-current={allCurrent ? "page" : undefined}
        className={`category-list-text-holder w-inline-block${allCurrent ? " w--current" : ""}`}
      >
        <div className="category-list-text">All</div>
      </Link>
      <div className="category-item-wrapper w-dyn-list">
        <div role="list" className="category-item-holder w-dyn-items">
          {items.map((c) => {
            const cur = c.slug === currentSlug;
            return (
              <div role="listitem" className="category-item w-dyn-item" key={c.slug}>
                <Link
                  href={`/blog-categories/${c.slug}`}
                  aria-current={cur ? "page" : undefined}
                  className={`category-list-text-holder w-inline-block${cur ? " w--current" : ""}`}
                >
                  <div className="category-list-text">{categoryLabel(c)}</div>
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
