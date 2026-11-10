import { Explorer } from "@/components/explorer";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { getProfiles } from "@/lib/content";
import { pageMetadata } from "@/lib/site";
export const metadata = pageMetadata(
  "Explore card types",
  "Understand travel rewards, cash back, premium, starter, and business card categories.",
  "/cards/",
);
export default function CardsPage() {
  return (
    <main id="main" className="container interior">
      <Breadcrumbs items={[{ name: "Explore cards", path: "/cards/" }]} />
      <div className="page-intro">
        <p className="eyebrow">FIND YOUR STARTING POINT</p>
        <h1>
          A card for your
          <br />
          <em>kind of life.</em>
        </h1>
        <p>
          Get to know the different card types, then decide which questions
          matter most to you.
        </p>
      </div>
      <div className="notice">
        <span>GOOD TO KNOW</span> These are educational card categories with
        original concept artwork—not issuer products or available offers.
      </div>
      <Explorer profiles={getProfiles()} />
    </main>
  );
}
