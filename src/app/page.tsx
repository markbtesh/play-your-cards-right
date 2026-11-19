import Link from "next/link";
import { StoryShelf } from "@/components/story-shelf";
import { CardDesk } from "@/components/card-desk";
import { HeroFan } from "@/components/hero-fan";
import { CardArt } from "@/components/card-art";
import { EditorialArt } from "@/components/editorial-art";
import { Arrow } from "@/components/icons";
import { getArticles, getProfiles, topics as siteTopics } from "@/lib/content";
import { jsonLd, pageMetadata, siteName, siteUrl } from "@/lib/site";
import "./home.css";

export const metadata = pageMetadata(
  "Credit card guides & comparisons",
  "Explore credit card types, compare costs and benefits, and learn how fees, interest, and rewards work.",
  "/",
);

export default function Home() {
  const profiles = getProfiles();
  const articles = getArticles();
  const topics: Record<string, string> = {
    "THE STARTING POINT": "Choosing a card",
    "SMARTER DECISIONS": "Fees & benefits",
    "CREDIT, EXPLAINED": "Credit basics",
  };
  return (
    <main id="main" className="card-edit">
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
      <section className="hero edit-hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow"><span className="gold-rule" /> CREDIT CARD GUIDES &amp; COMPARISONS</p>
          <h1 id="hero-title"><span>Choose a card.</span><span><em>Know the costs.</em></span></h1>
          <div className="hero-message">
            <p>
              Explore travel rewards, cash back, and other card types. Understand annual fees, interest, and redemption rules before you apply.
            </p>
            <div className="hero-actions"><Link
              href="#card-index"
              className="hero-cta"
              aria-label="Find your card type"
            >
              <span>Find your card type</span>
              <Arrow />
            </Link><Link href="/learn/find-your-card-fit/" className="hero-guide-link">New to credit cards? Start here <Arrow diagonal /></Link></div>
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
      </section>
      <section className="editorial-front container" aria-labelledby="front-title">
        <div className="front-heading"><div><p className="eyebrow">THE EVERYDAY CREDIT EDIT</p><h2 id="front-title">Make more of the cards<br/>already in your wallet.</h2></div><p>Understand your credit.<br/>Protect your accounts.<br/>Know what you're paying for.</p></div>
        <div className="front-mosaic">
          <Link className="photo-story lead-photo" href="/topics/credit-health/"><img src="/images/card-desk.jpg" alt="An unbranded navy card held over a notebook beside a laptop" width="1536" height="1024" loading="lazy"/><div><span className="story-tag">CREDIT HEALTH</span><h3>Your balance is only<br/>part of the picture.</h3><p>Utilization, reporting dates and the information behind your score.</p><span className="story-action">Explore credit health</span></div></Link>
          <Link className="photo-story security-photo" href="/topics/security-disputes/"><img src="/images/security-desk.jpg" alt="An unbranded card beside a phone and key on a blue desk" width="1536" height="1024" loading="lazy"/><div><span className="story-tag">SECURITY &amp; FRAUD</span><h3>Know the signs.<br/>Know your next step.</h3><span className="story-action">Protect your accounts</span></div></Link>
          <aside className="front-briefing"><p className="eyebrow">DECISIONS WORTH A CLOSER LOOK</p><Link href="/topics/credit-cards/#keep-or-close"><span>YOUR ACCOUNTS</span><h3>Keep it, change it,<br/>or close it?</h3><p>Consider the fee, the limit and how you actually use it.</p></Link><Link href="/topics/credit-cards/#authorized-users"><span>SHARING CREDIT</span><h3>One account.<br/>Two perspectives.</h3><p>What account owners and authorized users should ask first.</p></Link><Link className="briefing-library" href="/learn/">Browse the full library</Link></aside>
        </div>
        <div className="question-strip"><span>GET STRAIGHT TO IT</span><Link href="/topics/credit-health/#limits">Requesting a higher limit</Link><Link href="/topics/payments-costs/#interest">Unexpected interest</Link><Link href="/topics/security-disputes/#suspicious-charges">A charge you don't recognize</Link></div>
        <StoryShelf/>
        <CardDesk/>
        <div className="topic-directory"><div><p className="eyebrow">EXPLORE THE LIBRARY</p><h2>Follow your curiosity.</h2></div><div>{siteTopics.map(topic=><section key={topic.slug}><h3><Link href={`/topics/${topic.slug}/`}>{topic.title}</Link></h3>{topic.subtopics.map(sub=><Link key={sub.slug} href={`/topics/${topic.slug}/#${sub.slug}`}>{sub.title}</Link>)}</section>)}</div></div>
      </section>
      <section className="edit-index-section" id="card-index" aria-labelledby="index-title">
        <div className="edit-index container">
          <div className="edit-index-heading">
            <p className="eyebrow">THE CATEGORY INDEX</p>
            <h2 id="index-title">
              Five types.
              <br />
              Different
              <br />
              <em>priorities.</em>
            </h2>
            <p>
              Find out what each category offers, who it suits, and what to check.
            </p>
            <Link href="/compare/" className="button edit-outline">
              Compare card types <Arrow />
            </Link>
          </div>
          <div className="edit-index-list">
            {profiles.map((profile, index) => (
              <Link
                className="edit-index-row"
                href={`/cards/${profile.slug}/`}
                key={profile.slug}
              >
                <span className="edit-index-number">0{index + 1}</span>
                <div className="edit-index-copy">
                  <h3>{profile.label}</h3>
                  <p>{profile.description}</p>
                </div>
                <div className="edit-index-card">
                  <CardArt profile={profile} />
                </div>
                <Arrow diagonal />
              </Link>
            ))}
            <Link href="/cards/" className="edit-all-types">
              Browse the full directory <Arrow />
            </Link>
          </div>
        </div>
      </section>
      <section className="home-matchups container" aria-labelledby="matchups-title">
        <div className="home-section-title"><div><p className="eyebrow">SIDE BY SIDE</p><h2 id="matchups-title">Compare the trade-offs.</h2><p>Category comparisons to help narrow your search.</p></div><Link href="/compare/" className="text-link">Choose any two types <Arrow diagonal /></Link></div>
        <div className="matchup-grid">
          {[{first:profiles[0],second:profiles[1],title:"Travel rewards or cash back?",description:"Compare points and miles with cash rewards, including redemption rules and costs."},{first:profiles[2],second:profiles[0],title:"Premium perks or travel rewards?",description:"Compare additional benefits, annual fees, and restrictions."}].map(pair=><Link className="matchup" key={pair.first.slug} href={`/compare/?first=${pair.first.slug}&second=${pair.second.slug}`}><div className="matchup-art" aria-hidden="true"><CardArt profile={pair.first}/><span>vs.</span><CardArt profile={pair.second}/></div><h3>{pair.title}</h3><p>{pair.description}</p><span className="text-link">Compare these categories <Arrow diagonal/></span></Link>)}
        </div>
      </section>
      <section
        className="edit-journal container"
        aria-labelledby="journal-title"
      >
        <div className="edit-section-line">
          <div><p className="eyebrow">THE JOURNAL</p><h2 id="journal-title">From the Blog.</h2><p className="journal-intro">Guides to choosing a card, understanding fees, and learning the terms.</p></div>
          <Link href="/journal/" className="text-link">
            Browse all articles <Arrow diagonal />
          </Link>
        </div>
        <div className="edit-stories">
          <article className="edit-lead">
            <Link
              href={`/learn/${articles[0].slug}/`}
              className="edit-lead-link"
            >
              <div className="edit-lead-image">
                <img
                  src="/images/coastal-terrace.webp"
                  srcSet="/images/coastal-terrace-small.webp 640w, /images/coastal-terrace.webp 1200w"
                  sizes="(max-width: 700px) 100vw, 60vw"
                  width="1200"
                  height="800"
                  loading="lazy"
                  decoding="async"
                  alt="Sunlit stone arches beside a pool overlooking the sea"
                />
                <div className="edit-feature-card" aria-hidden="true"><CardArt profile={profiles[0]} /></div>
                <div className="edit-cover-copy">
                  <p className="eyebrow">
                    THE ESSENTIAL GUIDE / {articles[0].minutes} MIN READ
                  </p>
                  <h3>{articles[0].title}</h3>
                  <span className="edit-read">
                    Read the guide <Arrow diagonal />
                  </span>
                </div>
              </div>
              <p className="edit-lead-caption">
                Start with your spending. Then look at the fees and rewards.
              </p>
            </Link>
          </article>
          <div className="edit-support">
            {articles.slice(1,3).map((article, index) => (
              <article key={article.slug}>
                <Link href={`/learn/${article.slug}/`}>
                  <div className="edit-story-label">
                    <span>{topics[article.category]}</span>
                    <span>{article.minutes} MIN READ</span>
                  </div>
                  <h3>{article.title}</h3>
                  <div
                    className={`edit-story-art edit-story-art-${index}`}
                    aria-hidden="true"
                  >
                    {index === 0 ? (
                      <div className="edit-gold-card">
                        <CardArt profile={profiles[2]} />
                      </div>
                    ) : (
                      <EditorialArt kind={article.art} />
                    )}
                    <span className="edit-art-arrow">
                      <Arrow diagonal />
                    </span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="home-standards-section" aria-labelledby="standards-title">
        <div className="home-standards container">
          <div><p className="eyebrow">OUR EDITORIAL APPROACH</p><h2 id="standards-title">What goes<br/>into a review.</h2><p>Our product-review standard starts with source documents, costs, and limitations.</p><Link href="/methodology/" className="text-link">Read our methodology <Arrow diagonal/></Link></div>
          <ol><li><span>01</span><div><h3>Issuer sources</h3><p>Rates, fees, benefits, and restrictions checked against the issuer’s published terms.</p></div></li><li><span>02</span><div><h3>Benefits and costs together</h3><p>Annual fees, redemption conditions, and ongoing value—not just a welcome offer.</p></div></li><li><span>03</span><div><h3>Clear authorship and disclosures</h3><p>Named reviewers, verification dates, and any commercial relationships.</p></div></li></ol>
          <p className="standards-status">Our reviews use published issuer terms. We have no active affiliate partnerships.</p>
        </div>
      </section>
    </main>
  );
}
