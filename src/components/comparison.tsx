"use client";
import { useState, useEffect, useRef, type CSSProperties } from "react";
import Link from "next/link";
import type { CardProfile } from "@/lib/content";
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
  const [hand, setHand] = useState<[string, string]>(["", ""]);
  const [activeSide, setActiveSide] = useState(0);
  const slots = useRef<(HTMLButtonElement | null)[]>([]);
  const flight = useRef<{ side: number; from: DOMRect } | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const first = params.get("first");
    const second = params.get("second");
    if (first && second && first !== second &&
        profiles.some((card) => card.slug === first) &&
        profiles.some((card) => card.slug === second)) {
      setHand([first, second]);
    }
  }, [profiles]);

  useEffect(() => {
    const deal = flight.current;
    flight.current = null;
    if (!deal || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const face = slots.current[deal.side]?.querySelector(".playing-face");
    if (!face) return;
    const to = face.getBoundingClientRect();
    face.animate(
      [
        { transform: `translate(${deal.from.left - to.left}px, ${deal.from.top - to.top}px)`, opacity: 0.65 },
        { transform: "translate(0, 0)", opacity: 1 },
      ],
      { duration: 260, easing: "ease-out" },
    );
  }, [hand]);

  const selected = hand.map((slug) => profiles.find((card) => card.slug === slug));
  const pair = selected.filter((card) => card !== undefined);
  const ready = pair.length === 2;

  function dealCard(slug: string, from: DOMRect) {
    if (hand.includes(slug)) return;
    const next: [string, string] = [...hand];
    next[activeSide] = slug;
    flight.current = { side: activeSide, from };
    setHand(next);
    if (!next[1 - activeSide]) setActiveSide(1 - activeSide);
  }

  return (
    <div className="comparison">
      <div className="comparison-toolbar">
        <h2>Deal a matchup</h2>
        <div className="compare-actions">
          {ready && (
            <button type="button" onClick={() => setHand([hand[1], hand[0]])}>Swap sides</button>
          )}
          {pair.length > 0 && (
            <button type="button" onClick={() => {
              setHand(["", ""]);
              setActiveSide(0);
            }}>Clear hand</button>
          )}
        </div>
      </div>
      <div className="compare-hand" role="group" aria-label="Choose a side to deal">
        {selected.map((profile, side) => (
          <button
            type="button"
            key={side}
            ref={(node) => { slots.current[side] = node; }}
            className="compare-slot"
            data-card={profile?.slug ?? ""}
            aria-pressed={side === activeSide}
            onClick={() => setActiveSide(side)}
          >
            <span className="compare-slot-side">{side === 0 ? "Left card" : "Right card"}</span>
            {profile ? <PlayingFace profile={profile} index={profiles.indexOf(profile)} /> :
              <span className="playing-placeholder" aria-hidden="true">+</span>}
            <strong>{profile?.label ?? "Open spot"}</strong>
            <span className="compare-slot-action">
              {side === activeSide ? "Next card goes here" : profile ? "Tap to replace" : "Tap to select"}
            </span>
          </button>
        ))}
      </div>
      <p className="compare-deck-instruction" aria-live="polite">
        Pick a card for the <strong>{activeSide === 0 ? "left" : "right"} side</strong>
      </p>
      <div className="compare-deck" role="group" aria-label="Card types">
        {profiles.map((profile, index) => {
          const side = hand.indexOf(profile.slug);
          return (
            <button
              type="button"
              key={profile.slug}
              aria-label={profile.label}
              aria-disabled={side !== -1}
              style={{ "--fan-offset": index - (profiles.length - 1) / 2 } as CSSProperties}
              onClick={(event) => dealCard(profile.slug, event.currentTarget.getBoundingClientRect())}
            >
              <PlayingFace profile={profile} index={index} />
              {side !== -1 && <span className="compare-dealt">{side === 0 ? "On left" : "On right"}</span>}
            </button>
          );
        })}
      </div>
      {ready && (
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
      )}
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
