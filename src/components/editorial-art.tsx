export function EditorialArt({
  kind,
}: {
  kind: "compass" | "balance" | "steps";
}) {
  return (
    <div className={`editorial-art art-${kind}`} aria-hidden="true">
      <svg viewBox="0 0 500 300" fill="none">
        {kind === "compass" ? (
          <>
            <g stroke="currentColor" opacity=".25">
              {[60, 88, 116, 144].map((r) => (
                <circle key={r} cx="250" cy="150" r={r} />
              ))}
              <path d="M250 0v300M100 150h300" />
            </g>
            <path
              d="m250 50 28 72 72 28-72 28-28 72-28-72-72-28 72-28Z"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <path d="m250 70 22 58-22 22-22-22Z" fill="currentColor" />
            <circle cx="250" cy="150" r="9" stroke="currentColor" />
            <text x="244" y="25" fontSize="12" fill="currentColor">
              N
            </text>
          </>
        ) : kind === "balance" ? (
          <>
            <path
              d="M250 75v157M175 235h150M140 95h220M160 95l-50 98h100l-50-98ZM340 95l-50 98h100l-50-98Z"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <path
              d="M110 194a50 36 0 0 0 100 0M290 194a50 36 0 0 0 100 0"
              fill="currentColor"
              opacity=".2"
            />
            <circle cx="250" cy="76" r="8" fill="currentColor" />
            <circle
              cx="250"
              cy="150"
              r="125"
              stroke="currentColor"
              opacity=".16"
            />
          </>
        ) : (
          <>
            <path
              d="M100 240h70v-55h70v-55h70V75h90"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <path
              d="M100 240h70v-55h70v-55h70V75h90v165Z"
              fill="currentColor"
              opacity=".08"
            />
            <path
              d="m155 125 165-85m-45-5 45 5-20 40"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <circle
              cx="340"
              cy="180"
              r="38"
              stroke="currentColor"
              opacity=".4"
            />
            <circle
              cx="340"
              cy="180"
              r="28"
              stroke="currentColor"
              opacity=".3"
            />
          </>
        )}
      </svg>
    </div>
  );
}
