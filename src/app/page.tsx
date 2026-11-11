import Link from "next/link";
import { HeroFan } from "@/components/hero-fan";
import { CardArt } from "@/components/card-art";
import { EditorialArt } from "@/components/editorial-art";
import "./home.css";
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
      <div className="home-contents container">
        <span className="eyebrow">A BETTER HAND STARTS HERE</span>
        <a href="#find-your-angle">
          01 / Find your fit <Arrow diagonal />
        </a>
        <a href="#home-journal">
          02 / Get perspective <Arrow diagonal />
        </a>
        <a href="#home-compare">
          03 / Weigh your options <Arrow diagonal />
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
            What’s
            <br />
            your angle<span className="gold">?</span>
          </h2>
          <p>
            Start with the life you lead.
            <br />
            Then find the kind of card that fits.
          </p>
          <aside className="home-note">
            <span className="eyebrow">A NOTE BEFORE YOU START</span>
            <p>
              The best-looking offer
              <br />
              isn’t always
              <br />
              <em>your best move.</em>
            </p>
            <Link href="/learn/find-your-card-fit/" className="text-link">
              Find your starting point <Arrow diagonal />
            </Link>
            <span className="home-note-signature">Play your cards right.</span>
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
            FIVE WAYS TO THINK ABOUT YOUR NEXT CARD. NO ONE-SIZE-FITS-ALL
            ANSWER.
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
              <h2 id="journal-title">
                A little perspective.
                <br />
                <span>A better next move.</span>
              </h2>
            </div>
            <Link href="/journal/" className="text-link">
              Inside the Journal <Arrow diagonal />
            </Link>
          </div>
          <div className="home-stories">
            <article className="home-lead-story">
              <Link href={`/learn/${articles[0].slug}/`}>
                <div className="home-story-scene" aria-hidden="true">
                  <span className="eyebrow">
                    THE OPENING HAND / FIELD GUIDE NO. 01
                  </span>
                  <div className="home-story-card">
                    <CardArt profile={profiles[0]} />
                  </div>
                  <div className="home-story-paper">
                    <span>BEFORE YOU CHOOSE</span>
                    <strong>
                      Your habits.
                      <br />
                      Your priorities.
                      <br />
                      <em>Your call.</em>
                    </strong>
                    <span>START WITH THE RIGHT QUESTIONS ↗</span>
                  </div>
                  <span className="home-scene-caption">
                    GOOD QUESTIONS. BETTER DECISIONS.
                  </span>
                </div>
                <div className="home-story-meta">
                  <span>{articles[0].category}</span>
                  <span>{articles[0].minutes} MIN READ</span>
                </div>
                <h3>{articles[0].title}</h3>
                <p>{articles[0].description}</p>
                <span className="text-link">
                  Read the opening story <Arrow diagonal />
                </span>
              </Link>
            </article>
            <div className="home-side-stories">
              <p className="eyebrow">ALSO WORTH YOUR ATTENTION</p>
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
                        Take a closer look <Arrow diagonal />
                      </span>
                    </div>
                  </Link>
                </article>
              ))}
              <Link href="/learn/" className="home-library-link">
                <span>
                  New to all this?<strong>Start with the fundamentals.</strong>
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
          <span className="eyebrow">
            TWO PERSPECTIVES. ONE CLEARER PICTURE.
          </span>
          <div className="home-compare-card first">
            <CardArt profile={profiles[1]} />
          </div>
          <span className="home-versus">&amp;</span>
          <div className="home-compare-card second">
            <CardArt profile={profiles[2]} />
          </div>
          <div className="home-compare-labels">
            <span>THE EVERYDAY</span>
            <span>THE EXTRA MILE</span>
          </div>
        </div>
        <div className="home-comparison-copy">
          <p className="eyebrow">03 / SIDE BY SIDE</p>
          <h2 id="compare-title">
            The difference
            <br />
            is in the details.
          </h2>
          <p>
            Rewards tell part of the story. Costs, habits, and trade-offs tell
            the rest. Put two card types next to each other and see what matters
            to you.
          </p>
          <Link href="/compare/" className="button primary">
            Compare your options <Arrow diagonal />
          </Link>
          <span className="home-small-note">
            Category guides, not individual issuer offers.
          </span>
        </div>
      </section>
      <section className="home-point container">
        <span className="eyebrow">OUR POINT OF VIEW</span>
        <h2>
          Play the long game.
          <br />
          <span>Read the small print.</span>
        </h2>
        <Link href="/about/" className="text-link">
          Get to know us <Arrow diagonal />
        </Link>
      </section>
    </main>
  );
}
