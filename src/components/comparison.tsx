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
  { key: "rewardStyle", label: "The reward approach" },
  { key: "fee", label: "Costs to consider" },
  { key: "watchFor", label: "Read the fine print" },
];
export function Comparison({ profiles }: { profiles: CardProfile[] }) {
  const [left, setLeft] = useState(profiles[0].slug),
    [right, setRight] = useState(profiles[1].slug);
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
      <div className="comparison-selectors">
        {selected.map((profile, i) => (
          <div key={i}>
            <label htmlFor={`card-${i}`}>
              {i === 0 ? "First card type" : "Second card type"}
            </label>
            <select
              id={`card-${i}`}
              value={i === 0 ? left : right}
              onChange={(e) => (i === 0 ? setLeft : setRight)(e.target.value)}
            >
              {profiles.map((p) => (
                <option
                  key={p.slug}
                  value={p.slug}
                  disabled={p.slug === (i === 0 ? right : left)}
                >
                  {p.label}
                </option>
              ))}
            </select>
            <div className="compare-art">
              <CardArt profile={profile} />
            </div>
          </div>
        ))}
      </div>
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
  );
}
