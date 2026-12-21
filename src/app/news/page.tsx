import { pageMetadata } from "@/lib/site";
import { getArticle, getNewsPosts, topics } from "@/lib/content";
import { articlePath } from "@/lib/connections";
import { StoryCard, EditorialNewsletter } from "@/components/editorial";
import "../journal/journal-v3.css";
import "./news.css";

export const metadata = pageMetadata(
  "Credit card news",
  "Dated updates on U.S. credit card rules, consumer protections and research.",
  "/news/",
);

const day = (date: string) => new Date(`${date}T12:00:00`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
const host = (url: string) => new URL(url).hostname.replace(/^www\./, "");

// Same parts as the Blog page: pale header with a hairline aside, a featured story, then the archive.
export default function News() {
  const posts = getNewsPosts();
  const [lead] = posts;
  const background = [...new Set(posts.map((post) => post.relatedGuide))].map((slug) => getArticle(slug)).filter((guide) => guide !== undefined);

  return (
    <main id="main" className="ed-publication ed-journal journal-v3 news-v3">
      <header className="ed-page-head">
        <div className="journal-v3-intro">
          <h1>News<span>.</span></h1>
          <p className="journal-v3-deck">Changes to card rules and the research behind them.</p>
        </div>
        <div className="journal-v3-head-aside"><span className="ed-kicker">Everyday questions</span><a href="/journal/">The Blog <span aria-hidden="true">↗</span></a></div>
      </header>

      <div className="journal-v3-section-label"><span className="ed-kicker">Latest update</span><span>{day(lead.publishedAt)}</span></div>
      <section className="ed-journal-front" aria-label="Latest update">
        <article className="ed-front-lead"><StoryCard article={lead} image feature /></article>
        <div className="ed-front-support">
          <span className="ed-kicker">Background reading</span>
          {background.slice(0, 2).map((guide, index) => <article key={guide.slug}><StoryCard article={guide} image={index === 0} /></article>)}
        </div>
      </section>

      <section className="ed-journal-all news-archive" aria-labelledby="news-archive-title">
        <div className="ed-section-heading"><div><span className="ed-kicker">The archive</span><h2 id="news-archive-title">All updates<span>.</span></h2></div><span>{posts.length} updates</span></div>
        <ol>
          {posts.map((post) => {
            const guide = getArticle(post.relatedGuide);
            return <li key={post.slug}>
              <time dateTime={post.publishedAt}>{day(post.publishedAt)}</time>
              <div>
                <span className="ed-kicker">{topics.find((topic) => topic.slug === post.topic)?.title}</span>
                <h3><a href={articlePath(post.slug)}>{post.title}</a></h3>
                <p>{post.description}</p>
              </div>
              <dl>
                <div><dt>{post.sourceContext.label}</dt><dd>{post.sourceContext.value}</dd></div>
                <div><dt>Source</dt><dd><a href={post.sources![0].url} rel="noopener">{host(post.sources![0].url)} <span aria-hidden="true">↗</span></a></dd></div>
                {guide && <div><dt>Background</dt><dd><a href={articlePath(guide.slug)}>{guide.title}</a></dd></div>}
              </dl>
            </li>;
          })}
        </ol>
      </section>
      <EditorialNewsletter />
    </main>
  );
}
