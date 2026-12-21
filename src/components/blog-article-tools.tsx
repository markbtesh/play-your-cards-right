"use client";

import { useEffect, useRef, useState } from "react";
import { ArticleHelpful } from "./article-helpful";

export function BlogArticleTools({ slug }: { slug: string }) {
  const [pastHero, setPastHero] = useState(false);
  const [shareStatus, setShareStatus] = useState("Share");
  const progress = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const hero = document.getElementById("blog-hero");
      const end = document.getElementById("article-sources");
      if (!hero || !end) return;
      const heroBottom = hero.getBoundingClientRect().bottom + window.scrollY;
      const readingEnd = end.getBoundingClientRect().bottom + window.scrollY - window.innerHeight;
      const amount = Math.min(1, Math.max(0, (window.scrollY - heroBottom) / Math.max(1, readingEnd - heroBottom)));
      const visible = window.scrollY >= heroBottom;
      setPastHero((current) => current === visible ? current : visible);
      if (progress.current) progress.current.style.transform = `scaleX(${amount})`;
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("scroll", schedule); window.removeEventListener("resize", schedule); };
  }, []);

  const share = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setShareStatus("Copied");
    } catch {
      setShareStatus("Copy unavailable");
    }
  };

  return <>
    <div className="rv-blog-progress" data-visible={pastHero} aria-hidden="true"><span ref={progress} /></div>
    <div className="rv-blog-tools" aria-label="Article tools">
      <ArticleHelpful slug={slug} />
      <button type="button" onClick={share} aria-label={shareStatus === "Share" ? "Copy article link" : shareStatus}><svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M7 10.5 13 4.5M9 4.5h4v4M13 10v4.5A1.5 1.5 0 0 1 11.5 16h-7A1.5 1.5 0 0 1 3 14.5v-7A1.5 1.5 0 0 1 4.5 6H8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>{shareStatus}</button>
      <a href="#comments"><svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M4 4.5h12v9H9l-4 3v-3H4v-9Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /></svg>Discuss</a>
    </div>
  </>;
}
