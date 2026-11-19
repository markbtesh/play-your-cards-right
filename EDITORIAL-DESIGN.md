# Editorial structure and discovery

The design draws on TPG's topic-led navigation (https://thepointsguy.com/credit-cards), NerdWallet's grouped resource library and connected beginner guides (https://www.nerdwallet.com/credit-cards), and Experian's credit-health/security taxonomy (https://www.experian.com/blogs/ask-experian/). It retains this site's navy, pale blue, gold, rounded surfaces, custom illustrations and interactive card fan.

Five primary topics each contain four subtopics, managed once in src/lib/topics.ts and exposed through content.ts. Subtopics currently lead to real anchored overview sections within their hub. They are not presented as twenty finished long-form articles. When researched articles are commissioned, add the canonical article link to the corresponding subtopic instead of duplicating pages across hubs.

Native details menus work without client hydration, are grouped so only one is open, and support Escape/outside dismissal after hydration. Topic and article content remains server-rendered static HTML. No new runtime data fetching or animation dependency was added.

Hub surfaces: topic navigation pills, a featured starting point, subtopic summaries, source-backed background, available guides, connected topics. Article surfaces: sticky table of contents, sibling subtopics, contextual related questions and next reading. Home and library expose the same taxonomy. No popularity, freshness, expert-review or personalized recommendation claims are fabricated.

Future content: expand authorized users, keep/close decisions, utilization/reporting, limits, fraud response and prevention. Each article should answer a distinct intent and link to the next useful question. Existing articles remain the only long-form guide inventory; richer article-specific relationships should grow with that inventory.

## Revision: working editorial desk

Replaced the homepage's uniform topic cards with a photo-led editorial mosaic, account-decision briefing, direct question links and a five-mode Card Desk. Topic hubs now pair a compact photographic masthead with a topic-specific working component and expandable field-guide rows. Two original generated photographs are stored as optimized local JPEGs in public/images, with explicit dimensions and lazy loading below the hero. They depict unbranded example cards, not real products.

The Card Desk supports utilization, flat cash-back value after annual fee, a simple thirty-day interest illustration, three fraud-response starting points and three keep/close decision paths. It performs no API calls, connects no accounts and does not persist inputs. Calculations state their assumptions and do not predict scores or eligibility. The interface distinguishes existing-card fraud from new-account identity theft.

## Revision: publication masthead and reading composition

Combined the logo, five topic menus, search and journal access in one masthead row, with a compact reading rail below. Added native-dialog search over the existing content index, including empty results and Escape/focus handling. The footer now exposes the same subtopics.

Added four short source-linked guides, with their primary CFPB/FTC reference on the article: closing an unused account, freezes vs fraud alerts, reporting-error preparation, and purchase grace periods. StoryShelf pairs one lead image/headline/takeaway with three smaller stories, prioritizing the current topic. A new original statements photograph is optimized as a local JPEG. These are illustrated educational examples, not actual card products or statements. No popularity claims, fabricated author credentials, or invented financial offers are used.

## November 19 — publication redesign and competitive review

Reviewed rendered desktop pages for The Points Guy and Bankrate, and the accessible page/navigation structure for NerdWallet (its browser page returned an anti-bot challenge). The critical gap was hierarchy and content depth, not merely whitespace. TPG uses a dominant masthead and differentiated editorial scale; Bankrate provides immediate task selection; NerdWallet groups tools and guides around decisions.

Replaced the compact masthead with a substantial brand row and dedicated five-pillar navigation. Consolidated the navigation and story CSS instead of retaining their historical overrides. Introduced serif editorial headlines, collection mastheads, cover-story leads, more purposeful photography, and open subtopic explanations. Menus link directly to each relevant local tool. Removed the repeated homepage journal and repeated hub reading-path sections. Corrected article reading-path relevance from the article's topic. Preserved the card fan and comparison behavior, search, local calculators, static export, and owner-only audience.

New generated image: `public/images/credit-report-review.webp`, generated with the built-in image tool, resized to 1500px WebP for delivery. Brief: sophisticated editorial still life of a magnifying glass over abstract account records on a navy folder, pale-blue blank card, directional sunlight, no words, product names, logos or numbers. Full generation prompt is summarized in the asset manifest.

Limit: the library still consists of seven short guides. This redesign does not create comprehensive reporting, verified reviewers, product ratings, or affiliate offers.
