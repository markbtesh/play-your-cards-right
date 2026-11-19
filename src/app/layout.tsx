import type { Metadata } from "next";
import { Header } from "@/components/header";
import Link from "next/link";
import { topics } from "@/lib/content";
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
          href="/fonts/inter.ttf"
          as="font"
          type="font/ttf"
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
              <div className="mega-heading"><div><strong>Make sense of your next move.</strong><p>Explore credit, rewards, and everyday account questions.</p></div><Link href="/learn/">All guides</Link></div>
              <div className="mega-topics">
                {topics.map((topic) => (
                  <section key={topic.slug}>
                    <h2><Link href={`/topics/${topic.slug}/`}>{topic.title}</Link></h2>
                    <p>{topic.description}</p>
                    {topic.links.map((link) => <Link key={link.href} href={link.href}>{link.label}</Link>)}
                  </section>
                ))}
              </div>
            </>
          }
        />
        {children}
        <Footer />
      </body>
    </html>
  );
}
