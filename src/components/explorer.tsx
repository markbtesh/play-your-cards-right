"use client";
import { useState } from "react";
import Link from "next/link";
import { filterProfiles, type CardProfile } from "@/lib/content";
import { CardArt } from "./card-art";
import { CompareTray } from "./compare-tray";
import { useCardSelection } from "./use-card-selection";
import { Arrow } from "./icons";
export function Explorer({ profiles }: { profiles: CardProfile[] }) {
  const [query, setQuery] = useState("");
  const { selected, toggle, clear } = useCardSelection();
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
      <div
        className={`type-directory ${selected.length ? "has-selection" : ""}`}
      >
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
            <div className="type-summary">
              <p className="eyebrow">{profile.eyebrow}</p>
              <h2>
                <Link href={`/cards/${profile.slug}/`}>{profile.label}</Link>
              </h2>
              <p>{profile.description}</p>
            </div>
            <dl className="type-facts">
              <div>
                <dt>Rewards</dt>
                <dd>{profile.rewardStyle}</dd>
              </div>
              <div>
                <dt>Costs</dt>
                <dd>{profile.fee}</dd>
              </div>
              <div>
                <dt>Check before applying</dt>
                <dd>{profile.watchFor}</dd>
              </div>
            </dl>
            <div className="type-actions">
              <Link className="text-link" href={`/cards/${profile.slug}/`}>
                Read category guide <Arrow />
              </Link>
              <button
                type="button"
                className="compare-toggle"
                aria-pressed={selected.includes(profile.slug)}
                aria-label={`Compare ${profile.label}`}
                disabled={
                  selected.length === 2 && !selected.includes(profile.slug)
                }
                onClick={() => toggle(profile.slug)}
              >
                {selected.includes(profile.slug) ? "✓ Selected" : "+ Compare"}
              </button>
            </div>
          </article>
        ))}
      </div>
      <CompareTray
        profiles={profiles}
        selected={selected}
        toggle={toggle}
        clear={clear}
      />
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
