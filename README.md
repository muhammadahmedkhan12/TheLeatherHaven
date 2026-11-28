# The Leather Haven website

Static website for theleatherhaven.com, built with [Astro](https://astro.build).
Every page is plain HTML and CSS with small pieces of JavaScript for the interactions,
so it is fast on phones and can be hosted for free.

## Quick start

You need Node.js 18.20 or newer.

```bash
npm install        # once
npm run dev        # local preview at http://localhost:4321 (updates as you edit)
npm run build      # makes the finished site in /dist
```

The `dist/` folder in this package is already built. You can open it with any static host
to see the site before changing anything.

## Before going live (TODO list)

| What | Where |
| --- | --- |
| Real email, WhatsApp number, address, social links | `src/config/site.ts` |
| Form endpoint so the quote and catalogue forms send (free account at formspree.io) | `src/config/site.ts` → `forms` |
| Google Analytics ID (optional; only loads after cookie consent) | `src/config/site.ts` → `analyticsId` |
| Finished catalogue PDF | `public/catalogue/the-leather-haven-hair-on-cowhide-2026-27.pdf` |
| Product sizes, minimum orders, lead times | `src/data/products.ts` |
| Photos and codes for satchels/backpacks and rugs | `src/data/products.ts` + `public/images/products/` |
| Confirm timeline estimate ranges with workshops | `src/data/content.ts` → `estimator` |
| Review FAQ answers and fee wording | `src/data/content.ts`, `src/pages/how-it-works.astro` |
| Photo of Ahmed and his father | `src/pages/index.astro` (founders block), `src/pages/about.astro` |
| Ahmed to approve the story text | `src/pages/about.astro`, home page quote |
| Lawyer review of privacy policy and terms | `src/pages/privacy.astro`, `src/pages/terms.astro` |

Search the code for `TODO` to find every item.

## Deploying

**Netlify (simplest):** push this folder to GitHub, then "Add new site → Import from Git" on Netlify.
`netlify.toml` already sets the build command and output folder.

**Cloudflare Pages:** connect the repo, build command `npm run build`, output directory `dist`.

Then point theleatherhaven.com at the host in your domain settings.

## Adding a product

1. Save the photo as WebP (about 920 × 650 px) in `public/images/products/`.
2. Add an entry to the right category in `src/data/products.ts`.
3. To enable "See another hide" on a card, list several photos of the same style cut from different hides in `images`.

## Project structure

```
src/
  config/site.ts          Business details, form endpoints, navigation
  data/products.ts        Categories, products, trims, hide swatches
  data/content.ts         Process steps, timeline estimator ranges, FAQ
  layouts/Base.astro      Page shell: SEO tags, header, footer, WhatsApp, lightbox
  styles/global.css       Colours, fonts, spacing, buttons, stitch styles
  components/
    Header.astro          Navigation, mobile menu, shrinks on scroll (M9)
    Footer.astro
    Journey.astro         Stitch line that draws through the 6 steps (M1)
    ProductCard.astro     Product card, "See another hide" (M2), opens zoom
    HideStrip.astro       "No two hides are alike" picker (M2)
    Lightbox.astro        Close-look zoom viewer (M3)
    Hotspots.astro        Inspection points on the Quality page (M4)
    QuoteForm.astro       6-step quote form with live summary and uploads (M5, F1, F6)
    TrimPicker.astro      Make it yours: trim and hardware (M6)
    Estimator.astro       Timeline estimate (M7)
    CatalogueForm.astro   Catalogue download form (F12)
    CallToAction.astro, WhatsAppButton.astro, Consent.astro, Icon.astro
  pages/                  One file per page; products/[slug].astro makes the category pages
public/
  images/                 Product, hide and site photos (cut from the 2026–27 catalogue)
  favicon.svg, robots.txt
```

## Design notes

- Vibe: the ranch atelier. Warm cream, espresso text, saddle-tan accent, matching the catalogue.
- Fonts: Playfair Display (headings) and Work Sans (body), self-hosted, no Google Fonts requests.
- Clean surfaces: solid hairlines, soft shadows on tools and summaries, and real hide photography for texture.
- Motion is short and only explains something. Everything shows instantly for visitors
  whose device asks for reduced motion, and the site works with JavaScript turned off.
