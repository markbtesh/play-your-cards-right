"use client";

import { useState } from "react";

type SearchPost = { title: string; description: string; href: string; topic: string };

export function JournalSearch({ posts }: { posts: SearchPost[] }) {
  const [query, setQuery] = useState("");
  const term = query.trim().toLowerCase();
  const matches = term
    ? posts.filter((post) => `${post.title} ${post.description} ${post.topic}`.toLowerCase().includes(term))
    : [];

  return (
    <div className="journal-v3-search">
      <label htmlFor="journal-search">Find an answer in the Blog</label>
      <div className="journal-v3-search-field">
        <svg viewBox="0 0 24 24" width="21" height="21" fill="none" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" strokeWidth="1.8"/><path d="m16 16 5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>
        <input id="journal-search" type="search" placeholder="Search payments, rewards, fraud…" value={query} onChange={(event) => setQuery(event.target.value)} autoComplete="off" />
        {query && <button type="button" onClick={() => setQuery("")} aria-label="Clear Blog search">Clear</button>}
      </div>
      {term && (
        <div className="journal-v3-search-results" aria-live="polite">
          <p>{matches.length} {matches.length === 1 ? "post" : "posts"} found</p>
          {matches.slice(0, 6).map((post) => <a href={post.href} key={post.href}><span>{post.topic}</span><strong>{post.title}</strong></a>)}
          {matches.length > 6 && <a className="journal-v3-search-more" href="#all-posts" onClick={() => setQuery("")}>Browse all posts <span aria-hidden="true">↗</span></a>}
          {matches.length === 0 && <span className="journal-v3-no-results">Try a broader phrase, such as “balance” or “fees”.</span>}
        </div>
      )}
    </div>
  );
}
