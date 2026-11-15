import type { MetadataRoute } from "next";
import { cardReviews, cashBackMatchup, getArticles, getProfiles } from "@/lib/content";
import { indexable, siteUrl } from "@/lib/site";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  if (!indexable) return [];
  return [
    "/",
    "/cards/",
    "/compare/",
    cashBackMatchup,
    "/reviews/",
    ...cardReviews.map((card) => `/reviews/${card.slug}/`),
    "/learn/",
    "/journal/",
    "/about/",
    "/methodology/",
    "/disclosure/",
    "/privacy/",
    ...getProfiles().map((p) => `/cards/${p.slug}/`),
    ...getArticles().map((a) => `/learn/${a.slug}/`),
  ].map((path) => ({ url: new URL(path, siteUrl).href }));
}
