"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useRef, useEffect, type ReactNode } from "react";
import { Suit } from "./icons";

type SearchItem = { title:string; description:string; href:string; kind:string };
export function Header({ menus, searchItems }: { menus: { slug: string; title: string; content: ReactNode }[]; searchItems:SearchItem[] }) {
  const dialog=useRef<HTMLDialogElement>(null);
  const [query,setQuery]=useState("");
  const matches=searchItems.filter(item=>`${item.title} ${item.description}`.toLowerCase().includes(query.trim().toLowerCase())).slice(0,10);
  const header = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  function closeMenus() { header.current?.querySelectorAll("details[open]").forEach(el => (el as HTMLDetailsElement).open = false); }
  useEffect(() => {
    function outside(e: PointerEvent) { if (!header.current?.contains(e.target as Node)) { closeMenus(); setOpen(false); } }
    function escape(e: KeyboardEvent) { if (e.key === "Escape") { if(dialog.current?.open){dialog.current.close();return;} const active = header.current?.querySelector<HTMLDetailsElement>("details[open]"); active?.querySelector("summary")?.focus(); closeMenus(); setOpen(false); } }
    document.addEventListener("pointerdown", outside); document.addEventListener("keydown", escape);
    return () => { document.removeEventListener("pointerdown", outside); document.removeEventListener("keydown", escape); };
  }, []);
  return <header ref={header} className={`header editorial-header ${pathname === "/" ? "header-overlay" : ""}`}>
    <div className="header-disclosure"><span>INDEPENDENT CREDIT EDUCATION · UNITED STATES</span><div><Link href="/methodology/">Our standards</Link><Link href="/disclosure/">Editorial disclosure</Link></div></div>
    <div className="header-inner">
      <Link href="/" className="brand" aria-label="Play Your Cards Right home" onClick={() => {closeMenus();setOpen(false);}}><Suit/><span>play your<br/><strong>cards right.</strong></span></Link>
<p className="masthead-promise">A clearer view of credit.<br/><span>Better questions. More informed decisions.</span></p>

      <div className="publication-actions"><button className="search-launch" onClick={()=>{closeMenus();dialog.current?.showModal();}}><svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="10" cy="10" r="6.5" stroke="currentColor" strokeWidth="1.7"/><path d="m15 15 6 6" stroke="currentColor" strokeWidth="1.7"/></svg><span>Search</span></button><Link href="/journal/" className="journal-launch">The Blog</Link></div>
      <button className="menu-toggle" aria-expanded={open} aria-controls="primary-nav" onClick={()=>setOpen(!open)}>{open?"Close":"Menu"}<span aria-hidden="true">{open?"×":"☰"}</span></button>
    </div>
    <nav id="primary-nav" aria-label="Main navigation" className={open ? "nav open editorial-nav" : "nav editorial-nav"}>
      {menus.map(item => <details key={item.slug} name="primary-topic" className="topic-menu" onToggle={e => { if(e.currentTarget.open) header.current?.querySelectorAll("details").forEach(other => {if(other !== e.currentTarget) other.open=false;}); }}>
        <summary className={pathname === `/topics/${item.slug}/` ? "current" : ""}>{item.title}<span aria-hidden="true">⌄</span></summary>
        <div className="topic-menu-panel" onClick={e => {if((e.target as HTMLElement).closest("a")){closeMenus();setOpen(false);}}}>{item.content}</div>
      </details>)}

    </nav>
    <div className="publication-subnav"><span>ON YOUR RADAR</span><Link href="/journal/keep-or-close-a-card/">Keep or close?</Link><Link href="/topics/credit-cards/#authorized-users">Sharing credit</Link><Link href="/journal/purchase-grace-period/">Avoiding purchase interest</Link><Link href="/journal/credit-freeze-or-fraud-alert/">Freeze vs. fraud alert</Link><Link href="/topics/credit-health/#limits">Credit limits</Link><Link href="/compare/" className="subnav-compare">Compare card types</Link></div>
    <dialog className="publication-search" ref={dialog} aria-labelledby="search-title">
      <div className="search-heading"><div><p className="eyebrow">THE LEARNING LIBRARY</p><h2 id="search-title">What would you like to understand?</h2></div><button aria-label="Close search" onClick={()=>dialog.current?.close()}>×</button></div>
      <label htmlFor="publication-search-input">Search guides and topics</label><input id="publication-search-input" autoFocus type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Try utilization, fraud, fees…"/>
      <p className="search-status" aria-live="polite">{matches.length?query?"Matching reading":"Explore the library":"No matches. Try a shorter phrase or browse the topics."}</p>
      <div className="search-matches">{matches.map(item=><Link key={item.href} href={item.href} onClick={()=>{dialog.current?.close();setOpen(false);}}><span>{item.kind}</span><div><strong>{item.title}</strong><p>{item.description}</p></div></Link>)}</div>
    </dialog>
  </header>;
}
