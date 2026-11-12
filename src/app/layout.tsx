import type { Metadata } from "next";
import { Header } from "@/components/header";
import Link from "next/link";
import { CardArt } from "@/components/card-art";
import { getProfiles } from "@/lib/content";
import "./directory.css";
import { Footer } from "@/components/footer";
import { indexable, siteName, siteUrl } from "@/lib/site";
import "./globals.css";
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteName} — A better hand starts here`,
    template: `%s | ${siteName}`,
  },
  description:
    "Understand credit cards, explore your options, and make your next move with confidence.",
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
          href="/fonts/dm-sans.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Header
          cardMenu={
            <>
              <div className="card-menu-heading">
                <span className="eyebrow">EXPLORE CARD TYPES</span>
                <Link href="/cards/">View all types ↗</Link>
              </div>
              <div className="card-menu-grid">
                {getProfiles().map((profile) => (
                  <Link key={profile.slug} href={`/cards/${profile.slug}/`}>
                    <CardArt profile={profile} />
                    <strong>{profile.label}</strong>
                    <span>{profile.description}</span>
                  </Link>
                ))}
              </div>
              <p className="card-menu-note">
                Category guides, not individual issuer offers.
              </p>
            </>
          }
        />
        {children}
        <Footer />
      </body>
    </html>
  );
}
