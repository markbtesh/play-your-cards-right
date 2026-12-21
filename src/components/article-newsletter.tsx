"use client";

import { useState } from "react";

export function ArticleNewsletter() {
  const [message, setMessage] = useState("");

  return <aside className="rv-article-newsletter" aria-labelledby="rv-article-newsletter-title">
    <img src="/images/article/newsletter-desk.jpg" width="600" height="750" loading="lazy" alt="Blank paper notes and an envelope on a navy desk" />
    <div className="rv-article-newsletter-copy">
      <span className="rv-small-label">Newsletter</span>
      <h2 id="rv-article-newsletter-title">New guides by email.</h2>
      <p>No offers or partner promotions.</p>
      <form onSubmit={(event) => { event.preventDefault(); setMessage("Signup isn't open yet, so your address wasn't saved."); }}>
        <label className="sr-only" htmlFor="article-newsletter-email">Email address</label>
        <input id="article-newsletter-email" type="email" autoComplete="email" placeholder="Email address" required />
        <button type="submit">Subscribe <span aria-hidden="true">↗</span></button>
      </form>
      <small role="status">{message}</small>
    </div>
  </aside>;
}
