"use client";

import { useEffect, useState } from "react";

function sampleHelpfulCount(slug: string) {
  let hash = 0;
  for (const character of slug) hash = (hash * 31 + character.charCodeAt(0)) >>> 0;
  return 24 + (hash % 113);
}

export function ArticleHelpful({ slug }: { slug: string }) {
  const [helpful, setHelpful] = useState(false);

  useEffect(() => {
    try { setHelpful(localStorage.getItem(`pycr:helpful:${slug}`) === "1"); }
    catch { setHelpful(false); }
  }, [slug]);

  const toggle = () => {
    const next = !helpful;
    setHelpful(next);
    try {
      if (next) localStorage.setItem(`pycr:helpful:${slug}`, "1");
      else localStorage.removeItem(`pycr:helpful:${slug}`);
    } catch { /* Keep the control usable when browser storage is unavailable. */ }
  };

  return <button type="button" className="rv-helpful-button" aria-pressed={helpful} onClick={toggle} title="Preview count; shared totals are not connected yet"><svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M7.5 8.5 10 3.5c.5-1 2-1 2 .5v3h4.2c1.1 0 1.8 1 1.5 2l-1.6 6c-.2.8-.9 1.3-1.7 1.3H7.5M3 8.5h4.5v8H3z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg><span>Helpful?</span><span className="rv-helpful-count">{sampleHelpfulCount(slug) + Number(helpful)}</span></button>;
}

// The related-post pill shows the same preview count, plus one when this reader marked the post helpful.
export function RelatedHelpfulCount({ slug, className = "" }: { slug: string; className?: string }) {
  const [helpful, setHelpful] = useState(false);
  useEffect(() => {
    try { setHelpful(localStorage.getItem(`pycr:helpful:${slug}`) === "1"); }
    catch { setHelpful(false); }
  }, [slug]);
  return <span className={`rv-related-pill ${className}`.trim()} title="Preview count; shared totals are not connected yet"><svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M7.5 8.5 10 3.5c.5-1 2-1 2 .5v3h4.2c1.1 0 1.8 1 1.5 2l-1.6 6c-.2.8-.9 1.3-1.7 1.3H7.5M3 8.5h4.5v8H3z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>{sampleHelpfulCount(slug) + Number(helpful)}</span>;
}
