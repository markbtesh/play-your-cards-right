"use client";
import Link from "next/link";
import { useState } from "react";
import type { CardProfile } from "@/lib/content";
import { CardArt } from "./card-art";
import { Arrow } from "./icons";
import { CompareTray } from "./compare-tray";
import { useCardSelection } from "./use-card-selection";
export type HomeProfile = Pick<
  CardProfile,
  "slug" | "label" | "name" | "tone" | "idealFor"
>;
export function HomeDirectory({ profiles }: { profiles: HomeProfile[] }) {
  const { selected, toggle, clear } = useCardSelection();
  return (
    <div className="home-directory">
      {profiles.map((profile, index) => (
        <div className="home-directory-row" key={profile.slug}>
          <Link
            href={`/cards/${profile.slug}/`}
            className="home-directory-item"
          >
            <span className="eyebrow">0{index + 1}</span>
            <div className="home-mini-card">
              <CardArt profile={profile} />
            </div>
            <div>
              <h3>{profile.label}</h3>
              <p>{profile.idealFor}</p>
            </div>
            <Arrow diagonal />
          </Link>
          <button
            className="compare-toggle"
            aria-label={`Compare ${profile.label}`}
            aria-pressed={selected.includes(profile.slug)}
            disabled={selected.length === 2 && !selected.includes(profile.slug)}
            onClick={() => toggle(profile.slug)}
          >
            {selected.includes(profile.slug) ? "✓ Selected" : "+ Compare"}
          </button>
        </div>
      ))}
      <p className="home-directory-foot">
        Choose two categories to compare. These are category guides, not issuer
        offers.
      </p>
      <CompareTray
        profiles={profiles}
        selected={selected}
        toggle={toggle}
        clear={clear}
      />
    </div>
  );
}
export function HomeComparison({ profiles }: { profiles: HomeProfile[] }) {
  const [first, setFirst] = useState(profiles[1].slug);
  const [second, setSecond] = useState(profiles[2].slug);
  const selected = [
    profiles.find((p) => p.slug === first)!,
    profiles.find((p) => p.slug === second)!,
  ];
  return (
    <>
      <div className="home-comparison-art" aria-hidden="true">
        <span className="eyebrow">
          {selected[0].label} / {selected[1].label}
        </span>
        <div className="home-compare-card first">
          <CardArt profile={selected[0]} />
        </div>
        <span className="home-versus">&amp;</span>
        <div className="home-compare-card second">
          <CardArt profile={selected[1]} />
        </div>
        <div className="home-compare-labels">
          <span>{selected[0].label}</span>
          <span>{selected[1].label}</span>
        </div>
      </div>
      <div className="home-comparison-copy">
        <p className="eyebrow">03 / SIDE BY SIDE</p>
        <h2 id="compare-title">
          Compare
          <br />
          card types.
        </h2>
        <p>
          Choose two categories to compare rewards, costs, and restrictions.
        </p>
        <form className="home-compare-form" action="/compare/" method="get">
          {selected.map((profile, index) => (
            <label key={index}>
              {index === 0 ? "First card type" : "Second card type"}
              <select
                name={index === 0 ? "first" : "second"}
                value={profile.slug}
                onChange={(event) =>
                  (index === 0 ? setFirst : setSecond)(event.target.value)
                }
              >
                {profiles.map((p) => (
                  <option
                    key={p.slug}
                    value={p.slug}
                    disabled={p.slug === (index === 0 ? second : first)}
                  >
                    {p.label}
                  </option>
                ))}
              </select>
            </label>
          ))}
          <button type="submit" className="button primary">
            Compare selected types <Arrow diagonal />
          </button>
        </form>
        <span className="home-small-note">
          Category guides, not individual issuer offers.
        </span>
      </div>
    </>
  );
}
