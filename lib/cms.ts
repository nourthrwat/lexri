/**
 * Blog ("AI Tools") content exported from the Webflow CMS.
 * Edit content/cms.json to change posts and categories.
 */
import cms from "@/content/cms.json";

export type Img = { src: string; srcSet?: string; sizes?: string };

export type Post = {
  slug: string;
  title: string;
  categoryName: string;
  thumbnail: Img;
  metaTitle: string;
  description: string;
  ogImage: string | null;
  mainImage: Img;
  date: string;
  subheadingHtml: string;
  bodyHtml: string;
  related: string[];
  relatedSubheading: string;
  relatedHeading: string;
};

export type Category = {
  slug: string;
  name: string;
  label?: string;
  description: string;
  posts: string[];
  nav: string[];
};

type Data = {
  posts: Post[];
  blogOrder: string[];
  featured: { slug: string; image: Img; paragraph: string }[];
  categoriesOnBlog: string[];
  categories: Record<string, Category>;
};

const data = cms as unknown as Data;

export const posts = data.posts;
export const categories = data.categories;
export const featured = data.featured;

export function getPost(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug);
}

export function getCategory(slug: string): Category | undefined {
  return categories[slug];
}

/** Posts in the order the AI Tools page lists them. */
export function blogPosts(): Post[] {
  return data.blogOrder.map((s) => getPost(s)!).filter(Boolean);
}

/** Category links shown on the AI Tools page, in Webflow's order. */
export function blogCategoryLinks(): Category[] {
  return data.categoriesOnBlog.map((s) => categories[s]).filter(Boolean);
}

export function categoryLabel(c: Category) {
  return c.label ?? c.name;
}
