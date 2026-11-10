import type { Metadata } from "next";

export const siteName = "Play Your Cards Right";
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://play-your-cards-right.broadart2.chatgpt.site";
export const indexable = process.env.SITE_INDEXABLE === "true";
export function pageMetadata(
  title: string,
  description: string,
  path: string,
): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | ${siteName}`,
      description,
      url: path,
      type: "website",
      images: [
        { url: "/social-card.png", width: 1200, height: 630, alt: siteName },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/social-card.png"],
    },
  };
}
export function jsonLd(value: unknown) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}
