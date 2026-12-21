import { useId } from "react";
import type { CardProfile } from "@/lib/content";

const finishes = {
  navy: ["#203b53", "#081b2d", "#c8c9c3"],
  sage: ["#80919e", "#354b60", "#e4e8e8"],
  gold: ["#dac799", "#a88b54", "#343b39"],
  cream: ["#eeeee8", "#c9cdc9", "#253a49"],
  ink: ["#39434c", "#111c28", "#d1c5a5"],
};

export function CardArt({
  profile,
  className = "",
}: {
  profile: Pick<CardProfile, "name" | "tone">;
  className?: string;
}) {
  const id = useId().replace(/:/g, "");
  const [light, dark, ink] = finishes[profile.tone];
  return (
    <div
      className={`credit-card ${profile.tone} ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 340 214" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient
            id={`${id}-finish`}
            x1="0"
            y1="0"
            x2="340"
            y2="214"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor={light} />
            <stop offset=".68" stopColor={dark} />
            <stop offset="1" stopColor={light} />
          </linearGradient>
          <linearGradient
            id={`${id}-chip`}
            x1="30"
            y1="70"
            x2="68"
            y2="99"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#eee2b9" />
            <stop offset=".5" stopColor="#b29a62" />
            <stop offset="1" stopColor="#e0d5b3" />
          </linearGradient>
          <pattern
            id={`${id}-texture`}
            width="3"
            height="3"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M0 .5h3"
              stroke="#fff"
              strokeOpacity=".08"
              strokeWidth=".3"
            />
          </pattern>
        </defs>
        <rect
          x=".5"
          y=".5"
          width="339"
          height="213"
          rx="12"
          fill={`url(#${id}-finish)`}
          stroke={light}
        />
        <rect
          x=".5"
          y=".5"
          width="339"
          height="213"
          rx="12"
          fill={`url(#${id}-texture)`}
        />
        <g stroke={ink} strokeOpacity=".15" strokeWidth=".5">
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map((n) => (
            <path
              key={n}
              d={`M${210 + n * 9} -20C${135 + n * 8} 70 ${370 + n * 5} 105 ${250 + n * 10} 240`}
            />
          ))}
        </g>
        <g fill={ink}>
          <text
            x="27"
            y="35"
            fontFamily="Archivo, system-ui, sans-serif"
            fontSize="9"
            fontWeight="600"
            letterSpacing="1.2"
          >
            PLAY YOUR CARDS RIGHT
          </text>
          <text
            x="312"
            y="35"
            textAnchor="end"
            fontFamily="Archivo, system-ui, sans-serif"
            fontSize="7"
            letterSpacing="1"
          >
            ED. 01
          </text>
          <text
            x="312"
            y="174"
            textAnchor="end"
            fontFamily="Archivo, system-ui, sans-serif"
            fontSize="36"
            fontWeight="500"
            letterSpacing="-1.8"
          >
            {profile.name.replace("The ", "")}
          </text>
          <text
            x="310"
            y="193"
            textAnchor="end"
            fontFamily="Archivo, system-ui, sans-serif"
            fontSize="5.5"
            letterSpacing="1.7"
          >
            A DIFFERENT WAY TO PLAY
          </text>
        </g>
        <rect
          x="28"
          y="74"
          width="34"
          height="25"
          rx="4"
          fill={`url(#${id}-chip)`}
        />
        <path
          d="M39 74v6l5 4v6l-5 4v5M51 74v6l-5 4v6l5 4v5M28 82h13M28 91h13M49 82h13M49 91h13"
          stroke="#766442"
          strokeWidth=".5"
        />
        <g stroke={ink} strokeWidth=".7">
          <path d="M70 81a10 10 0 0 1 0 11m3-14a15 15 0 0 1 0 17m3-20a20 20 0 0 1 0 23" />
        </g>
        <g stroke={ink} strokeWidth="1.1" transform="translate(0 -95)">
          <rect
            x="283"
            y="166"
            width="18"
            height="26"
            rx="2"
            transform="rotate(-15 292 179)"
          />
          <rect
            x="295"
            y="164"
            width="18"
            height="26"
            rx="2"
            transform="rotate(12 304 177)"
          />
        </g>
      </svg>
    </div>
  );
}
