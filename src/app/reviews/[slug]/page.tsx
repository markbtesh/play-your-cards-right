import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { cardFactsChecked, cardReviews, cashBackMatchup } from "@/lib/content";
import { pageMetadata } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return cardReviews.map(({ slug }) => ({ slug }));
}

async function getCard(params: Props["params"]) {
  const { slug } = await params;
  const card = cardReviews.find((item) => item.slug === slug);
  if (!card) notFound();
  return card;
}

export async function generateMetadata({ params }: Props) {
  const card = await getCard(params);
  return pageMetadata(`${card.name} review`, card.summary, `/reviews/${card.slug}/`);
}

export default async function ReviewPage({ params }: Props) {
  const card = await getCard(params);
  return (
    <main id="main" className="container interior">
      <Breadcrumbs items={[
        { name: "Card reviews", path: "/reviews/" },
        { name: card.name, path: `/reviews/${card.slug}/` },
      ]} />
      <div className="page-intro">
        <h1>{card.name} review</h1>
        <p>{card.summary}</p>
        <p className="fine-print">By Play Your Cards Right · Issuer terms checked {cardFactsChecked}</p>
      </div>
      <div className="prose">
        <h2>Annual fee and rewards</h2>
        <p>{card.annualFee} annual fee. {card.rewards}.</p>
        <h2>What to consider</h2>
        <p>{card.tradeoff}</p>
        <p>Review the issuer’s pricing and terms for current APR, fees and eligibility.</p>
        <p><a href={card.issuerUrl}>View official issuer terms</a></p>
        <p><Link href={cashBackMatchup}>Compare with the other 2% card</Link></p>
        <p><Link href="/methodology/">How we review cards</Link></p>
      </div>
    </main>
  );
}
