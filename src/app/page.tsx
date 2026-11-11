import Link from "next/link";
import { HeroFan } from "@/components/hero-fan";
import { CardArt } from "@/components/card-art";
import { EditorialArt } from "@/components/editorial-art";
import "./home.css";
import { Arrow } from "@/components/icons";
import { getArticles, getProfiles } from "@/lib/content";
import { jsonLd, pageMetadata, siteName, siteUrl } from "@/lib/site";

export const metadata = pageMetadata(
  "Credit card guides & comparisons",
  "Explore credit card types, compare costs and benefits, and learn how fees, interest, and rewards work.",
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
            <span className="gold-rule" /> CREDIT CARDS, EXPLAINED
          </p>
          <h1 id="hero-title">
            <span>Your</span>
            <span>next</span>
            <span className="hero-last-word">
              card<span className="gold">.</span>
            </span>
          </h1>
          <div className="hero-message">
            <p>
              Compare card types, costs, and benefits.
              <br />
              Learn what to check before you apply.
            </p>
            <Link
              href="/cards/"
              className="hero-cta"
              aria-label="Explore card types"
            >
              <span>Explore card types</span>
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
          <span>EXPLORE THE FIVE CARD TYPES</span>
          <span>ORIGINAL CONCEPT CARD ART — NOT ISSUER OFFERS</span>
        </div>
      </section>
      <div className="home-contents container">
        <span className="eyebrow">ON THIS PAGE</span>
        <a href="#find-your-angle">
          01 / Card types <Arrow diagonal />
        </a>
        <a href="#home-journal">
          02 / Guides <Arrow diagonal />
        </a>
        <a href="#home-compare">
          03 / Compare <Arrow diagonal />
        </a>
      </div>
      <section
        className="home-angle container"
        id="find-your-angle"
        aria-labelledby="angle-title"
      >
        <div className="home-angle-heading">
          <p className="eyebrow">01 / THE CARD DIRECTORY</p>
          <h2 id="angle-title">
            Choose a
            <br />
            card type<span className="gold">.</span>
          </h2>
          <p>Explore rewards, fees, and features by category.</p>
          <aside className="home-note">
            <span className="eyebrow">BEFORE YOU APPLY</span>
            <p>
              What will this card
              <br />
              <em>cost you each year?</em>
            </p>
            <Link href="/learn/annual-fee-checklist/" className="text-link">
              Read the annual fee checklist <Arrow diagonal />
            </Link>
          </aside>
        </div>
        <div className="home-directory">
          {profiles.map((profile, index) => (
            <Link
              href={`/cards/${profile.slug}/`}
              className="home-directory-item"
              key={profile.slug}
            >
              <span className="eyebrow">0{index + 1}</span>
              <div className="home-mini-card">
                <CardArt profile={profile} />
              </div>
              <div>
                <h3>{profile.label}</h3>
                <p>{profile.idealFor}</p>
              </div>
              <Arrow diagonal />
            </Link>
          ))}
          <p className="home-directory-foot">
            CATEGORY GUIDES — NOT INDIVIDUAL CARD RECOMMENDATIONS
          </p>
        </div>
      </section>
      <section
        className="home-journal"
        id="home-journal"
        aria-labelledby="journal-title"
      >
        <div className="container">
          <div className="home-section-heading">
            <div>
              <p className="eyebrow">02 / FROM THE JOURNAL</p>
              <h2 id="journal-title">Credit card guides.</h2>
            </div>
            <Link href="/journal/" className="text-link">
              Browse the Journal <Arrow diagonal />
            </Link>
          </div>
          <div className="home-stories">
            <article className="home-lead-story">
              <Link href={`/learn/${articles[0].slug}/`}>
                <div className="home-story-scene" aria-hidden="true">
                  <span className="eyebrow">CHOOSING A CARD</span>
                  <div className="home-story-card">
                    <CardArt profile={profiles[0]} />
                  </div>
                  <div className="home-story-paper">
                    <span>BEFORE YOU CHOOSE</span>
                    <strong>
                      Spending.
                      <br />
                      Fees.
                      <br />
                      <em>Rewards.</em>
                    </strong>
                    <span>A CHECKLIST BEFORE YOU APPLY</span>
                  </div>
                </div>
                <div className="home-story-meta">
                  <span>{articles[0].category}</span>
                  <span>{articles[0].minutes} MIN READ</span>
                </div>
                <h3>{articles[0].title}</h3>
                <p>{articles[0].description}</p>
                <span className="text-link">
                  Read the guide <Arrow diagonal />
                </span>
              </Link>
            </article>
            <div className="home-side-stories">
              <p className="eyebrow">MORE GUIDES</p>
              {articles.slice(1).map((article) => (
                <article key={article.slug}>
                  <Link href={`/learn/${article.slug}/`}>
                    <div className="home-side-art">
                      <EditorialArt kind={article.art} />
                    </div>
                    <div>
                      <p className="eyebrow">
                        {article.category} / {article.minutes} MIN
                      </p>
                      <h3>{article.title}</h3>
                      <span className="text-link">
                        Read the guide <Arrow diagonal />
                      </span>
                    </div>
                  </Link>
                </article>
              ))}
              <Link href="/learn/" className="home-library-link">
                <span>
                  <strong>Browse all guides</strong>
                </span>
                <Arrow diagonal />
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section
        className="home-comparison container"
        id="home-compare"
        aria-labelledby="compare-title"
      >
        <div className="home-comparison-art" aria-hidden="true">
          <span className="eyebrow">CASH BACK / PREMIUM PERKS</span>
          <div className="home-compare-card first">
            <CardArt profile={profiles[1]} />
          </div>
          <span className="home-versus">&amp;</span>
          <div className="home-compare-card second">
            <CardArt profile={profiles[2]} />
          </div>
          <div className="home-compare-labels">
            <span>CASH BACK</span>
            <span>PREMIUM PERKS</span>
          </div>
        </div>
        <div className="home-comparison-copy">
          <p className="eyebrow">03 / SIDE BY SIDE</p>
          <h2 id="compare-title">
            Compare
            <br />
            card types.
          </h2>
          <p>
            Compare rewards, typical costs, and restrictions for two categories
            side by side.
          </p>
          <Link href="/compare/" className="button primary">
            Start a comparison <Arrow diagonal />
          </Link>
          <span className="home-small-note">
            Category guides, not individual issuer offers.
          </span>
        </div>
      </section>
    </main>
  );
}
