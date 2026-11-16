"use client";
import { useState, useEffect, type CSSProperties } from "react";
import Link from "next/link";
import type { CardProfile } from "@/lib/content";
import { CardArt } from "./card-art";
import { Arrow } from "./icons";
const rows: {
  key: "idealFor" | "rewardStyle" | "fee" | "watchFor";
  label: string;
}[] = [
  { key: "idealFor", label: "Who it may suit" },
  { key: "rewardStyle", label: "Rewards" },
  { key: "fee", label: "Costs" },
  { key: "watchFor", label: "Restrictions" },
];
export function Comparison({ profiles }: { profiles: CardProfile[] }) {
  const [choices, setChoices] = useState<[string, string]>([profiles[0].slug, profiles[1].slug]);
  const [activeSide, setActiveSide] = useState(0);
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const first = params.get("first");
    const second = params.get("second");
    if (first && second && first !== second &&
        profiles.some((card) => card.slug === first) &&
        profiles.some((card) => card.slug === second)) {
      setChoices([first, second]);
    }
  }, [profiles]);

  const pair = choices.map((slug) => profiles.find((card) => card.slug === slug)!);

  function changeChoice(slug: string) {
    if (choices.includes(slug)) return;
    const next: [string, string] = [...choices];
    next[activeSide] = slug;
    setChoices(next);
  }

  return (
    <div className="comparison">
      <div className="comparison-studio">
        <div className="comparison-toolbar">
          <h2>Selected card types</h2>
          <button type="button" onClick={() => setChoices([choices[1], choices[0]])}>
            Swap sides
          </button>
        </div>
        <div className="compare-hand" role="group" aria-label="Choose a side to edit">
          {pair.map((profile, side) => (
            <button
              type="button"
              key={side}
              className="compare-slot"
              data-card={profile.slug}
              aria-pressed={side === activeSide}
              onClick={() => setActiveSide(side)}
            >
              <span className="compare-slot-side">{side === 0 ? "Left card type" : "Right card type"}</span>
              <strong>{profile.label}</strong>
              <CardArt profile={profile} />
              <span className="compare-slot-action">{side === activeSide ? "Editing" : "Change"}</span>
            </button>
          ))}
        </div>
        <p className="compare-options-label" aria-live="polite">
          Change the <strong>{activeSide === 0 ? "left" : "right"}</strong> card type
        </p>
        <div className="compare-deck" role="group" aria-label="Card types">
          {profiles.map((profile, index) => (
            <button
              type="button"
              key={profile.slug}
              aria-label={profile.label}
              aria-disabled={choices.includes(profile.slug)}
              style={{ "--fan-offset": index - (profiles.length - 1) / 2 } as CSSProperties}
              onClick={() => changeChoice(profile.slug)}
            >
              <PlayingFace profile={profile} index={index} />
            </button>
          ))}
        </div>
      </div>
      <div className="comparison-results">
        <table>
          <caption className="sr-only">
            Compare {pair[0].label} and {pair[1].label}
          </caption>
          <thead>
            <tr>
              <th scope="col">What matters</th>
              {pair.map((p) => (
                <th scope="col" key={p.slug}>
                  {p.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.key}>
                <th scope="row">{row.label}</th>
                {pair.map((p) => (
                  <td key={p.slug}>{p[row.key]}</td>
                ))}
              </tr>
            ))}
            <tr>
              <th scope="row">Take a closer look</th>
              {pair.map((p) => (
                <td key={p.slug}>
                  <Link className="text-link" href={`/cards/${p.slug}/`}>
                    Explore <span className="sr-only">{p.label}</span>
                    <Arrow />
                  </Link>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

const playingMarks = [
  { rank: "A", suit: "♠" },
  { rank: "K", suit: "♥" },
  { rank: "Q", suit: "♦" },
  { rank: "J", suit: "♣" },
  { rank: "10", suit: "♠" },
];

function PlayingFace({ profile, index }: { profile: CardProfile; index: number }) {
  const { rank, suit } = playingMarks[index];
  return (
    <span className="playing-face" data-tone={profile.tone}>
      <span className="playing-index" aria-hidden="true">{rank}<br />{suit}</span>
      <span className="playing-suit" aria-hidden="true">{suit}</span>
      <span className="playing-label">{profile.label}</span>
      <span className="playing-index playing-index-bottom" aria-hidden="true">{rank}<br />{suit}</span>
    </span>
  );
}
