import { getArticle, getArticleInlineMedia, getBlogPosts, getNewsPosts, sourceLink, type Article } from "@/lib/content";
import { Fragment } from "react";
import { blogReadingPaths, getConnections, primarySubtopic } from "@/lib/connections";
import { editorialNote } from "@/lib/editorial";
import { contextualText } from "./contextual-text";
import { ComparisonTable } from "./editorial";
import { CommentPreview } from "./comment-preview";
import { BlogArticleTools } from "./blog-article-tools";
import { ArticleHelpful, RelatedHelpfulCount } from "./article-helpful";
import { ArticleNewsletter } from "./article-newsletter";
import { ArticleSectionTracker } from "./article-section-tracker";
import { PersonAvatar } from "./person-avatar";
import "./article-reading.css";

type Kind = "guide" | "blog" | "news";
const dateLabel = (date: string) => new Date(`${date}T12:00:00`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

function SectionCopy({ article, kind }: { article: Article; kind: Kind }) {
  const used = new Set<string>();
  const media = getArticleInlineMedia(article.topic);
  const secondImageSection = Math.ceil(article.sections.length / 2);
  const newsletterAfter = Math.floor((article.sections.length - 1) / 2);
  return <div className={`rv-sections rv-sections-${kind}`}>
    {article.sections.map((section, index) => {
      const photo = index === 1 ? media?.[0] : index === secondImageSection ? media?.[1] : undefined;
      return <Fragment key={section.heading}><section className="rv-section" id={`section-${index + 1}`}>
      {kind === "guide" && <div className="rv-step-count" aria-hidden="true"><strong>{String(index + 1).padStart(2, "0")}</strong><span>/{String(article.sections.length).padStart(2, "0")}</span></div>}
      <div className="rv-section-inner"><h2>{section.heading}</h2>
        {section.body.split("\n").filter(Boolean).map((paragraph, paragraphIndex) => <Fragment key={paragraphIndex}><p className={kind === "blog" && index === 0 && paragraphIndex === 0 ? "rv-blog-lead" : undefined}>{contextualText(paragraph, article.slug, used)}</p>{paragraphIndex === 0 && photo && <figure className="rv-inline-photo"><img src={photo.src} alt={photo.alt} width="1200" height="760" loading="lazy" /></figure>}</Fragment>)}
        {index === 0 && <ComparisonTable slug={article.slug} />}
        {kind === "guide" && article.slug === "credit-card-repayment-plan" && index === 1 && <figure className="rv-payment-math"><figcaption>THE WORKED EXAMPLE</figcaption><div><span><small>Monthly card budget</small><strong>$350</strong></span><b>−</b><span><small>Required minimums</small><strong>$210</strong></span><b>=</b><span><small>Available for extra payments</small><strong>$140</strong></span></div><p>The $350 already includes the minimums. Add only the $140 difference to your payoff plan.</p></figure>}
        {kind === "news" && article.slug === "cfpb-card-trends-update-2026" && index === 0 && <figure className="rv-news-numbers"><figcaption>APRIL 2026 SNAPSHOT</figcaption><div><span><strong>8.1M</strong><small>Cards originated</small></span><span><strong>$45.5B</strong><small>Aggregate limits on new cards</small></span></div><p>Historical market measures from the CFPB dashboard, checked Dec 7, 2026.</p></figure>}
      </div>
    </section>{index === newsletterAfter && <ArticleNewsletter />}</Fragment>;
    })}
  </div>;
}

function Sources({ article, kind }: { article: Article; kind: Kind }) {
  const sources = article.sources || [{ title: "Official guidance", url: article.source || sourceLink }];
  return <section className="rv-sources" id="article-sources"><div><span className="rv-small-label">THE RECORD</span><h2>{kind === "news" ? "Original reporting & sources" : "Sources & further detail"}</h2></div><div className="rv-source-list">
    {sources.map((source) => <a href={source.url} key={source.url}><strong>{source.title}</strong><span>{new URL(source.url).hostname.replace("www.", "")} ↗</span></a>)}
    <a href="/methodology/"><strong>Our editorial standards</strong><span>How we work ↗</span></a>
  </div></section>;
}

// Byline, read time and the date sit in the hero, beside the headline, so the reading column starts with the story.
// Byline beside the headline, in the same aside pattern as the Blog header: hairline, kicker, author, two facts.
function HeroMeta({ article, kind }: { article: Article; kind: Kind }) {
  const { author } = article.byline!;
  const date = kind === "news" ? article.publishedAt : article.sourceChecked || article.updatedAt || article.publishedAt;
  const dateWord = kind === "news" ? "Published" : article.sourceChecked ? "Sources checked" : "Updated";
  return <aside className="rv-byline" aria-label="About this article">
    <p className="rv-byline-person"><PersonAvatar person={author} size={46} /><span><strong>{author.name}</strong><small>{author.role}</small></span></p>
    <dl className="rv-byline-facts">
      <div><dt>Read time</dt><dd>{article.minutes} min</dd></div>
      {date && <div><dt>{dateWord}</dt><dd><time dateTime={date}>{dateLabel(date)}</time></dd></div>}
    </dl>
  </aside>;
}

function RelatedReading({ article, kind }: { article: Article; kind: "blog" | "news" }) {
  const blogPosts = getBlogPosts();
  const stories = kind === "blog"
    ? blogPosts.filter((post) => post.slug !== article.slug)
        .sort((left, right) => Number(right.slug === blogReadingPaths[article.slug]?.next) - Number(left.slug === blogReadingPaths[article.slug]?.next) || Number(right.topic === article.topic) - Number(left.topic === article.topic))
        .slice(0, 3).map((post) => ({ post, kind: "blog" as const }))
    : [
        ...getNewsPosts().filter((post) => post.slug !== article.slug).map((post) => ({ post, kind: "news" as const })),
        ...blogPosts.filter((post) => post.topic === article.topic).slice(0, 2).map((post) => ({ post, kind: "blog" as const })),
      ];
  const topics = getConnections().navigation;
  return <section className="rv-blog-more" aria-labelledby="rv-blog-more-title"><div className="rv-blog-more-inner"><div className="rv-blog-more-heading"><div><span className="rv-small-label">Keep reading</span><h2 id="rv-blog-more-title">{kind === "news" ? "Related reading" : "Related posts"}</h2></div><a href={kind === "news" ? "/news/" : "/journal/"}>View all {kind === "news" ? "News" : "posts"} <span aria-hidden="true">↗</span></a></div><div className="rv-blog-more-grid">{stories.map(({ post, kind: storyKind }) => <a href={`/${storyKind === "news" ? "news" : "journal"}/${post.slug}/`} key={post.slug}><img src={post.coverImage || post.image || "/social-card.png"} alt="" width="600" height="360" loading="lazy" /><h3>{post.title}</h3><span className="rv-blog-more-topic">{kind === "news" && `${storyKind === "news" ? "News" : "Blog"} · `}{topics.find((item) => item.slug === post.topic)?.title || post.category}</span><span className="rv-blog-more-bottom"><span className="rv-blog-more-pills"><RelatedHelpfulCount slug={post.slug} /><span className="rv-related-pill"><svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><circle cx="10" cy="10" r="7" stroke="currentColor" strokeWidth="1.6" /><path d="M10 6v4l2.5 1.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>{post.minutes} min</span></span><span aria-hidden="true">↗</span></span></a>)}</div></div></section>;
}

export function ArticleReading({ article: a, kind = "guide" }: { article: Article; kind?: Kind }) {
  const connections = getConnections();
  const topic = connections.navigation.find((item) => item.slug === a.topic)!;
  const group = topic.groups.find((item) => item.slug === primarySubtopic[a.slug]);
  const path = kind === "blog" ? blogReadingPaths[a.slug] : undefined;
  const groupGuides = group?.articles.filter((item) => item.kind === "Guide") || [];
  const guideIndex = groupGuides.findIndex((item) => item.slug === a.slug);
  const nextSlug = kind === "blog" ? path?.next : kind === "guide" && guideIndex >= 0 ? groupGuides[guideIndex + 1]?.slug : undefined;
  const next = nextSlug ? getArticle(nextSlug) : undefined;
  const newsPost = kind === "news" ? getNewsPosts().find((post) => post.slug === a.slug) : undefined;
  const practicalSlug = kind === "blog" ? path?.guide : newsPost?.relatedGuide;
  const practical = practicalSlug ? getArticle(practicalSlug) : undefined;
  const note = editorialNote(a);
  const sources = a.sources || [{ title: "Official guidance", url: a.source || sourceLink }];
  const directory = kind === "guide" ? "/learn/" : kind === "blog" ? "/journal/" : "/news/";
  const label = kind === "guide" ? "Guides" : kind === "blog" ? "Blog" : "News";

  if (kind === "blog") {
    return <article className="ed-article rv-article rv-blog rv-blog-story">
      <header className="ed-article-hero rv-blog-feature-hero" id="blog-hero">
        <img className="rv-blog-hero-image" src={a.coverImage || a.image || "/social-card.png"} alt="" width="1440" height="820" fetchPriority="high" />
        <div className="rv-blog-hero-shade" aria-hidden="true" />
        <div className="rv-blog-hero-inner">
          <nav className="ed-breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><a href={directory}>Blog</a>{group && <><span>/</span><a href={group.href}>{group.title}</a></>}</nav>
          <div className="rv-hero-main"><div className="rv-hero-copy"><p className="rv-blog-hero-label">{topic.title} <span aria-hidden="true">/</span> {note.format}</p><h1>{a.title}</h1><p className="rv-hero-dek">{a.description}</p></div><HeroMeta article={a} kind={kind} /></div>
        </div>
      </header>
      <ArticleSectionTracker key={`blog-${a.slug}`} count={a.sections.length} />
      <div className="rv-blog-story-grid">
        <div className="rv-blog-head-side"><BlogArticleTools slug={a.slug} /></div>
        <aside className="ed-toc rv-blog-left-toc"><details open><summary>On this page</summary><nav aria-label="Article sections">{a.sections.map((section, index) => <a href={`#section-${index + 1}`} key={section.heading}>{section.heading}</a>)}<a href="#article-sources">Sources</a></nav></details></aside>
        <div className="ed-reading-body"><SectionCopy article={a} kind={kind} /><Sources article={a} kind={kind} /></div>
        <aside className="rv-blog-reading-rail" aria-label="Article context">
          <div className="ed-reading-rail" aria-label="Related resources">
            <section><span className="ed-kicker">Related Blog topic</span><h2>{group?.title || topic.title}</h2><p>{group?.description || topic.description}</p><a className="ed-text-link" href={group?.href || topic.href}>Explore this topic ↗</a></section>
            {practical && <a className="ed-tool-panel" href={`/learn/${practical.slug}/`}><span className="ed-kicker">Related guide</span><h3>{practical.title}</h3><p>{practical.description}</p><span className="ed-text-link">Read the guide ↗</span></a>}
            {next && <section className="ed-rail-links"><span className="ed-kicker">Read next</span><a href={`/journal/${next.slug}/`}>{next.title} ↗</a></section>}
          </div>
        </aside>
      </div>
      <RelatedReading article={a} kind="blog" />
      <CommentPreview slug={a.slug} topic={a.topic || "credit-cards"} kind="blog" author={a.byline!.author} />
    </article>;
  }

  return <article className={`ed-article rv-article rv-${kind} rv-classic-reading`}>
    <header className={`ed-article-hero rv-blog-feature-hero rv-${kind}-feature-hero`}>
      <img className="rv-blog-hero-image" src={a.coverImage || a.image || "/social-card.png"} alt="" width="1440" height="820" fetchPriority="high" />
      <div className="rv-blog-hero-shade" aria-hidden="true" />
      <div className="rv-blog-hero-inner">
        <nav className="ed-breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><a href={directory}>{label}</a></nav>
        <div className="rv-hero-main"><div className="rv-hero-copy"><p className="rv-blog-hero-label">{topic.title}{kind === "guide" && <> <span aria-hidden="true">/</span> {note.format}</>}</p><h1>{a.title}</h1><p className="rv-hero-dek">{a.description}</p></div><HeroMeta article={a} kind={kind} /></div>
      </div>
    </header>
    <ArticleSectionTracker key={`${kind}-${a.slug}`} count={a.sections.length} />
    <div className="ed-reading-layout">
      <aside className="ed-toc"><details open><summary>On this page</summary><nav aria-label="Article sections">{a.sections.map((section, index) => <a href={`#section-${index + 1}`} key={section.heading}>{section.heading}</a>)}<a href="#article-sources">Sources</a></nav></details>{kind === "news" && <a className="ed-back-topic" href={group?.href || topic.href}>More on {(group?.title || topic.title).toLowerCase()}</a>}</aside>
      <div className="ed-reading-body">{kind === "guide" && note.steps && <section className="ed-action-list" aria-labelledby="action-heading"><h2 id="action-heading">Your starting checklist</h2><ol>{note.steps.map((step) => <li key={step}>{step}</li>)}</ol></section>}<SectionCopy article={a} kind={kind} /><div className="rv-helpful-row"><div className="rv-classic-helpful"><ArticleHelpful slug={a.slug} /></div></div><Sources article={a} kind={kind} /></div>
      <aside className="ed-reading-rail" aria-label="Related resources">
        {kind !== "news" && <section><span className="ed-kicker">Related Blog topic</span><h2>{group?.title || topic.title}</h2><p>{group?.description || topic.description}</p><a className="ed-text-link" href={group?.href || topic.href}>Explore this topic ↗</a></section>}
        {kind === "guide" && topic.tool.href !== `/learn/${a.slug}/` && <a className="ed-tool-panel" href={topic.tool.href}><span className="ed-kicker">Tool</span><h3>{topic.tool.title}</h3><p>{topic.tool.description}</p><span className="ed-text-link">Open the tool ↗</span></a>}
        {practical && <a className="ed-tool-panel" href={`/learn/${practical.slug}/`}><span className="ed-kicker">Related guide</span><h3>{practical.title}</h3><p>{practical.description}</p><span className="ed-text-link">Read the guide ↗</span></a>}
        {next && <section className="ed-rail-links"><span className="ed-kicker">Read next</span><a href={`/${kind === "guide" ? "learn" : "journal"}/${next.slug}/`}>{next.title} ↗</a></section>}
      </aside>
    </div>
    {kind === "news" && <RelatedReading article={a} kind="news" />}
    {kind !== "guide" && <CommentPreview slug={a.slug} topic={a.topic || "credit-cards"} kind={kind} author={a.byline!.author} />}
  </article>;
}
