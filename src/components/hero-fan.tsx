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
  const touchStart = useRef<{x:number;y:number;index:number}|null>(null);
  const touchClickUntil = useRef(0);
  const lastPointer = useRef<{x:number;y:number}|null>(null);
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
    touchStart.current = null;
    lastPointer.current = null;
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
          onPointerDown={(event) => {
            if (event.pointerType !== "touch") return;
            touchClickUntil.current = Date.now() + 1000;
            const card = document.elementFromPoint(event.clientX, event.clientY)?.closest<HTMLButtonElement>("[data-card-index]");
            touchStart.current = card ? {x:event.clientX,y:event.clientY,index:Number(card.dataset.cardIndex)} : null;
          }}
          onPointerUp={(event) => {
            const start = touchStart.current;
            touchStart.current = null;
            if (event.pointerType !== "touch" || !start || Math.hypot(event.clientX-start.x,event.clientY-start.y)>10) return;
            touchClickUntil.current = Date.now() + 1000;
            setSelected(start.index); setHovered(start.index); hoveredRef.current=start.index;
          }}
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
            // Select the visible card under the pointer, not an angular slice of the fan.
            // Ignore stationary events caused by the card moving beneath the pointer.
            if (lastPointer.current?.x === event.clientX && lastPointer.current?.y === event.clientY) return;
            lastPointer.current = {x:event.clientX,y:event.clientY};
            const card = (event.target as Element).closest<HTMLButtonElement>("[data-card-index]");
            if (!card) return;
            const index = Number(card.dataset.cardIndex);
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
              const peeking = engaged && active === index;
              return (
                <m.div
                  key={profile.slug}
                  className="fan-position"
                  initial={false}
                  animate={{
                    rotate: angles[index],
                    x: peeking ? 110 : 0,
                  }}
                  transition={
                    reduced
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 135, damping: 25 }
                  }
                  style={{
                    zIndex: 5 - index,
                    animationDelay: `${index * 75}ms`,
                  }}
                >
                  <m.button
                    className="fan-card"
                    data-card-index={index}
                    aria-label={`Explore ${profile.label.toLowerCase()}`}
                    aria-pressed={active === index}
                    onClick={() => {
                      if (Date.now() < touchClickUntil.current) return;
                      setSelected(index);
                      hoveredRef.current = index;
                      setHovered(index);
                    }}
                    onFocus={(event) => {
                      if (!event.currentTarget.matches(":focus-visible")) return;
                      setSelected(index);
                      hoveredRef.current = index;
                      setHovered(index);
                    }}
                    onBlur={(event) => {
                      if (Date.now() < touchClickUntil.current) return;
                      if (!(event.relatedTarget instanceof Element) || !event.relatedTarget.closest(".fan-stage")) resetPointer();
                    }}
                    style={{
                      rotateX: peeking && !reduced ? rotateX : 0,
                      rotateY: peeking && !reduced ? rotateY : 0,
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
            <span className="touch-hint">TAP A CARD TO PEEK</span>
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
