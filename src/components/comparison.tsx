"use client";
import { useState, useEffect } from "react";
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
  const [left, setLeft] = useState(profiles[0].slug),
    [right, setRight] = useState(profiles[1].slug);
  const [activeSide, setActiveSide] = useState(0);
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const first = profiles.find((p) => p.slug === params.get("first"));
    const second = profiles.find((p) => p.slug === params.get("second"));
    if (first && second && first.slug !== second.slug) {
      setLeft(first.slug);
      setRight(second.slug);
    }
  }, [profiles]);
  const selected = [
    profiles.find((p) => p.slug === left)!,
    profiles.find((p) => p.slug === right)!,
  ];
  return (
    <div className="comparison">
      <div className="comparison-toolbar">
        <h2>Your matchup</h2>
        <button type="button" onClick={() => {
          setLeft(right);
          setRight(left);
        }}>
          <span aria-hidden="true">⇄</span> Swap sides
        </button>
      </div>
      <div className="compare-hand" role="group" aria-label="Choose a side to change">
        {selected.map((profile, side) => (
          <button
            type="button"
            key={side}
            className="compare-slot"
            data-card={profile.slug}
            aria-pressed={side === activeSide}
            onClick={() => setActiveSide(side)}
          >
            <span className="compare-slot-side">{side === 0 ? "Left card" : "Right card"}</span>
            <CardArt profile={profile} key={profile.slug} />
            <strong>{profile.label}</strong>
            <span className="compare-slot-action">{side === activeSide ? "Editing this side" : "Change this card"}</span>
          </button>
        ))}
      </div>
      <p className="compare-deck-instruction" aria-live="polite">
        Pick a card for the <strong>{activeSide === 0 ? "left" : "right"} side</strong>
      </p>
      <div className="compare-deck" role="group" aria-label="Card types">
        {profiles.map((profile) => {
          const side = selected.findIndex((card) => card.slug === profile.slug);
          return (
            <button
              type="button"
              key={profile.slug}
              aria-label={profile.label}
              disabled={side !== -1}
              onClick={() => (activeSide === 0 ? setLeft : setRight)(profile.slug)}
            >
              <CardArt profile={profile} />
              <strong>{profile.label}</strong>
              {side !== -1 && <span>{side === 0 ? "On left" : "On right"}</span>}
            </button>
          );
        })}
      </div>
      <div className="comparison-results">
        <table>
          <caption className="sr-only">
            Compare {selected[0].label} and {selected[1].label}
          </caption>
          <thead>
            <tr>
              <th scope="col">What matters</th>
              {selected.map((p) => (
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
                {selected.map((p) => (
                  <td key={p.slug}>{p[row.key]}</td>
                ))}
              </tr>
            ))}
            <tr>
              <th scope="row">Take a closer look</th>
              {selected.map((p) => (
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
