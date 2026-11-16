"use client";
import { useState, useEffect, useLayoutEffect, useRef, type CSSProperties } from "react";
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

  const viewers = useRef<(HTMLDivElement | null)[]>([]);
  const pendingSelection = useRef<{ side: number; origin: DOMRect } | null>(null);

  useLayoutEffect(() => {
    const pending = pendingSelection.current;
    pendingSelection.current = null;
    if (!pending) return;

    const face = viewers.current[pending.side]?.querySelector(".credit-card");
    if (!face) return;
    const target = face.getBoundingClientRect();
    const { origin } = pending;
    const x = origin.left + origin.width / 2 - target.left - target.width / 2;
    const y = origin.top + origin.height / 2 - target.top - target.height / 2;
    face.animate(
      [
        { transform: `translate(${x}px, ${y}px) scale(.82)`, opacity: 0.65 },
        { transform: "none", opacity: 1 },
      ],
      { duration: 320, easing: "cubic-bezier(.2,.75,.2,1)" },
    );
  }, [choices]);

  function changeChoice(side: number, slug: string, card: HTMLButtonElement) {
    if (choices.includes(slug)) return;
    const origin = card.querySelector(".credit-card")?.getBoundingClientRect();
    if (origin && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      pendingSelection.current = { side, origin };
    }
    const next: [string, string] = [...choices];
    next[side] = slug;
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
                    style={{ "--fan-index": index } as CSSProperties}
                    onClick={(event) => changeChoice(side, option.slug, event.currentTarget)}
                  >
                    <CardArt profile={option} />
                    <span>{option.label}</span>
                  </button>
                ))}
              </div>
              <div className="compare-viewer" ref={(node) => { viewers.current[side] = node; }}>
                <CardArt key={profile.slug} profile={profile} />
                <p className="compare-slot" data-card={profile.slug} aria-live="polite">{profile.label}</p>
              </div>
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
