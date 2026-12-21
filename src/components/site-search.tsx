"use client";
import { useLayoutEffect, useRef, useState } from 'react';
type Entry = { title: string; description: string; href: string; kind: string };
export function SiteSearch({ items, onClose, triggerRef }: { items: Entry[]; onClose: () => void; triggerRef?: { current: HTMLElement | null } }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  useLayoutEffect(() => {
    const d = dialog.current;
    if (!d) return;
    // Measure the resting popup when Strict Mode repeats this effect.
    delete d.dataset.entering;
    if (!d.open) d.showModal();
    const trigger = triggerRef?.current?.getBoundingClientRect();
    const popup = d.getBoundingClientRect();
    if (trigger) {
      d.style.setProperty('--search-origin-x', `${trigger.left + trigger.width / 2 - popup.left}px`);
      d.style.setProperty('--search-origin-y', `${trigger.top + trigger.height / 2 - popup.top}px`);
    }
    d.dataset.entering = 'true';
    input.current?.focus({ preventScroll: true });
    return () => { delete d.dataset.entering; };
  }, [triggerRef]);
  const hasQuery = query.trim().length > 0;
  const results = hasQuery ? items.filter(a => (a.title + ' ' + a.description).toLowerCase().includes(query.trim().toLowerCase())) : [];
  return <dialog ref={dialog} className="design-search" aria-label="Site search" onCancel={onClose} onClose={onClose} onClick={e => {
    if (e.target === e.currentTarget) { const r = e.currentTarget.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) onClose(); }
  }}>
    <button type="button" onClick={onClose} aria-label="Close search" className="search-close"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg></button>
    <label className="search-label" htmlFor="site-search">Search guides, topics and tools</label>
    <div className="search-field"><svg className="search-field-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" strokeWidth="1.8"/><path d="m16 16 5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>
      <input ref={input} id="site-search" autoFocus type="search" placeholder="Search anything…" value={query} onChange={e => setQuery(e.target.value)}/>
      {query && <button type="button" className="search-clear" onClick={() => { setQuery(''); input.current?.focus(); }}>Clear</button>}
    </div>
    {hasQuery ? <><p aria-live="polite">{results.length} {results.length === 1 ? 'result' : 'results'}</p><div className="search-results">{results.map(a => <a key={a.href + a.kind} href={a.href}><span>{a.kind}</span><strong>{a.title}</strong><p>{a.description}</p></a>)}</div>{!results.length && <p>No matches. Try a broader term like “fees” or “rewards”.</p>}</> : null}
  </dialog>;
}
