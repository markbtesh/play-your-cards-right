# Editorial structure and discovery

The design draws on TPG's topic-led navigation (https://thepointsguy.com/credit-cards), NerdWallet's grouped resource library and connected beginner guides (https://www.nerdwallet.com/credit-cards), and Experian's credit-health/security taxonomy (https://www.experian.com/blogs/ask-experian/). It retains this site's navy, pale blue, gold, rounded surfaces, custom illustrations and interactive card fan.

Five primary topics each contain four subtopics, managed once in src/lib/topics.ts and exposed through content.ts. Subtopics currently lead to real anchored overview sections within their hub. They are not presented as twenty finished long-form articles. When researched articles are commissioned, add the canonical article link to the corresponding subtopic instead of duplicating pages across hubs.

Native details menus work without client hydration, are grouped so only one is open, and support Escape/outside dismissal after hydration. Topic and article content remains server-rendered static HTML. No new runtime data fetching or animation dependency was added.

Hub surfaces: topic navigation pills, a featured starting point, subtopic summaries, source-backed background, available guides, connected topics. Article surfaces: sticky table of contents, sibling subtopics, contextual related questions and next reading. Home and library expose the same taxonomy. No popularity, freshness, expert-review or personalized recommendation claims are fabricated.

Future content: expand authorized users, keep/close decisions, utilization/reporting, limits, fraud response and prevention. Each article should answer a distinct intent and link to the next useful question. Existing articles remain the only long-form guide inventory; richer article-specific relationships should grow with that inventory.
