# Lexri website (Next.js)

A Next.js rebuild of [lexri.com](https://www.lexri.com), made from the published Webflow site. It keeps the same copy, layout, images, fonts and animations.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in /out
```

Requires Node 20.9 or newer.

## What's where

| Path | What it is |
| --- | --- |
| `app/page.tsx` | Home |
| `app/our-app/page.tsx` | Our App |
| `app/blog/page.tsx` | AI Tools (Webflow's Blog page) |
| `app/post/[slug]/page.tsx` | One AI tool page (Webflow's Blog Posts template) |
| `app/blog-categories/[slug]/page.tsx` | Category pages |
| `app/contact/page.tsx` | Request Tool form |
| `app/privacy-policy`, `app/terms-and-conditions`, `app/how-to-delete-your-account`, `app/support` | Legal and support pages |
| `app/influencer-partnerships/page.tsx` | Influencer Partnerships (published on Webflow, not linked in the menu) |
| `app/not-found.tsx` | 404 page |
| `components/Navbar.tsx`, `components/Footer.tsx` | Shared navbar and footer |
| `content/cms.json` | The 20 AI tool posts and 7 categories from the Webflow CMS |
| `app/webflow.css` | The Webflow stylesheet (shared CSS plus every page's styles, merged) |
| `public/images`, `public/fonts`, `public/lottie` | All assets, downloaded from the Webflow CDN |

### Editing copy

Static pages are plain JSX, so edit the text in the page file. The Webflow class names are kept, so styling comes from `app/webflow.css`.

AI tool posts and categories live in `content/cms.json`. Each post has its title, date, images, the rich text (`subheadingHtml`, `bodyHtml`) and the 3 related tools shown under it. List order on the AI Tools page is `blogOrder`.

### Animations

The Webflow Interactions (fade-ins on scroll, page-load animations, the menu open/close with the Lottie icon, hover effects, the FAQ accordion, the navbar colour change on the AI Tools pages, mouse-follow effects) run from the original interaction data in `lib/ix/data.json`, played by `lib/ix/engine.ts`. Elements are matched through the `data-w-id` attributes and class names kept in the markup. `app/ix-initial.css` hides animated elements until the engine starts, so nothing flashes on load.

### Forms

GitHub Pages has no server, so the newsletter and Request Tool forms post straight from the browser to a form service. Add its address (Formspree, Make, Zapier...) as a repository variable named `FORM_ENDPOINT` (Settings > Secrets and variables > Actions > Variables) and run the deploy again. Until then the forms show their error message.

## Deploy

Every push to `main` builds the site and publishes it to GitHub Pages (`.github/workflows/deploy.yml`). Settings > Pages > Source must be "GitHub Actions". The site is set to noindex while lexri.com is still on Webflow; remove `NEXT_PUBLIC_NOINDEX` from the workflow at launch.

## Notes

- Not rebuilt: Webflow template leftovers (`/about`, `/services`, `/projects`, `/project/*`, `/template/*`) and the two copies of Influencer Partnerships. None of them is linked from the site.
- The Privacy Policy and Terms pages link to `/licenses/how-to-delete-your-account`, which is also a 404 on the live site. It is kept as is; the working page is `/how-to-delete-your-account`.
- `app/sitemap.ts` generates `/sitemap.xml` (the Webflow site had none).
