import {ConnectedFooter} from "@/components/connected-footer";
import Script from "next/script";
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
import "./site-v3.css";
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteName}: a better hand starts here`,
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
        {process.env.NODE_ENV === "development" && (
          <Script
            src="//unpkg.com/react-grab/dist/index.global.js"
            crossOrigin="anonymous"
            strategy="beforeInteractive"
          />
        )}
        <link
          rel="preload"
          href="/fonts/archivo-var.woff2"
          as="font"
          type="font/woff2"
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

        {process.env.NODE_ENV === "development" && process.env.REACTOR_TOKEN && process.env.REACTOR_URL ? (
          <script src={process.env.REACTOR_URL + "/overlay.js"} data-session={process.env.REACTOR_TOKEN} defer />
        ) : null}
      </body>
    </html>
  );
}
