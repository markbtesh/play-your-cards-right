import Link from "next/link";
import { HeroFan } from "@/components/hero-fan";
import { Arrow } from "@/components/icons";
import { getArticles, getProfiles } from "@/lib/content";
import { jsonLd, pageMetadata, siteName, siteUrl } from "@/lib/site";

export const metadata = pageMetadata(
  "Your next move",
  "Understand the cards. See the possibilities. Make your next move with perspective.",
  "/",
);

export default function Home() {
  const profiles = getProfiles();
  const articles = getArticles();
  return (
    <main id="main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd({
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: siteName,
            url: siteUrl,
          }),
        }}
      />
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="gold-rule" /> THE ADVANTAGE IS UNDERSTANDING.
          </p>
          <h1 id="hero-title">
            <span>Your</span>
            <span>next</span>
            <span className="hero-last-word">
              move<span className="gold">.</span>
            </span>
          </h1>
          <div className="hero-message">
            <p>
              Better rewards start with better questions.
              <br />
              Know the cards. Find your advantage.
            </p>
            <Link
              href="/cards/"
              className="hero-cta"
              aria-label="Explore your options"
            >
              <span>Explore your options</span>
              <span className="round-arrow">
                <Arrow diagonal />
              </span>
            </Link>
          </div>
        </div>
        <HeroFan
          profiles={profiles.map(({ name, slug, label, tone }) => ({
            name,
            slug,
            label,
            tone,
          }))}
        />
        <div className="hero-margin-note">
          <span>INDEPENDENT THINKING.</span>
          <span>ORIGINAL CONCEPT CARD ART — NOT ISSUER OFFERS</span>
        </div>
      </section>
      <section className="container angles-section">
        <div className="angle-intro">
          <p className="eyebrow">01 / FIND YOUR ANGLE</p>
          <h2>
            Not every card.
            <br />
            The right <span className="outline-word">kind.</span>
          </h2>
          <p>Your habits. Your priorities. Start there.</p>
          <Link href="/compare/" className="text-link">
            Put two types side by side <Arrow diagonal />
          </Link>
        </div>
        <div className="angle-list">
          {profiles.map((p, i) => (
            <Link href={`/cards/${p.slug}/`} className="angle-row" key={p.slug}>
              <span className="row-index">0{i + 1}</span>
              <div>
                <h3>{p.label}</h3>
                <p>{p.description}</p>
              </div>
              <Arrow diagonal />
            </Link>
          ))}
        </div>
      </section>
      <section className="reading-section">
        <div className="container">
          <div className="reading-heading">
            <p className="eyebrow">02 / THE FIELD GUIDE</p>
            <h2>
              A sharper
              <br />
              point of view.
            </h2>
            <Link href="/learn/" className="text-link">
              All stories <Arrow diagonal />
            </Link>
          </div>
          <div className="reading-list">
            {articles.map((a, i) => (
              <article key={a.slug}>
                <Link href={`/learn/${a.slug}/`}>
                  <span className="reading-index">0{i + 1}</span>
                  <div className="reading-type">
                    <span>{a.category}</span>
                    <span>{a.minutes} MIN READ</span>
                  </div>
                  <h3>{a.title}</h3>
                  <span className="reading-arrow">
                    <Arrow diagonal />
                  </span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="container manifesto">
        <p className="eyebrow">03 / OUR POINT OF VIEW</p>
        <div>
          <h2>
            A shiny card is easy to like.
            <br />
            <span>
              The fine print deserves
              <br />
              your attention, too.
            </span>
          </h2>
          <div className="manifesto-bottom">
            <p>
              We’re building a clearer way to understand credit cards. The
              benefits, the costs, and the questions that make a difference.
            </p>
            <Link className="text-link" href="/about/">
              What we stand for <Arrow diagonal />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
