"use client";
import { useState } from "react";
import Link from "next/link";
import { filterProfiles, type CardProfile } from "@/lib/content";
import { CardArt } from "./card-art";
import { Arrow } from "./icons";
export function Explorer({ profiles }: { profiles: CardProfile[] }) {
  const [query, setQuery] = useState("");
  const filtered = filterProfiles(profiles, query);
  return (
    <>
      <div className="explorer-toolbar">
        <label className="search-field">
          <span>Search card types</span>
          <input
            type="search"
            placeholder="Try travel, cash back, business…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        <span aria-live="polite">
          {filtered.length} card {filtered.length === 1 ? "type" : "types"}
        </span>
      </div>
      <div className="profile-grid">
        {filtered.map((profile) => (
          <article className="profile-card" key={profile.slug}>
            <Link
              className="profile-art"
              href={`/cards/${profile.slug}/`}
              tabIndex={-1}
              aria-hidden="true"
            >
              <CardArt profile={profile} />
            </Link>
            <p className="eyebrow">{profile.eyebrow}</p>
            <h2>
              <Link href={`/cards/${profile.slug}/`}>{profile.label}</Link>
            </h2>
            <p>{profile.description}</p>
            <Link className="text-link" href={`/cards/${profile.slug}/`}>
              Explore this card type <Arrow />
            </Link>
          </article>
        ))}
      </div>
      {!filtered.length && (
        <div className="empty-state">
          <h2>No card types found.</h2>
          <p>Try “travel” or browse the full collection.</p>
          <button className="button primary" onClick={() => setQuery("")}>
            Clear search
          </button>
        </div>
      )}
    </>
  );
}
