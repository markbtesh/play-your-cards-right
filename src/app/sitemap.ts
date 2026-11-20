import {getConnections} from "@/lib/connections";
import type { MetadataRoute } from "next";
import { getArticles, getProfiles, topics } from "@/lib/content";
import { indexable, siteUrl } from "@/lib/site";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {

  return [
    "/",
    ...getConnections().navigation.flatMap(t=>t.groups.map(g=>g.href)),
    "/tools/",
    "/wallet/",
    "/glossary/",
    "/cards/",
    "/compare/",
    "/reviews/",
    ...topics.map((topic) => `/topics/${topic.slug}/`),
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
