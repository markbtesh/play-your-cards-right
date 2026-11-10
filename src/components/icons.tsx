export function Arrow({
  diagonal = false,
  className = "",
}: {
  diagonal?: boolean;
  className?: string;
}) {
  return (
    <svg
      className={className}
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      <path d={diagonal ? "M5 19 19 5M5 5h14v14" : "M4 12h16m-6-6 6 6-6 6"} />
    </svg>
  );
}
export function Suit({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      width="32"
      height="38"
      viewBox="0 0 32 38"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M16 2C12 9 3 12 3 20a8 8 0 0 0 13 6 8 8 0 0 0 13-6C29 12 20 9 16 2Z"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path d="m16 23-5 12h10l-5-12Z" fill="currentColor" />
    </svg>
  );
}
