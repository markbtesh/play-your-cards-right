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

  function changeChoice(side: number, slug: string) {
    if (choices.includes(slug)) return;
    const next: [string, string] = [...choices];
    next[side] = slug;
    setChoices(next);
  }

  function stepChoice(side: number, direction: number) {
    const options = profiles.filter((profile) => profile.slug !== choices[1 - side]);
    const index = options.findIndex((profile) => profile.slug === choices[side]);
    const next = (index + direction + options.length) % options.length;
    changeChoice(side, options[next].slug);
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
        <div className="compare-hand">
          {pair.map((profile, side) => (
            <div className="compare-side" data-side={side} key={side}>
              <p className="compare-slot-side">{side === 0 ? "Left card type" : "Right card type"}</p>
              <div className="compare-fan" data-side={side} role="group" aria-label={side === 0 ? "Left card types" : "Right card types"}>
                {profiles.map((option, index) => (
                  <button
                    type="button"
                    key={option.slug}
                    aria-label={option.label}
                    aria-pressed={option.slug === profile.slug}
                    aria-disabled={option.slug === choices[1 - side]}
                    style={{
                      "--reel-offset": index - profiles.indexOf(profile),
                      "--reel-distance": Math.abs(index - profiles.indexOf(profile)),
                      zIndex: profiles.length - Math.abs(index - profiles.indexOf(profile)),
                    } as CSSProperties}
                    onClick={() => changeChoice(side, option.slug)}
                  >
                    <CardArt profile={option} />
                    <span>{option.label}</span>
                  </button>
                ))}
              </div>
              <div className="compare-controls">
                <button type="button" aria-label={side === 0 ? "Previous left card type" : "Previous right card type"} onClick={() => stepChoice(side, -1)}>
                  <span aria-hidden="true">←</span>
                </button>
                <select
                  className="compare-slot"
                  data-card={profile.slug}
                  aria-label={side === 0 ? "Left card type" : "Right card type"}
                  value={profile.slug}
                  onChange={(event) => changeChoice(side, event.target.value)}
                >
                  {profiles.map((option) => (
                    <option key={option.slug} value={option.slug} disabled={option.slug === choices[1 - side]}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <button type="button" aria-label={side === 0 ? "Next left card type" : "Next right card type"} onClick={() => stepChoice(side, 1)}>
                  <span aria-hidden="true">→</span>
                </button>
              </div>
              <p className="sr-only" aria-live="polite">{side === 0 ? "Left" : "Right"}: {profile.label}</p>
            </div>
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
              {pair.map((p, index) => (
                <th id={`compare-column-${index}`} scope="col" key={p.slug}>
                  {p.label}
                </th>
              ))}
            </tr>
          </thead>
          {rows.map((row) => (
            <tbody key={row.key}>
              <tr className="comparison-topic">
                <th id={`compare-topic-${row.key}`} colSpan={2} scope="rowgroup">{row.label}</th>
              </tr>
              <tr>
                {pair.map((card, index) => (
                  <td key={card.slug} headers={`compare-topic-${row.key} compare-column-${index}`}>
                    {card[row.key]}
                  </td>
                ))}
              </tr>
            </tbody>
          ))}
          <tbody className="comparison-links">
            <tr>
              {pair.map((p) => (
                <td key={p.slug}>
                  <Link className="text-link" href={`/cards/${p.slug}/`}>
                    Explore {p.label}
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
