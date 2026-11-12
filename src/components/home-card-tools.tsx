"use client";
import Link from "next/link";
import { useState, useRef } from "react";
import type { CardProfile } from "@/lib/content";
import { CardArt } from "./card-art";
import { Arrow } from "./icons";
const goals = [
  "Travel more",
  "Earn cash back",
  "Explore premium perks",
  "Build credit",
  "Manage business spending",
];
export function HomeDiscovery({ profiles }: { profiles: CardProfile[] }) {
  const [active, setActive] = useState(0);
  const [other, setOther] = useState(profiles[1].slug);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const profile = profiles[active];
  const choose = (index: number) => {
    setActive(index);
    if (profiles[index].slug === other) setOther(profile.slug);
  };
  return (
    <section
      className="discovery container"
      id="find-your-angle"
      aria-labelledby="discovery-title"
    >
      <header className="discovery-heading">
        <div>
          <p className="eyebrow">START WITH YOUR GOAL</p>
          <h2 id="discovery-title">
            What do you want
            <br />
            from your next card?
          </h2>
        </div>
        <p>
          Pick a goal to explore the category.{" "}
          <br />
          You can compare it before going further.
        </p>
      </header>
      <div className="goal-tabs" role="tablist" aria-label="Your card goal">
        {profiles.map((p, index) => (
          <button
            key={p.slug}
            ref={(el) => {
              tabs.current[index] = el;
            }}
            role="tab"
            id={`goal-${p.slug}`}
            aria-selected={active === index}
            aria-controls="goal-panel"
            tabIndex={active === index ? 0 : -1}
            onClick={() => choose(index)}
            onKeyDown={(event) => {
              let next = active;
              if (event.key === "ArrowRight")
                next = (active + 1) % profiles.length;
              else if (event.key === "ArrowLeft")
                next = (active + profiles.length - 1) % profiles.length;
              else if (event.key === "Home") next = 0;
              else if (event.key === "End") next = profiles.length - 1;
              else return;
              event.preventDefault();
              choose(next);
              tabs.current[next]?.focus();
            }}
          >
            <span className="goal-number">0{index + 1}</span>
            {goals[index]}
            <span className="goal-indicator" aria-hidden="true">
              ↗
            </span>
          </button>
        ))}
      </div>
      <div
        id="goal-panel"
        role="tabpanel"
        aria-labelledby={`goal-${profile.slug}`}
        className="goal-panel"
        tabIndex={0}
      >
        <div className={`goal-art goal-${profile.tone}`}>
          <span className="eyebrow">{profile.eyebrow}</span>
          <div className="goal-card" key={profile.slug}>
            <CardArt profile={profile} />
          </div>
          <p>Illustrative category artwork</p>
        </div>
        <div className="goal-detail">
          <div className="goal-title">
            <h3>{profile.label}</h3>
            <span>0{active + 1} / 05</span>
          </div>
          <p className="goal-description">{profile.description}</p>
          <dl>
            <div>
              <dt>Rewards</dt>
              <dd>{profile.rewardStyle}</dd>
            </div>
            <div>
              <dt>Costs to check</dt>
              <dd>{profile.fee}</dd>
            </div>
            <div>
              <dt>Watch for</dt>
              <dd>{profile.watchFor}</dd>
            </div>
          </dl>
          <Link className="button primary" href={`/cards/${profile.slug}/`}>
            Read the {profile.label.toLowerCase()} guide <Arrow diagonal />
          </Link>
          <form action="/compare/" className="goal-compare">
            <input type="hidden" name="first" value={profile.slug} />
            <label htmlFor="goal-other">Or compare with</label>
            <div>
              <select
                id="goal-other"
                name="second"
                value={other}
                onChange={(e) => setOther(e.target.value)}
              >
                {profiles
                  .filter((p) => p.slug !== profile.slug)
                  .map((p) => (
                    <option key={p.slug} value={p.slug}>
                      {p.label}
                    </option>
                  ))}
              </select>
              <button type="submit">
                Compare <Arrow />
              </button>
            </div>
          </form>
        </div>
      </div>
      <div className="discovery-foot">
        <span>
          Explore categories here. Check individual card terms with the issuer.
        </span>
        <Link href="/cards/">
          View all card types <Arrow diagonal />
        </Link>
      </div>
    </section>
  );
}
