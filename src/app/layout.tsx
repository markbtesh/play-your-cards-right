import {ConnectedFooter} from "@/components/connected-footer";
import type { Metadata } from "next";
import { DesignPage } from "@/components/design-page";
import Link from "next/link";
import { topics, getArticles } from "@/lib/content";
import "./directory.css";
import { Footer } from "@/components/footer";
import { indexable, siteName, siteUrl } from "@/lib/site";
import "./globals.css";
import "./editorial.css";
import "./redesign.css";
import "./publication.css";
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteName} — A better hand starts here`,
    template: `%s | ${siteName}`,
  },
  description:
    "Understand credit cards, compare repayment approaches, and explore guides to credit health, rewards and account security.",
  robots: { index: indexable, follow: indexable },
  icons: { icon: "/icon.svg" },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link
          rel="preload"
          href="/fonts/hanken.ttf"
          as="font"
          type="font/ttf"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <DesignPage page="header" />
        {children}
        <ConnectedFooter/>

      </body>
    </html>
  );
}
