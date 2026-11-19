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
      <section className="home-standards-section" aria-labelledby="standards-title">
        <div className="home-standards container">
          <div><p className="eyebrow">OUR EDITORIAL APPROACH</p><h2 id="standards-title">Know what<br/>you’re reading.</h2><p>Our learning guides explain card categories and everyday credit decisions.</p><Link href="/methodology/" className="text-link">Read our methodology <Arrow diagonal/></Link></div>
          <ol><li><span>01</span><div><h3>Official source material</h3><p>Links to consumer guidance let you check the context behind an explanation.</p></div></li><li><span>02</span><div><h3>Benefits and costs together</h3><p>Annual fees, redemption conditions, and ongoing value—not just a welcome offer.</p></div></li><li><span>03</span><div><h3>Clear authorship and disclosures</h3><p>Educational examples are kept separate from product offers and recommendations.</p></div></li></ol>
          <p className="standards-status">We publish educational guides, not rated product reviews. We have no active affiliate partnerships.</p>
        </div>
      </section>
    </main>
  );
}
