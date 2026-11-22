"use client";
import { useState } from "react";
export function EditorialNewsletter() {
  const [message, setMessage] = useState("");
  return (
    <section className="ed-newsletter" aria-labelledby="reading-newsletter">
      <div>
        <span className="ed-kicker">The PYCR newsletter</span>
        <h2 id="reading-newsletter">Make room for a better read.</h2>
        <p>Credit cards, costs and account security, explained.</p>
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setMessage(
            "Email signup is coming soon. No email address has been collected.",
          );
        }}
      >
        <label htmlFor="reading-email">Your email address</label>
        <div>
          <input
            id="reading-email"
            type="email"
            placeholder="you@example.com"
            required
          />
          <button type="submit">Subscribe</button>
        </div>
        <p role="status">
          {message || "Coming soon. We are not collecting email addresses yet."}
        </p>
      </form>
    </section>
  );
}
