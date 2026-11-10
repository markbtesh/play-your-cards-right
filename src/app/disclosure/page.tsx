import { pageMetadata } from "@/lib/site";
export const metadata = pageMetadata(
  "Editorial & affiliate disclosure",
  "How this edition handles educational content, concept artwork, and commercial relationships.",
  "/disclosure/",
);
export default function Disclosure() {
  return (
    <main id="main" className="container interior">
      <div className="page-intro">
        <p className="eyebrow">TRANSPARENCY MATTERS</p>
        <h1>
          Editorial &<br />
          <em>affiliate disclosure.</em>
        </h1>
      </div>
      <div className="prose">
        <h2>This edition</h2>
        <p>
          This site currently contains educational category guides and original
          concept card artwork. It does not list actual issuer offers, accept
          applications, or contain active affiliate application links.
        </p>
        <h2>Future commercial relationships</h2>
        <p>
          If affiliate partnerships are introduced, relevant pages and links
          will identify those relationships. Commercial arrangements must not be
          represented as independent ratings or verified user experiences.
        </p>
        <h2>Sources and limitations</h2>
        <p>
          Educational pages link to supporting public information. Issuer terms
          can change. Verify current rates, fees, eligibility, and benefits
          directly with the issuer before making a financial decision.
        </p>
      </div>
    </main>
  );
}
