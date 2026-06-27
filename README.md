# ECTROAUTOS Website

A React + Tailwind CSS marketing & catalog site for ECTROAUTOS Pvt. Ltd. (OPC), built for SEO
(per-page meta tags, JSON-LD structured data, sitemap.xml, robots.txt) and lead generation
(every product and the Order page link straight to WhatsApp).

## Pages

- `/` — Home (hero, why-choose-us, featured products, industries served, SEO content block)
- `/about` — Company story, manufacturing approach, mission & vision
- `/products` — Full catalog grouped by Visual Warning / Audio & Communication / Control Systems
- `/products/:slug` — Individual product page (features, applications, related products)
- `/order` — Enquiry form that builds a pre-filled WhatsApp message, plus direct contact info

A floating WhatsApp button (bottom-right) appears on every page.

## Running it locally

You'll need [Node.js](https://nodejs.org) 18+ installed.

```bash
npm install
npm run dev       # starts a local dev server, usually at http://localhost:5173
```

To build for production:

```bash
npm run build      # outputs static files to /dist
npm run preview    # preview the production build locally
```

## Before you go live — things to update

1. **WhatsApp number** — set in `src/lib/whatsapp.js` (currently `918714914848`, i.e. +91
   8714914848). Change this one line and it updates everywhere on the site.
2. **Domain** — replace `https://www.ectroautos.com` with your real domain in:
   - `src/lib/seo.jsx` (`SITE_URL`)
   - `index.html` (canonical link, default meta tags)
   - `public/robots.txt` and `public/sitemap.xml`
3. **Product images** — every product currently uses a hand-drawn placeholder illustration
   (`src/components/ProductArt.jsx`) so the catalog isn't empty while you gather real photos.
   Swap these for actual photography by replacing `<ProductArt slug={...} />` with an `<img>`
   tag in `ProductCard.jsx` and `ProductDetail.jsx`, and add real photos to `public/images/`.
4. **Social share image** — add a real `og-image.jpg` (1200×630px recommended) to the `public/`
   folder; it's already referenced by the SEO component as the default share image.
5. **Product content** — all product copy, features, and applications live in one file:
   `src/data/products.js`. Add, remove, or edit products there; pages update automatically.

## Deploying

This is a static single-page app, so it works on any static host. Two ready-made configs are
included:

- **Netlify** — `public/_redirects` is already set up so that direct links like
  `/products/led-light-bars` load correctly instead of 404ing.
- **Vercel** — `vercel.json` does the same via rewrites.

If you use another host, make sure it serves `index.html` for all routes (this is required for
any React Router app).

## A note on SEO

This site sets per-page `<title>`, meta description, canonical URL, Open Graph/Twitter tags,
and JSON-LD structured data on every route (see `src/lib/seo.jsx`). That covers the on-page
fundamentals. Because this is a client-rendered single-page app, for the best possible Google
indexing you may also want to:

- Submit `sitemap.xml` to Google Search Console once the site is live.
- Consider a prerendering/SSG step (e.g. `vite-plugin-ssg`) or moving to a framework with
  server-side rendering (e.g. Next.js) down the road if organic search becomes a major channel —
  this isn't required to get indexed, but it can improve how quickly and completely search
  engines pick up content.
