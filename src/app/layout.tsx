import type { Metadata } from "next";
import { Header } from "@/components/header";
import Link from "next/link";
import { topics } from "@/lib/content";
import "./directory.css";
import { Footer } from "@/components/footer";
import { indexable, siteName, siteUrl } from "@/lib/site";
import "./globals.css";
import "./editorial.css";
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
        <Header menus={topics.map(topic => ({ slug: topic.slug, title: topic.title, content: (
          <div className="editorial-mega">
            <div className="mega-identity"><span className="eyebrow">EXPLORE THE TOPIC</span><h2>{topic.headline}</h2><p>{topic.description}</p><Link href={`/topics/${topic.slug}/`}>Visit {topic.title.toLowerCase()}</Link></div>
            <div className="mega-subtopics">{topic.subtopics.map(sub => <Link key={sub.slug} href={`/topics/${topic.slug}/#${sub.slug}`}><strong>{sub.title}</strong><span>{sub.description}</span></Link>)}</div>
            <aside className="mega-feature"><span className="eyebrow">A USEFUL START</span><h3>{topic.links[0].label}</h3><img className="mega-photo" src={topic.slug === "security-disputes" ? "/images/security-desk.jpg" : "/images/card-desk.jpg"} alt="" width="1536" height="1024" loading="lazy"/><Link href={topic.links[0].href}>Start reading</Link><Link href="/learn/">Browse the learning library</Link></aside>
          </div>
        ) }))} />
        {children}
        <Footer />
      </body>
    </html>
  );
}
