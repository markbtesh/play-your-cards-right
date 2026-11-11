"use client";

import { useState, type ReactNode } from "react";

type Story = { slug: string; topic: string; content: ReactNode };
export function JournalFilter({
  stories,
  topics,
}: {
  stories: Story[];
  topics: { id: string; label: string }[];
}) {
  const [selected, setSelected] = useState("all");
  const visible =
    selected === "all"
      ? stories
      : stories.filter((story) => story.topic === selected);
  return (
    <section className="journal-collection" aria-labelledby="edition-title">
      <div className="journal-toolbar">
        <div
          className="journal-filters"
          role="group"
          aria-label="Filter stories by topic"
        >
          {[{ id: "all", label: "All stories" }, ...topics].map((topic) => (
            <button
              type="button"
              key={topic.id}
              aria-pressed={selected === topic.id}
              onClick={() => setSelected(topic.id)}
            >
              {topic.label}
            </button>
          ))}
        </div>
        <span className="journal-count" aria-live="polite">
          {visible.length} {visible.length === 1 ? "story" : "stories"}
        </span>
      </div>
      <div className="edition-heading">
        <h2 id="edition-title">
          {selected === "all"
            ? "In this edition"
            : topics.find((topic) => topic.id === selected)?.label}
        </h2>
        <span>GOOD QUESTIONS. BETTER PERSPECTIVE.</span>
      </div>
      <div
        className={`journal-story-grid${selected === "all" ? "" : " is-filtered"}`}
      >
        {visible.map((story) => (
          <div
            className={`journal-story-slot ${story.slug === stories[0].slug ? "lead-slot" : "support-slot"}`}
            key={story.slug}
          >
            {story.content}
          </div>
        ))}
      </div>
    </section>
  );
}
