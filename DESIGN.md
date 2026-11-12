# Current visual direction

The user chose oversized cards fanning from offscreen left, opening and lifting as the pointer moves through them. This replaces the rejected first editorial-template design.

## Composition

The card fan is a full-bleed scene, anchored to a shared pivot outside the left edge. All five cards rotate around that point. Pointer angle selects the nearest card; neighbors spread and the selected card lifts with a spring. Selection persists when the pointer moves to the category link. Keyboard buttons and touch selection provide equivalent access.

The heading occupies the clear right-hand area. DM Sans at weight 500, tight tracking, and large scale creates the main hierarchy. Navy carries the typography and card material; gold is limited to one card, the wordmark detail, and small accents. Lower sections use indexed rows and an asymmetric editorial layout instead of repeating tile grids.

Mobile gives the headline its own reading area above the cropped card scene. The card artwork, headline, CTA, and category selectors remain separate.

## Implementation constraints

- Custom SVG artwork with no external image requests or animation videos.
- One animation library, loaded through Motion's feature boundary.
- Pointer values update outside React state; React only updates when the selected category changes.
- A fixed pivot avoids repeated geometry reads and moving-hitbox hover oscillation.
- No continuous idle animation. Springs settle. Reduced-motion preferences disable animated transitions.
- Editorial content remains pre-rendered and independent of the visual components.

## Verification

Desktop/mobile screenshots are inspected during implementation. Automated browser checks cover card sweep and tilt, category links, search, comparisons, mobile navigation, reduced motion, console errors, and horizontal overflow at 320, 390, 768, and 1440 pixels. Static-output checks cover internal assets and links, metadata, structured data, and the modern initial JavaScript budget.

The private preview remains non-indexable. Editorial content and real issuer data are still prerequisites for public launch.

## Journal composition

The Journal takes structural inspiration from Miles R Us: one lead feature, compact supporting stories, and subject-specific utility. Its card collage, paper note, typography, and gold/navy palette are original to this site. Topic filtering wraps server-rendered story content; the glossary uses native details elements. No new runtime dependencies or content API calls were added.

## Homepage editorial composition

The card fan leads into a compact contents strip, an illustrated five-type directory with a paper note, asymmetric Journal stories, and an overlapping two-card comparison. Reuses existing content and SVG artwork. All new homepage sections render on the server; no new client state, dependencies, or API calls. Route styles live in home.css; superseded homepage rules were removed from globals.css.

## Category navigation and comparison

The header receives server-rendered category menu content. The directory keeps filtering and a two-category tray in its existing client component. Selection persists across filtering and transfers through validated first/second query parameters to the comparison page. No product offers, API requests, or new dependencies.
