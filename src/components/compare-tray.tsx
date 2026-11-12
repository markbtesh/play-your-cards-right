"use client";
import Link from "next/link";
import { Arrow } from "./icons";
export function CompareTray({
  profiles,
  selected,
  toggle,
  clear,
}: {
  profiles: { slug: string; label: string }[];
  selected: string[];
  toggle: (slug: string) => void;
  clear: () => void;
}) {
  if (!selected.length) return null;
  return (
    <aside className="compare-tray" aria-label="Selected card types">
      <div>
        <strong>Compare card types</strong>
        <span aria-live="polite">
          {selected.length} of 2 selected
          {selected.length === 1 ? " — choose one more" : ""}
        </span>
      </div>
      <div className="tray-selection">
        {selected.map((slug) => {
          const profile = profiles.find((item) => item.slug === slug)!;
          return (
            <button
              key={slug}
              onClick={() => toggle(slug)}
              aria-label={`Remove ${profile.label}`}
            >
              <span>{profile.label}</span>
              <span aria-hidden="true">×</span>
            </button>
          );
        })}
      </div>
      {selected.length === 2 ? (
        <Link
          className="button primary"
          href={`/compare/?first=${selected[0]}&second=${selected[1]}`}
        >
          Compare types <Arrow />
        </Link>
      ) : (
        <button className="button primary" disabled>
          Compare types
        </button>
      )}
      <button className="tray-clear" onClick={clear}>
        Clear
      </button>
    </aside>
  );
}
