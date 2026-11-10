import Link from "next/link";
export default function NotFound() {
  return (
    <main id="main" className="container interior">
      <div className="page-intro">
        <p className="eyebrow">404 · NOT IN THIS DECK</p>
        <h1>
          Let’s find
          <br />
          <em>your next move.</em>
        </h1>
        <p>This page isn’t available. Head back to the collection.</p>
        <Link className="button primary" href="/">
          Back to home
        </Link>
      </div>
    </main>
  );
}
