'use client';
import { useState } from 'react';
export function NewsletterBand({ topics }: { topics: { slug: string; title: string }[] }) {
  const [selected, setSelected] = useState([topics[0].slug, topics[2].slug, topics[5].slug]);
  const [submitted, setSubmitted] = useState(false);
  return <form className="hv-news-form" onSubmit={e => { e.preventDefault(); setSubmitted(true); }}>
    <p className="hv-topic-count">TOPICS · {selected.length} OF {topics.length}</p>
    <div className="hv-chips">{topics.map(t => <button key={t.slug} type="button" aria-pressed={selected.includes(t.slug)} onClick={() => setSelected(s => s.includes(t.slug) ? s.filter(v => v !== t.slug) : [...s, t.slug])}>
      {selected.includes(t.slug) ? <svg aria-hidden="true" width="11" height="11" viewBox="0 0 12 12"><path d="m2 6 3 3 5-6" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg> : <span aria-hidden="true">+</span>}{t.title}</button>)}</div>
    <div className="hv-email-row"><label className="hv-sr-only" htmlFor="home-email">Email address</label><input id="home-email" type="email" required placeholder="Email address"/><button type="submit">Subscribe</button></div>
    <p role="status">{submitted ? "Signup isn't open yet, so your address wasn't saved." : ''}</p>
  </form>;
}
