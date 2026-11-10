"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  LazyMotion,
  m,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "motion/react";
import type { CardProfile } from "@/lib/content";
import { CardArt } from "./card-art";
import { Arrow } from "./icons";

const loadFeatures = () =>
  import("./motion-features").then((mod) => mod.default);
const angles = [-26, -13, 0, 13, 26];
type HeroCard = Pick<CardProfile, "name" | "slug" | "label" | "tone">;

export function HeroFan({ profiles }: { profiles: HeroCard[] }) {
  const [selected, setSelected] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);
  const hoveredRef = useRef<number | null>(null);
  const anchor = useRef<HTMLDivElement>(null);
  const geometry = useRef<{ x: number; y: number; width: number } | null>(null);
  const reduced = !!useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const rotateX = useSpring(pointerX, { stiffness: 150, damping: 24 });
  const rotateY = useSpring(pointerY, { stiffness: 150, damping: 24 });
  const active = hovered ?? selected;
  const engaged = hovered !== null;

  function resetPointer() {
    hoveredRef.current = null;
    setHovered(null);
    pointerX.set(0);
    pointerY.set(0);
    geometry.current = null;
  }

  return (
    <LazyMotion features={loadFeatures} strict>
      <div className="fan-experience">
        <div
          className="fan-stage"
          role="group"
          aria-label="Interactive card fan. Use the category buttons below to explore."
          onPointerEnter={() => {
            const bounds = anchor.current?.getBoundingClientRect();
            if (bounds)
              geometry.current = {
                x: bounds.left + bounds.width * 0.06,
                y: bounds.top + bounds.height * 0.72,
                width: bounds.width,
              };
          }}
          onPointerMove={(event) => {
            if (event.pointerType === "touch") return;
            const origin = geometry.current;
            if (!origin) return;
            const dx = event.clientX - origin.x;
            const dy = event.clientY - origin.y;
            // Use the fixed pivot, not moving card hitboxes, to avoid hover oscillation.
            const angle = (Math.atan2(dy, dx) * 180) / Math.PI + 17;
            const index = Math.max(
              0,
              Math.min(4, Math.round((angle + 26) / 13)),
            );
            if (hoveredRef.current !== index) {
              hoveredRef.current = index;
              setHovered(index);
              setSelected(index);
            }
            if (!reduced) {
              pointerX.set(
                Math.max(-5, Math.min(5, (-dy / origin.width) * 10)),
              );
              pointerY.set(
                Math.max(-7, Math.min(7, (dx / origin.width - 0.5) * 13)),
              );
            }
          }}
          onPointerLeave={resetPointer}
          onPointerCancel={resetPointer}
        >
          <div className="fan-anchor" ref={anchor}>
            {profiles.map((profile, index) => {
              const lifted = engaged && active === index;
              return (
                <m.div
                  key={profile.slug}
                  className="fan-position"
                  initial={false}
                  animate={{
                    rotate:
                      angles[index] + (engaged ? (index - active) * 3 : 0),
                    x: lifted ? 65 : 0,
                    y: lifted ? -20 : 0,
                    scale: lifted ? 1.025 : 1,
                  }}
                  transition={
                    reduced
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 135, damping: 25 }
                  }
                  style={{
                    zIndex: lifted ? 12 : 5 - index,
                    animationDelay: `${index * 75}ms`,
                  }}
                >
                  <m.button
                    className="fan-card"
                    aria-label={`Explore ${profile.label.toLowerCase()}`}
                    aria-pressed={active === index}
                    onClick={() => setSelected(index)}
                    onFocus={() => {
                      setSelected(index);
                      hoveredRef.current = index;
                      setHovered(index);
                    }}
                    onBlur={resetPointer}
                    style={{
                      rotateX: lifted && !reduced ? rotateX : 0,
                      rotateY: lifted && !reduced ? rotateY : 0,
                    }}
                  >
                    <CardArt profile={profile} />
                    <span className="card-sheen" />
                  </m.button>
                </m.div>
              );
            })}
          </div>
        </div>
        <div className="fan-caption">
          <span className="fan-index">
            0{active + 1}
            <span> / 05</span>
          </span>
          <Link
            className="fan-selected"
            href={`/cards/${profiles[active].slug}/`}
          >
            {profiles[active].label}
            <Arrow diagonal />
          </Link>
          <span className="fan-instruction">
            <span className="pointer-hint">MOVE THROUGH THE DECK</span>
            <span className="touch-hint">TAP A CARD TO LIFT IT</span>
          </span>
        </div>
        <div
          className="fan-selector"
          role="group"
          aria-label="Select a card category"
        >
          {profiles.map((profile, index) => (
            <button
              key={profile.slug}
              aria-label={`Select ${profile.label.toLowerCase()}`}
              aria-pressed={selected === index}
              onClick={() => {
                setSelected(index);
                hoveredRef.current = index;
                setHovered(index);
              }}
              onBlur={resetPointer}
            >
              <span>0{index + 1}</span>
              {profile.label}
            </button>
          ))}
        </div>
      </div>
    </LazyMotion>
  );
}
