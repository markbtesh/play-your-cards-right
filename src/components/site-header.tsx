'use client';
import { useEffect, useRef, useState } from 'react';
import { MegaMenu } from './mega-menu';
import { SiteSearch } from './site-search';
import type { getConnections } from '../lib/connections';
import styles from './site-header.module.css';
const links = [['News', '/news/']];
export function SiteHeader({ items, navigation }: { items: ReturnType<typeof getConnections>['searchItems']; navigation: ReturnType<typeof getConnections>['navigation'] }) {
  const blogNavigation = navigation.filter(t => t.articles.some(a => a.kind === 'Blog post'));
  const [mega, setMega] = useState(false);
  const [topic, setTopic] = useState(0);
  const [subtopic, setSubtopic] = useState(0);
  const selectTopic = (index: number) => { setTopic(index); setSubtopic(0); };
  const activeTopic = blogNavigation[topic];
  const activeGroups = activeTopic.groups.filter(g => g.articles.some(a => a.kind === 'Blog post' && a.topic === activeTopic.slug));
  const activeGroup = activeGroups[subtopic] || activeGroups[0];
  const header = useRef<HTMLElement>(null);
  const exploreButton = useRef<HTMLAnchorElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const keepOpen = () => { if (closeTimer.current) clearTimeout(closeTimer.current); };
  const scheduleClose = () => { keepOpen(); closeTimer.current = setTimeout(() => { if (!header.current?.contains(document.activeElement)) setMega(false); }, 220); };
  useEffect(() => {
    const outside = (e: PointerEvent) => { if (!header.current?.contains(e.target as Node)) setMega(false); };
    document.addEventListener('pointerdown', outside);
    return () => { document.removeEventListener('pointerdown', outside); if (closeTimer.current) clearTimeout(closeTimer.current); };
  }, []);
  const [search, setSearch] = useState(false);
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const searchButton = useRef<HTMLButtonElement>(null);
  const openSearch = () => { setMega(false); setSearch(true); };
  const menuButton = useRef<HTMLButtonElement>(null);
  const wasSearching = useRef(false);
  useEffect(() => {
    if (wasSearching.current && !search) searchButton.current?.focus();
    wasSearching.current = search;
  }, [search]);
  useEffect(() => {
    const shortcut = (e: KeyboardEvent) => {
      if (e.key === '/' && !e.metaKey && !e.ctrlKey && !e.altKey && !(e.target instanceof HTMLElement && (e.target.isContentEditable || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)))) { e.preventDefault(); openSearch(); }
    };
    document.addEventListener('keydown', shortcut);
    return () => document.removeEventListener('keydown', shortcut);
  }, []);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 8);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);
  return <header ref={header} className={styles.header} data-scrolled={scrolled} onMouseEnter={keepOpen} onMouseLeave={scheduleClose} onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setMega(false); }} onKeyDown={e => { if (e.key === 'Escape') { if (search) { e.preventDefault(); setSearch(false); } else if (mega) { setMega(false); exploreButton.current?.focus(); } else if (menu) { setMenu(false); menuButton.current?.focus(); } } }}>
    <div className={styles.inner}>
      <a href="/" className={styles.brand} aria-label="Play Your Cards Right home"><svg width="42" height="38" viewBox="0 0 40 36" aria-hidden="true"><rect x="4" y="6" width="20" height="28" rx="4" fill="#8AA1B8" transform="rotate(-14 14 20)"/><rect x="14" y="3" width="20" height="28" rx="4" fill="#C9A45C" transform="rotate(8 24 17)"/></svg><span>play your<br/>cards right</span></a>
      <nav id="site-main-nav" aria-label="Main" className={`${styles.nav} ${menu ? styles.open : ''}`}>{blogNavigation.map((item, index) => <a key={item.slug} ref={index === 0 ? exploreButton : undefined} href={item.href} aria-controls="site-explore-mega" onMouseEnter={() => { if (matchMedia('(hover: hover)').matches) { keepOpen(); selectTopic(index); setMega(true); } }} onFocus={() => { selectTopic(index); setMega(true); }} onKeyDown={e => { if (e.key === 'ArrowDown') { e.preventDefault(); selectTopic(index); setMega(true); requestAnimationFrame(() => header.current?.querySelector<HTMLButtonElement>('#site-explore-mega button')?.focus()); } }} onClick={() => { setMenu(false); setMega(false); }}>{item.title}</a>)}{links.map(([label, href]) => <a key={href} className={styles.newsLink} href={href} onMouseEnter={() => setMega(false)} onFocus={() => setMega(false)} onClick={() => { setMenu(false); setMega(false); }}>{label}</a>)}</nav>
      <div className={styles.controls}><button ref={searchButton} className={styles.search} type="button" aria-label="Search" onClick={() => openSearch()}><svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="10" cy="10" r="6.5" stroke="currentColor" strokeWidth="2"/><path d="m15 15 6 6" stroke="currentColor" strokeWidth="2"/></svg></button><button ref={menuButton} className={styles.menu} type="button" aria-expanded={menu} aria-controls="site-main-nav" onClick={() => { setMega(false); setMenu(v => !v); }}>{menu ? 'Close' : 'Menu'}</button></div>
    </div>
    {mega && <div className={styles.megaShell} id="site-explore-mega" onMouseEnter={keepOpen}>
      <div className={styles.megaTop}><div className={styles.topicPills} aria-label={`${activeTopic.title} subtopics`}>{activeGroups.map((group, index) => <button key={group.slug} type="button" aria-pressed={activeGroup.slug === group.slug} onMouseEnter={() => setSubtopic(index)} onClick={() => setSubtopic(index)}>{group.title}</button>)}</div><div className={styles.megaDestinations}><a href="/journal/">All articles ↗</a><a href="/learn/">Guides ↗</a></div></div>
      <div className={styles.megaContent} onClick={e => { if ((e.target as HTMLElement).closest('a')) { setMega(false); setMenu(false); } }}><MegaMenu topic={activeTopic} subtopic={activeGroup}/></div>
    </div>}
    {search && <SiteSearch items={items} triggerRef={searchButton} onClose={() => setSearch(false)} />}
  </header>;
}
