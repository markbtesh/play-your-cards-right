# Play Your Cards Right

A Next.js / React / TypeScript editorial website with custom SVG/CSS card art and Motion interactions. No CMS, content API, database, or tracking service is required.

## Run

```sh
npm ci
npm run dev
```

`npm run verify` runs type checking, content integrity tests, a production static export to `out/`, and static SEO/asset/bundle checks.

For browser checks, serve `out/` at `http://127.0.0.1:3000` and run `npm run test:browser`. Set `TEST_URL` or `CHROME_PATH` when using a different server or Chrome binary.

## Architecture

- `src/app/`: pre-rendered routes, metadata, robots, sitemap, and page templates.
- `src/lib/content.ts`: typed local content and lookup functions. This is the boundary to replace when connecting a CMS. Pages do not fetch their own copies of content.
- `src/components/hero-fan.tsx`: isolated interactive hero. Pointer tilt uses Motion values and springs, not React state. No perpetual animation loop. Motion settles at rest; no content requests.
- Explorer and comparison controls work entirely on local data. The navigation is the only shared client component.
- `globals.css`: shared design tokens and responsive component styles. No UI kit or second animation library.
- Local font files avoid external font requests. Licenses are in `public/fonts/`.

Structured article sections deliberately avoid an MDX parser dependency in this first edition. Add MDX only if richer authoring needs it, or map a CMS's rich-text blocks at the content boundary.

## Content status

The five illustrated cards represent categories, not real financial products. No issuer offers, affiliate destinations, ratings, fabricated authors, or testimonials are present. Guides are starter editorial content that needs an operator/editor's review before public launch.

The private preview is `noindex`. Build with `NEXT_PUBLIC_SITE_URL=https://your-domain.example` and `SITE_INDEXABLE=true` only after the public domain and editorial content are finalized. Canonicals, breadcrumbs, Article/WebSite structured data, and a conditional sitemap are included. Indexing is not a ranking guarantee.

## Next stages

1. Confirm market, editorial owner, and reviewed initial content.
2. Add verified product records and review methodology before real reviews or affiliate offers.
3. Add author identities, publish/verification dates, operator contact details, and final privacy policy.
4. Connect a CMS through the existing content functions when publishing volume requires it.
5. Configure the public domain, enable indexing, submit the sitemap in Search Console, and monitor field Core Web Vitals.

## Performance intent

Editorial HTML is generated at build time and served statically. There are no content/API requests or per-visit server rendering costs. Standard Next.js client navigation can fetch route payloads; these are static assets, not a backend content API. The hero library is scoped to the homepage. Use production browser measurements, not development-server metrics, when assessing performance.
