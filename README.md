# Gridvanta

Landing page for Gridvanta, built with Next.js (App Router), React, TypeScript and Tailwind CSS v4.
The layout, pacing and motion follow skydio.com: a floating pill nav over a full-bleed product
film, a big headline set low on the left, a row of picture cards that widen as you move across
them, tall dark product cards with a "+" for details, tabs that advance on their own, and a
sideways team carousel. The copy is unchanged from the original page. It has a light and a dark
theme, and is set up for search engines and link previews.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
npm run lint
```

Deploy by importing the repository into Vercel.

## Light and dark

The page follows the visitor's system setting until they press the sun/moon button in the nav.
The choice is saved in `localStorage` under `gridvanta-theme`, and a script in
`src/app/layout.tsx` applies it before the page paints. Colours are CSS variables in
`src/app/globals.css`, taken from the design system (Basalt, Volt & Ember; warm paper in light
mode). Sections with the `night` class (hero, Technology, Demo, footer) stay dark in both themes.

## What runs in the browser

- **Inspection console** (`components/Console.tsx`): the simulated mission from the original page.
  The drone flies spans 12–14, four faults appear, then they rank by severity. Visual, Thermal and
  Compare views, evidence and trend for each finding, and the work-order button.
- **Contact form** (`sections/ContactForm.tsx`): opens the visitor's email app addressed to
  hello@gridvanta.com with the message filled in, as the original did.
- The widening problem cards, the "+" product cards, the asset tabs, the team carousel,
  reveal-on-scroll (`components/RevealObserver.tsx`) and the nav.

Everything else renders on the server, so search engines see the full text.

## The design system page

The original's "Design system" view is its own page at `/design-system`
(`src/app/design-system/page.tsx`), linked from the footer. Its colour swatches read the live
theme colours.

## The product film

`public/video/gridvanta-inspection.mp4` (12 seconds, loops seamlessly, about 1 MB) with its poster
frame `gridvanta-inspection-poster.webp`. It was drawn for this site (no stock footage): a drone
flies a transmission corridor at dusk, the view switches to thermal, the hot joint blooms, and the
findings panel ranks four faults. It plays only while on screen, and not at all for visitors who
ask for reduced motion. To use real footage later, replace both files (16:9) or change the paths
in `sections/Hero.tsx`.

## SEO

- Title, description, keywords and canonical URL (`src/app/layout.tsx`, values in `src/site.ts`)
- Share cards with a 1200 x 630 image (`src/app/opengraph-image.jpg`, `twitter-image.jpg`)
- `robots.txt`, `sitemap.xml`, web app manifest, favicons from the logo, theme colours
- Organization (with the team), WebSite and SoftwareApplication structured data (JSON-LD)

**Domain:** until you set one, the site uses Vercel's production address. When you have a domain,
add it to the Vercel project, set `NEXT_PUBLIC_SITE_URL` (e.g. `https://gridvanta.com`) and
redeploy, then add the domain in Google Search Console and submit `/sitemap.xml`.

## Still to fill in

- Portraits for Obed Aboje and Paul Okpe (4:5), in `sections/Team.tsx`. Until then their cards
  show initials.
