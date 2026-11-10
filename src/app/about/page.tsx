import Link from "next/link";
import { pageMetadata } from "@/lib/site";
import { Arrow, Suit } from "@/components/icons";
export const metadata = pageMetadata(
  "Our approach",
  "Why Play Your Cards Right puts understanding, context, and your priorities first.",
  "/about/",
);
export default function About() {
  return (
    <main id="main" className="container interior about-page">
      <div className="page-intro">
        <p className="eyebrow">OUR APPROACH</p>
        <h1>
          Good judgment.
          <br />
          <em>Better possibilities.</em>
        </h1>
        <p>
          Credit cards can be complicated. Understanding them shouldn’t have to
          be.
        </p>
      </div>
      <div className="about-statement">
        <Suit />
        <h2>
          We’re building a place for
          <br />
          the questions worth asking.
        </h2>
      </div>
      <div className="prose">
        <p>
          Play Your Cards Right is an educational publication in development.
          We’re starting with clear explanations and useful ways to compare card
          categories, then building toward carefully sourced product reviews.
        </p>
        <h2>Context before conclusions</h2>
        <p>
          We look at how a card fits a person’s priorities, what it costs, and
          which conditions affect its benefits. There is no universal best card
          for everyone.
        </p>
        <h2>A clear line between concepts and products</h2>
        <p>
          The cards you see in this edition are original illustrations of card
          categories. They are not issuer products. We do not present invented
          ratings, unverified offers, or fictional testimonials.
        </p>
        <h2>Our review standard</h2>
        <p>
          Future product reviews will identify the issuer source, when facts
          were verified, who prepared the review, the evaluation criteria, and
          any commercial relationship. Benefits and limitations will appear
          together.
        </p>
        <Link className="text-link" href="/disclosure/">
          Read our editorial disclosure <Arrow />
        </Link>
      </div>
    </main>
  );
}
