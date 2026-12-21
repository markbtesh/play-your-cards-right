"use client";

import { useEffect } from "react";

export function ArticleSectionTracker({ count }: { count: number }) {
  useEffect(() => {
    const article = document.querySelector<HTMLElement>(".rv-article");
    if (!article) return;
    const sections = [
      ...Array.from({ length: count }, (_, index) => document.getElementById(`section-${index + 1}`)),
      document.getElementById("article-sources"),
    ].filter((section): section is HTMLElement => Boolean(section));
    const links = article.querySelectorAll<HTMLAnchorElement>(".ed-toc nav a[href^='#']");
    let frame = 0;

    const update = () => {
      frame = 0;
      const headerBottom = document.querySelector("body > header")?.getBoundingClientRect().bottom || 0;
      const readingLine = Math.min(window.innerHeight * 0.33, headerBottom + 180);
      let current = sections[0]?.id;
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= readingLine) current = section.id;
      }
      for (const link of links) {
        if (link.hash === `#${current}`) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      }
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [count]);

  return null;
}
