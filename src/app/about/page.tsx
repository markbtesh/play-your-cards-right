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
          categories, adding practical tools and reading paths across credit health, rewards, payments and fraud prevention.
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
        <h2>Our editorial standard</h2>
        <p>
          Guides link to their supporting sources. Illustrations use hypothetical examples and explain their assumptions. We do not claim an individual expert review where none has taken place.
        </p>
        <Link className="text-link" href="/methodology/">
          Read our editorial standards <Arrow />
        </Link>
      </div>
    </main>
  );
}
