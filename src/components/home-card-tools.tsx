"use client";
import Link from "next/link";
import { useState, useRef } from "react";
import type { CardProfile } from "@/lib/content";
import { CardArt } from "./card-art";
import { Arrow } from "./icons";
const goals = ["Travel", "Cash back", "Premium perks", "Build credit", "Business"];
export function HomeDiscovery({ profiles }: { profiles: CardProfile[] }) {
  const [active, setActive] = useState(0);
  const [other, setOther] = useState(profiles[1].slug);
  const [comparing, setComparing] = useState(false);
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
          <p className="discovery-instruction">Choose a category to see how it works.</p>
        </div>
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
            {goals[index]}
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
          <span className="eyebrow">CARD CATEGORY</span>
          <div className="goal-card" key={profile.slug}>
            <CardArt profile={profile} />
          </div>
          <p>Illustrative category artwork</p>
        </div>
        <div className="goal-detail">
          <div className="goal-title">
            <div className="goal-thumbnail"><CardArt profile={profile} /></div>
            <h3>{profile.label}</h3>
          </div>
          <p className="goal-suits-label">Who it suits</p>
          <p className="goal-description" key={profile.slug}>{profile.idealFor}</p>
          <dl>
            <div>
              <dt>What you get</dt>
              <dd>{profile.rewardStyle}</dd>
            </div>
            <div>
              <dt>What to check</dt>
              <dd>{profile.watchFor}</dd>
            </div>
          </dl>
          <Link className="button primary" href={`/cards/${profile.slug}/`}>
            Read the {profile.label.toLowerCase()} guide <Arrow diagonal />
          </Link>
          <button type="button" className="goal-compare-reveal" aria-expanded={comparing} aria-controls="goal-comparison" onClick={() => setComparing(!comparing)}>{comparing ? "Hide comparison options" : "Compare with another category"}<span aria-hidden="true">{comparing ? "−" : "+"}</span></button>
          <form id="goal-comparison" action="/compare/" className="goal-compare" hidden={!comparing}>
            <input type="hidden" name="first" value={profile.slug} />
            <label htmlFor="goal-other">Compare {profile.label.toLowerCase()} with</label>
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
                Compare {goals[active].toLowerCase()} vs. {goals[profiles.findIndex(p => p.slug === other)].toLowerCase()} <Arrow />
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
