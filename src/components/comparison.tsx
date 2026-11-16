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

  function changeChoice(side: number, slug: string, card: HTMLButtonElement) {
    if (choices[1 - side] === slug) return;
    const next: [string, string] = [...choices];
    next[side] = slug;
    setChoices(next);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const fan = card.parentElement;
    if (!fan) return;
    const direction = side === 0 ? 1 : -1;
    const from = getComputedStyle(fan).transform;
    fan.getAnimations().forEach((animation) => animation.cancel());
    fan.animate(
      [
        { transform: from },
        { transform: `translateX(${direction * 13}px) rotate(${direction * 4}deg)`, offset: 0.46 },
        { transform: "none" },
      ],
      { duration: 450, easing: "ease-in-out" },
    );

    Array.from(fan.children).forEach((item, index) => {
      const from = getComputedStyle(item).rotate;
      item.getAnimations().forEach((animation) => animation.cancel());
      item.animate(
        [
          { rotate: from },
          { rotate: `${direction * (index - 2) * 1.6}deg`, offset: 0.44 },
          { rotate: "0deg" },
        ],
        { duration: 380, delay: index * 12, easing: "ease-in-out", fill: "backwards" },
      );
    });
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
            <div className="compare-side" key={side}>
              <p className="compare-slot-side">{side === 0 ? "Left card type" : "Right card type"}</p>
              <div className="compare-fan" data-side={side} role="group" aria-label={side === 0 ? "Left card types" : "Right card types"}>
                {profiles.map((option, index) => (
                  <button
                    type="button"
                    key={option.slug}
                    aria-label={option.label}
                    aria-pressed={option.slug === profile.slug}
                    aria-disabled={option.slug === choices[1 - side]}
                    style={{ "--fan-index": index } as CSSProperties}
                    onClick={(event) => changeChoice(side, option.slug, event.currentTarget)}
                  >
                    <CardArt profile={option} />
                    <span>{option.label}</span>
                  </button>
                ))}
              </div>
              <p className="compare-slot" data-card={profile.slug} aria-live="polite">{profile.label}</p>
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
