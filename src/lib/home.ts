import { getBlogPosts, getGuides, getNewsPosts, topics, type Article } from './content.ts';
import { articlePath, topicPath } from './connections.ts';

const dateLabel = (iso?: string) => iso ? new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' }).format(new Date(iso)) : undefined;
const topicTitle = (slug?: string) => topics.find(t => t.slug === slug)!.title;

export function getHomeContent() {
  const guides = getGuides();
  // Guide cards show each guide's own photo (set in content.ts), so no picture repeats on the page.
  const guide = (slug: string) => {
    const article = guides.find(a => a.slug === slug);
    if (!article) throw new Error(`Missing homepage guide: ${slug}`);
    return { ...article, href: articlePath(slug), topicTitle: topicTitle(article.topic), checkedDate: dateLabel(article.sourceChecked) };
  };
  const post = (slug: string) => {
    const article = getBlogPosts().find(a => a.slug === slug);
    if (!article) throw new Error(`Missing homepage Blog post: ${slug}`);
    return { ...article, href: articlePath(slug), image: article.coverImage || article.image, topicTitle: topicTitle(article.topic), dateLabel: dateLabel(article.publishedAt) };
  };
  // The editorial section is the Blog; the card grid below it holds one guide per topic.
  // Story cards: two across, then three.
  const stories = ['why-credit-scores-differ', 'lost-card-first-steps', 'flat-rate-vs-category-rewards', 'interest-after-grace-period', 'credit-card-rates-fees-box'].map(post);
  const justAdded = ['credit-limit-increase-questions', 'rewards-redemption-value-changes', 'lower-limit-higher-utilization', 'refund-after-statement', 'clicked-card-alert-link', 'card-application-denied-next-steps'].map(post);
  const fieldNotes = ['which-card-to-pay-first', 'balance-transfer-payoff-check', 'prepare-hardship-call'].map(post);
  const grace = post('autopay-payment-did-not-post');
  const primarySlots = [...stories, ...justAdded, ...fieldNotes, grace];
  const guideCards = ['credit-card-repayment-plan', 'suspicious-alert-response-plan', 'credit-report-review-routine', 'card-comparison-workbook', 'rewards-value-plan', 'monthly-card-payment-routine'].map(guide);
  // The hero hand: the newest News post on top (with its photo), then up to three more News posts, then the newest
  // Blog posts to fill it, one per topic so the suits differ. Same-day posts follow the site's topic order, then slug.
  const topicOrder = (slug?: string) => topics.findIndex(t => t.slug === slug);
  const byDate = (x: Article, y: Article) => (y.publishedAt || '').localeCompare(x.publishedAt || '') || topicOrder(x.topic) - topicOrder(y.topic) || x.slug.localeCompare(y.slug);
  const handSize = 4;
  const picks: Article[] = getNewsPosts().slice(0, handSize);
  const suits = new Set(picks.map(p => p.topic));
  for (const post of [...getBlogPosts()].sort(byDate)) {
    if (picks.length >= handSize) break;
    if (primarySlots.some(p => p.slug === post.slug) || suits.has(post.topic)) continue;
    picks.push(post); suits.add(post.topic);
  }
  const day = (iso: string, opts: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat('en-US', { ...opts, timeZone: 'UTC' }).format(new Date(iso));
  const [top, ...rest] = picks;
  const hand = [top, ...rest.sort(byDate)].map(post => {
    return { slug: post.slug, href: articlePath(post.slug), title: post.title, topic: post.topic, minutes: post.minutes,
      image: post.coverImage || post.image,
      author: post.author!,
      date: post.publishedAt!, rank: day(post.publishedAt!, { day: 'numeric' }), month: day(post.publishedAt!, { month: 'short' }) };
  });
  return { hand, stories, justAdded, fieldNotes, grace, primarySlots, guideCards,
    topics: topics.filter(t => getBlogPosts().some(a => a.topic === t.slug)).map(t => ({ slug: t.slug, title: t.title, href: topicPath(t.slug), count: getBlogPosts().filter(a => a.topic === t.slug).length })), newsletterTopics: topics.map(t => ({ slug: t.slug, title: t.title })), deskImage: '/images/statements-desk.webp' };
}
