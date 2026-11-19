import Link from "next/link";
import { topics } from "@/lib/content";
import { Suit } from "./icons";
export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <Link className="brand" href="/">
            <Suit />
            <span>
              play your
              <br />
              <strong>cards right.</strong>
            </span>
          </Link>
          <p>
            Credit card guides
            <br />& comparisons.
          </p>
          <nav aria-label="Footer navigation">
            <Link href="/cards/">Explore cards</Link>
            <Link href="/compare/">Compare</Link>
            <Link href="/learn/">Learn</Link>
            <Link href="/about/">Our approach</Link>
            <Link href="/methodology/">Review methodology</Link>
            <Link href="/journal/">The Blog</Link>
          </nav>
        </div>
        <div className="footer-topic-map">{topics.map(topic=><section key={topic.slug}><h2><Link href={`/topics/${topic.slug}/`}>{topic.title}</Link></h2>{topic.subtopics.map(sub=><Link key={sub.slug} href={`/topics/${topic.slug}/#${sub.slug}`}>{sub.title}</Link>)}</section>)}</div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Play Your Cards Right</span>
          <div>
            <Link href="/disclosure/">Editorial & affiliate disclosure</Link>
            <Link href="/privacy/">Privacy</Link>
          </div>
        </div>
        <p className="fine-print">
          Educational information, not individualized financial advice. Card
          artwork represents illustrative categories, not available financial
          products. Always verify current terms directly with the issuer.
        </p>
      </div>
    </footer>
  );
}
