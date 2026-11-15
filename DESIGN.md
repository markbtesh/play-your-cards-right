# Play Your Cards Right — The Card Edit

The homepage follows the second approved visual concept, with restrained proportions: a white editorial canvas with a light-blue-to-white hero gradient, navy DM Serif Display headlines, DM Sans controls/body copy, fine gold dividers, and rounded imagery. Fonts are self-hosted with licenses in public/fonts.

The opening hero retains the interactive offscreen card fan. The reading room uses one original illustrative travel image with an oversized top-aligned title and a small overlapping concept card, plus two supporting guides. The final section is a compact numbered category index with a direct comparison link. This replaces the previous tabbed goal explorer; no duplicate selection interface remains on the homepage.

The hero is the only interactive client component needed on the homepage. Content sections and category links are server rendered. The existing category directory, selection tray, and URL-driven comparison retain their behavior. No new runtime dependencies, CMS, or content API calls.

The lead photo uses responsive WebP files, explicit dimensions, lazy loading, and local delivery. Asset provenance and prompt are in public/images/ASSETS.md. It depicts an illustrative scene, not a verified property or issuer benefit.

Validation: npm run verify, tests/browser.mjs, tests/home-tools.mjs. Browser checks cover four viewport widths, fan interaction, category navigation, comparison, internal links, reduced motion, and image loading. Preview remains noindex.
