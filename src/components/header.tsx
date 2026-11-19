"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useRef, useEffect, type ReactNode } from "react";
import { Suit } from "./icons";

export function Header({ menus }: { menus: { slug: string; title: string; content: ReactNode }[] }) {
  const header = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  function closeMenus() { header.current?.querySelectorAll("details[open]").forEach(el => (el as HTMLDetailsElement).open = false); }
  useEffect(() => {
    function outside(e: PointerEvent) { if (!header.current?.contains(e.target as Node)) { closeMenus(); setOpen(false); } }
    function escape(e: KeyboardEvent) { if (e.key === "Escape") { const active = header.current?.querySelector<HTMLDetailsElement>("details[open]"); active?.querySelector("summary")?.focus(); closeMenus(); setOpen(false); } }
    document.addEventListener("pointerdown", outside); document.addEventListener("keydown", escape);
    return () => { document.removeEventListener("pointerdown", outside); document.removeEventListener("keydown", escape); };
  }, []);
  return <header ref={header} className={`header editorial-header ${pathname === "/" ? "header-overlay" : ""}`}>
    <div className="header-disclosure"><span>Good decisions start with understanding your cards.</span><Link href="/methodology/">Our editorial approach</Link></div>
    <div className="header-inner">
      <Link href="/" className="brand" aria-label="Play Your Cards Right home" onClick={() => {closeMenus();setOpen(false);}}><Suit/><span>play your<br/><strong>cards right.</strong></span></Link>
      <div className="header-utilities"><Link href="/compare/">Compare card types</Link><Link href="/journal/">The journal</Link><Link href="/learn/">Find a guide</Link></div>
      <button className="menu-toggle" aria-expanded={open} aria-controls="primary-nav" onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}<span aria-hidden="true">{open ? "×" : "☰"}</span></button>
    </div>
    <nav id="primary-nav" aria-label="Main navigation" className={open ? "nav open editorial-nav" : "nav editorial-nav"}>
      {menus.map(item => <details key={item.slug} name="primary-topic" className="topic-menu" onToggle={e => { if(e.currentTarget.open) header.current?.querySelectorAll("details").forEach(other => {if(other !== e.currentTarget) other.open=false;}); }}>
        <summary className={pathname === `/topics/${item.slug}/` ? "current" : ""}>{item.title}<span aria-hidden="true">⌄</span></summary>
        <div className="topic-menu-panel" onClick={e => {if((e.target as HTMLElement).closest("a")){closeMenus();setOpen(false);}}}>{item.content}</div>
      </details>)}
      <Link className="nav-library" href="/learn/" onClick={()=>{closeMenus();setOpen(false);}}>All guides</Link>
    </nav>
  </header>;
}
