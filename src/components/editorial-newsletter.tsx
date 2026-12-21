"use client";
import { useState } from "react";
export function EditorialNewsletter() {
  const [message, setMessage] = useState("");
  return (
    <section className="ed-newsletter" aria-labelledby="reading-newsletter">
      <div>
        <h2 id="reading-newsletter">Newsletter</h2>
        <p>New guides by email. No offers or partner promotions.</p>
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setMessage(
            "Signup isn't open yet, so your address wasn't saved.",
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
          {message}
        </p>
      </form>
    </section>
  );
}
