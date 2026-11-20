import {PageConnections} from "@/components/page-connections";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProfile, getProfiles } from "@/lib/content";
import { pageMetadata } from "@/lib/site";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CardArt } from "@/components/card-art";
import { Arrow } from "@/components/icons";
export function generateStaticParams() {
  return getProfiles().map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const p = getProfile((await params).slug);
  return p
    ? pageMetadata(
        `${p.label}: what to consider`,
        p.description,
        `/cards/${p.slug}/`,
      )
    : {};
}
export default async function ProfilePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const p = getProfile((await params).slug);
  if (!p) notFound();
  return (
    <main id="main" className="container interior">
      <Breadcrumbs
        items={[
          { name: "Explore cards", path: "/cards/" },
          { name: p.label, path: `/cards/${p.slug}/` },
        ]}
      />
      <div className="profile-hero">
        <div>
          <p className="eyebrow">{p.eyebrow}</p>
          <h1>
            {p.label}
            <br />
            <em>in perspective.</em>
          </h1>
          <p>{p.description}</p>
          <Link href="/compare/" className="button primary">
            Compare card types <Arrow />
          </Link>
        </div>
        <div className="profile-hero-art">
          <CardArt profile={p} />
          <span>Original concept artwork · Not an available product</span>
        </div>
      </div>
      <div className="detail-layout">
        <div>
          <p className="eyebrow">THE BIG PICTURE</p>
          <h2>Know what you’re looking for.</h2>
          <dl className="profile-facts">
            <div>
              <dt>Who it may suit</dt>
              <dd>{p.idealFor}</dd>
            </div>
            <div>
              <dt>Rewards</dt>
              <dd>{p.rewardStyle}</dd>
            </div>
            <div>
              <dt>Costs</dt>
              <dd>{p.fee}</dd>
            </div>
            <div>
              <dt>Fine print</dt>
              <dd>{p.watchFor}</dd>
            </div>
          </dl>
        </div>
        <aside className="question-box">
          <p className="eyebrow">BEFORE YOU DECIDE</p>
          <h3>Three good questions.</h3>
          <ol>
            {p.questions.map((q) => (
              <li key={q}>{q}</li>
            ))}
          </ol>
          <Link className="text-link" href="/learn/find-your-card-fit/">
            Build a thoughtful shortlist <Arrow />
          </Link>
        </aside>
      </div>
      <div className="notice">
        This is a category guide, not a review of a specific card. Product-level
        reviews and offers will be added only with verified issuer information.
      </div>
    <PageConnections topic={p.slug==="building-credit"?"credit-health":p.slug==="business"?"credit-cards":"rewards"}/></main>
  );
}
