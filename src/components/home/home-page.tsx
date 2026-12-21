import type { CSSProperties } from 'react';
import { preload } from 'react-dom';
import { getHomeContent } from '../../lib/home';
import { CardDesk } from './card-desk';
import { HeroCalc } from './hero-calc';
import { NewsletterBand } from './newsletter-band';
import { PersonAvatar } from '../person-avatar';
import { RelatedHelpfulCount } from '../article-helpful';
function Glyph({ slug }: { slug: string }) {
  const paths: Record<string, string> = {
    'credit-cards': 'M12 2C9 6 3 9 3 13.5 3 16.5 5.3 18 7.6 18c1.5 0 2.9-.7 3.6-1.8L10 22h4l-1.2-5.8c.7 1.1 2.1 1.8 3.6 1.8 2.3 0 4.6-1.5 4.6-4.5C21 9 15 6 12 2z',
    rewards: 'M12 2l8 10-8 10-8-10z',
    'credit-health': 'M12 21s-7.5-4.6-9.6-9.1C.9 8.3 3.1 4.5 6.7 4.5c2.1 0 3.6 1.2 4.3 2.6.7-1.4 2.2-2.6 4.3-2.6 3.6 0 5.8 3.8 4.3 7.4C19.5 16.4 12 21 12 21z',
    'debt-repayment': 'M3 4h6v5h5v5h5v6H3z', 'security-disputes': 'M12 2l8 3v6c0 5-3.4 9.3-8 11-4.6-1.7-8-6-8-11V5z',
  };
  return <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">{slug === 'payments-costs' ? <><circle cx="12" cy="7" r="4.4"/><circle cx="6.8" cy="13.6" r="4.4"/><circle cx="17.2" cy="13.6" r="4.4"/><path d="M10.6 13h2.8l1.6 9H9z"/></> : <path d={paths[slug]}/>}</svg>;
}
function Photo({ src, eager = false }: { src: string; eager?: boolean }) { return <img src={src} alt="" width="1200" height="800" decoding="async" loading={eager ? 'eager' : 'lazy'}/>; }
type Post = ReturnType<typeof getHomeContent>['grace'];
const ReadTime = ({ minutes }: { minutes: number }) => <span className="rv-related-pill hv-pill-time"><svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><circle cx="10" cy="10" r="7" stroke="currentColor" strokeWidth="1.6"/><path d="M10 6v4l2.5 1.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg>{minutes} min</span>;
// A Blog post's byline and counts, as on the article pages: author and topic open it, the date and two counts close it.
const PostBy = ({ post }: { post: Post }) => <div className="hv-post-by"><PersonAvatar person={post.byline!.author} size={36}/><span><strong>{post.byline!.author.name}</strong><span>{post.topicTitle}</span></span></div>;
const PostFoot = ({ post }: { post: Post }) => <div className="hv-post-meta">{post.dateLabel && <time dateTime={post.publishedAt}>{post.dateLabel}</time>}<span className="hv-post-pills"><RelatedHelpfulCount slug={post.slug} className="hv-pill-helpful"/><ReadTime minutes={post.minutes}/></span></div>;
const answers = [
  ['21 days', 'When is my payment due?', 'Issuers must send your statement at least 21 days before the payment due date.', 'Statement vs. current balance', '/journal/statement-balance-vs-current-balance/'],
  ['No', 'Does checking my own credit hurt?', 'Checking your own report is a soft inquiry and does not affect scores.', 'Credit health guides', '/topics/credit-health/'],
  ['Weekly', 'How often are reports free?', 'Weekly from each of the three nationwide bureaus, at AnnualCreditReport.com.', 'Dispute a report error', '/learn/credit-report-error-checklist/'],
  ['$0', 'Does a credit freeze cost anything?', 'Placing and lifting a freeze is free at Equifax, Experian and TransUnion.', 'Freeze vs. fraud alert', '/journal/credit-freeze-or-fraud-alert/'],
];
export function HomePage() {
  preload('/fonts/archivo-var.woff2', { as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' });
  const h = getHomeContent();
  return <div className="home-v3">
    <section className="hv-hero" aria-labelledby="hero-title"><div className="hv-hero-box"><div className="hv-hero-copy">
      <h1 id="hero-title">Know the card{' '}<br/>before you{' '}<br/>play it.</h1><p className="hv-hero-deck">Carrying a balance? Enter what you owe, your APR and your monthly payment. See the month it hits zero, what it costs in interest, and how much sooner an extra $50 a month gets you there.</p><div className="hv-payoff"><HeroCalc/></div>
    </div><section className="hv-hand" aria-labelledby="hand-label"><h2 className="hv-hand-label" id="hand-label">Latest news</h2><ol>{h.hand.map((c, i) => <li key={c.slug} style={{ '--tilt': `${[2, .7, -.7, -2][i] ?? 0}deg`, '--inset': `${[28, 8, 8, 28][i] ?? 0}px`, '--z': i + 1 } as CSSProperties}><a className="hv-hand-card" href={c.href}>
      <Photo src={c.image!} eager/><span className="hv-hand-shade"/>
      <time className="hv-hand-date" dateTime={c.date}><span className="hv-mono">{c.month}</span>{' '}{c.rank}</time>
      <span className="hv-hand-copy"><span className="hv-hand-row"><span className="hv-hand-author">{c.author}</span>{' '}<span className="hv-mono hv-hand-meta">{c.minutes} min read</span></span>{' '}<span className="hv-hand-title">{c.title}</span></span>
      <span className="hv-hand-open" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17 17 7M8.5 7H17v8.5"/></svg></span>
    </a></li>)}</ol></section></div></section>
    <nav className="hv-topics" aria-label="Browse Blog topics">{h.topics.map(t => <a href={t.href} key={t.slug}><span><Glyph slug={t.slug}/></span><strong>{t.title}</strong></a>)}</nav>
    <section className="hv-latest hv-inner" aria-labelledby="latest-title"><div className="hv-section-head"><div><p className="hv-latest-label">The Blog</p><h2 id="latest-title">Questions worth<br/><span className="gold-on-light">a closer look.</span></h2></div><a className="hv-all" href="/journal/">All blog posts <span aria-hidden="true">&gt;</span></a></div>
      <div className="hv-editorial-grid"><div className="hv-stories">{h.stories.map(a => <a className="hv-story" key={a.slug} href={a.href}><Photo src={a.image!}/><div><PostBy post={a}/><h3>{a.title}</h3><p>{a.description}</p><PostFoot post={a}/></div></a>)}</div><aside className="hv-added" aria-labelledby="added-title"><h3 id="added-title">More posts</h3>{h.justAdded.map(a => <a key={a.slug} href={a.href}><span><PostBy post={a}/><span className="hv-added-title">{a.title}</span></span><Photo src={a.image!}/><PostFoot post={a}/></a>)}</aside></div>
      <div className="hv-field-notes"><div><h3>Plan it<br/>out</h3></div>{h.fieldNotes.map((a, i) => <a className="hv-field-note" key={a.slug} href={a.href}><span className="hv-mono">0{i + 1}</span><PostBy post={a}/><h3>{a.title}</h3><p>{a.description}</p><PostFoot post={a}/></a>)}<a className="hv-grace" href={h.grace.href}><span aria-hidden="true"/><PostBy post={h.grace}/><h3>{h.grace.title}</h3><p>{h.grace.description}</p><PostFoot post={h.grace}/></a></div>
    </section>
    <section className="hv-journal hv-inner" aria-labelledby="home-journal-title"><div className="hv-section-head"><div><p className="hv-latest-label">Guides</p><h2 id="home-journal-title">Build a clear<br/><span className="gold-on-light">understanding.</span></h2></div><a className="hv-all" href="/learn/">All guides <span aria-hidden="true">&gt;</span></a></div><div className="hv-journal-grid">{h.guideCards.map(g => <a href={g.href} key={g.slug}><Photo src={g.image!}/><div><span className="hv-story-topic">{g.topicTitle}</span><h3>{g.title}</h3><p>{g.description}</p><div className="hv-post-meta">{g.checkedDate && <span>Sources checked <time dateTime={g.sourceChecked}>{g.checkedDate}</time></span>}<span className="hv-post-pills"><ReadTime minutes={g.minutes}/></span></div></div></a>)}</div></section>
    <section className="hv-quick" aria-labelledby="quick-title"><div className="hv-quick-inner"><div className="hv-quick-label"><h2 id="quick-title">Quick answers</h2></div>{answers.map(([figure, question, answer, label, href]) => <div className="hv-answer" key={figure}><span className="hv-figure gold-on-dark">{figure}</span><h3>{question}</h3><p>{answer}</p><a href={href}>{label}</a></div>)}</div></section>
    <section id="card-desk" className="hv-desk hv-inner" aria-labelledby="desk-title"><div className="hv-desk-box"><Photo src={h.deskImage}/><div className="hv-desk-overlay"/><div className="hv-desk-copy"><p className="gold-on-dark">The Card Desk</p><h2 id="desk-title">Run your<br/>own numbers.</h2></div><CardDesk/></div></section>
    <section id="newsletter" className="hv-newsletter" aria-labelledby="nl-title"><div className="hv-news-inner"><div className="hv-news-copy"><p>Newsletter</p><h2 id="nl-title">New guides by email</h2><p>No offers or partner promotions. Unsubscribe anytime.</p></div><NewsletterBand topics={h.newsletterTopics}/></div></section>
  </div>;
}
