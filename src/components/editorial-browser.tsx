"use client";
import { useState, type ReactNode } from "react";
type Story = {
  slug: string;
  topic: string;
  title: string;
  description: string;
  content: ReactNode;
};
export function EditorialBrowser({
  stories,
  topics,
  layout = "grid",
}: {
  stories: Story[];
  topics: { slug: string; title: string }[];
  layout?: "grid" | "list";
}) {
  const [topic, setTopic] = useState("all");
  const [query, setQuery] = useState("");
  const visible = stories.filter(
    (a) =>
      (topic === "all" || a.topic === topic) &&
      `${a.title} ${a.description}`
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  return (
    <section className="ed-browser" aria-labelledby="browse-heading">
      <div className="ed-section-heading">
        <div>
          <span className="ed-kicker">Browse the publication</span>
          <h2 id="browse-heading">Find your next read.</h2>
        </div>
        <label className="ed-search-label">
          Search guides
          <input
            type="search"
            placeholder="Try “balance” or “fraud”"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
      </div>
      <div className="ed-filterbar">
        <div role="group" aria-label="Filter stories by topic">
          {[{ slug: "all", title: "All guides" }, ...topics].map((t) => (
            <button
              type="button"
              key={t.slug}
              aria-pressed={topic === t.slug}
              onClick={() => setTopic(t.slug)}
            >
              {t.title}
            </button>
          ))}
        </div>
        <p role="status">
          {visible.length} {visible.length === 1 ? "guide" : "guides"}
        </p>
      </div>
      <div className={"ed-results ed-results-" + layout}>
        {visible.map((a) => (
          <article key={a.slug}>{a.content}</article>
        ))}
      </div>
      {visible.length === 0 && (
        <div className="ed-empty">
          <h3>No guides match that search.</h3>
          <p>Try another phrase, or reset the topic filter.</p>
          <button
            onClick={() => {
              setQuery("");
              setTopic("all");
            }}
          >
            Show all guides
          </button>
        </div>
      )}
    </section>
  );
}
