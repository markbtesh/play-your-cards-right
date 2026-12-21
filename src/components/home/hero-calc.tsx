'use client';
import { useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react';
import { payoff } from '../../lib/calculators';
import { money } from './card-desk';
const EXTRA = 50;
// The payoff month counts from the visitor's own month. The static page has no month (null), so it shows a month count
// until the browser takes over, and the two renders always agree.
const thisMonth = () => { const d = new Date(); return d.getFullYear() * 12 + d.getMonth(); };
const noSubscribe = () => () => {};
const monthName = (index: number) => new Intl.DateTimeFormat('en-US', { month: 'short', year: 'numeric' }).format(new Date(Math.floor(index / 12), index % 12, 1));
const count = (n: number) => `${n} month${n === 1 ? '' : 's'}`;
const span = (n: number) => n < 24 ? count(n) : `${Math.floor(n / 12)} years${n % 12 ? ` ${count(n % 12)}` : ''}`;
// A typed amount with a slider under it. A number in range updates the sum as it is typed; leaving the field clamps it to the
// range, and an empty or unreadable entry goes back to the last good value.
function Amount({ id, label, value, min, max, step, unit, onChange }: { id: string; label: string; value: number; min: number; max: number; step: number; unit: '$' | '%'; onChange: (v: number) => void }) {
  const [draft, setDraft] = useState<string | null>(null);
  const read = (text: string) => {
    const n = Number(text.replace(/[$,%\s]/g, ''));
    return text.trim() && Number.isFinite(n) ? (unit === '$' ? Math.round(n) : Math.round(n * 100) / 100) : null;
  };
  return <div className="hv-amount">
    <label htmlFor={id}>{label}</label>
    <span className="hv-amount-box">{unit === '$' && <span aria-hidden="true">$</span>}<input id={id} inputMode="decimal" autoComplete="off"
      value={draft ?? (unit === '$' ? value.toLocaleString('en-US') : String(value))}
      onChange={e => { setDraft(e.target.value); const n = read(e.target.value); if (n !== null && n >= min && n <= max) onChange(n); }}
      onBlur={() => { const n = draft === null ? null : read(draft); if (n !== null) onChange(Math.min(max, Math.max(min, n))); setDraft(null); }}
      onKeyDown={e => { if (e.key === 'Enter') e.currentTarget.blur(); }}/>{unit === '%' && <span aria-hidden="true">%</span>}</span>
    <input type="range" min={min} max={max} step={step} value={value} aria-label={label} aria-valuetext={unit === '$' ? money(value) : `${value}%`} onChange={e => onChange(Number(e.target.value))}/>
  </div>;
}
// "Find your payoff date" opens the carrying-a-balance sum: what you owe, the APR and the payment first, then the payoff at
// that payment beside the payoff at $50 more, the first month's split and what the estimate assumes, and an optional emailed
// copy. From 900px it opens beside the copy, in place of the news cards; below that, under the button.
export function HeroCalc() {
  const [open, setOpen] = useState(false), [sent, setSent] = useState<null | 'sent' | 'invalid'>(null);
  const toggle = useRef<HTMLButtonElement>(null), panel = useRef<HTMLElement>(null);
  // From 900px the calculator floats beside the copy: it starts 32px past the copy's widest line and is centred on the hero's
  // content, and the hero grows (--calc-room) if it is taller than that, so it still clears the topic tiles. All from layout
  // boxes, not the slide-in transform.
  useLayoutEffect(() => {
    const calc = panel.current!, box = calc.closest<HTMLElement>('.hv-hero-box'), tiles = document.querySelector<HTMLElement>('.hv-topics');
    if (!box || !tiles) return;
    const copy = box.querySelectorAll<HTMLElement>('#hero-title, .hv-hero-deck, .hv-calc-toggle');
    const fit = () => {
      let room = 0;
      if (open && getComputedStyle(calc).position === 'absolute') {
        const boxStyle = getComputedStyle(box), padTop = parseFloat(boxStyle.paddingTop);
        const left = Math.max(...[...copy].map(el => el.getBoundingClientRect().right)) - box.getBoundingClientRect().left + 32;
        box.style.setProperty('--calc-left', `${Math.ceil(left)}px`);
        const content = box.clientHeight - padTop - parseFloat(boxStyle.paddingBottom), top = padTop + Math.max(0, (content - calc.offsetHeight) / 2);
        box.style.setProperty('--calc-top', `${Math.round(top)}px`);
        const tilesTop = padTop + content + parseFloat(boxStyle.getPropertyValue('--hero-pad')) + parseFloat(getComputedStyle(tiles).marginTop);
        room = Math.max(0, Math.ceil(top + calc.offsetHeight + 24 - tilesTop));
      }
      box.style.setProperty('--calc-room', `${room}px`);
    };
    fit();
    const watch = new ResizeObserver(fit); watch.observe(calc); copy.forEach(el => watch.observe(el));
    addEventListener('resize', fit);
    return () => { watch.disconnect(); removeEventListener('resize', fit); };
  }, [open]);
  const [debt, setDebt] = useState(3000), [apr, setApr] = useState(24), [payment, setPayment] = useState(150);
  const start = useSyncExternalStore(noSubscribe, thisMonth, () => null);
  // Every figure on screen comes from the rounded amounts shown, so the rows add up.
  const plan = (pay: number) => {
    const r = payoff(debt, apr, pay), ok = r.months !== null && r.months < 600;
    return { pay, ok, months: r.months ?? 0, interest: ok ? Math.round(r.interest!) : 0,
      when: r.months === null ? 'Never' : !ok ? '50+ years' : start === null ? span(r.months) : monthName(start + r.months) };
  };
  const now = plan(payment), more = plan(payment + EXTRA);
  const save = now.ok && more.ok ? [now.months > more.months && `${span(now.months - more.months)} sooner`, now.interest > more.interest && `${money(now.interest - more.interest)} less interest`].filter(Boolean).join(', ') : '';
  const firstInterest = Math.round(debt * apr / 1200);
  const firstMonth = payment <= debt * apr / 1200
    ? `Month 1: your ${money(payment)} payment doesn’t cover the ${money(firstInterest)} of interest, so the balance never goes down.`
    : `Month 1: ${money(firstInterest)} of your ${money(payment)} goes to interest and ${money(Math.min(payment, debt + firstInterest) - firstInterest)} to the balance.`;
  const card = (p: typeof now) => <div className={p === more ? 'hv-plan hv-plan-more' : 'hv-plan'}>
    <span className="hv-plan-head">At {money(p.pay)} a month</span>
    <output className="hv-plan-when">{p.when}</output>
    {p.ok && start !== null && <small>Paid off in {span(p.months)}</small>}
    {p.ok && <dl><div><dt>Interest</dt><dd>{money(p.interest)}</dd></div><div><dt>Total paid</dt><dd>{money(debt + p.interest)}</dd></div></dl>}
    {p === more && save && <p className="hv-plan-save">{save}</p>}
  </div>;
  return <>
    <button style={{ height: 67 }} ref={toggle} type="button" className="hv-calc-toggle" aria-expanded={open} aria-controls="hero-calc" onClick={() => setOpen(o => !o)}>
      <span style={{ width: 71, height: 70 }} className="hv-calc-icon" aria-hidden="true"><svg className="hv-calc-chevron" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 2 L22 12 L12 22 L2 12 Z" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg></span>Find your payoff date
    </button>
    <section ref={panel} id="hero-calc" className="hv-hero-calc" data-open={open} aria-labelledby="hero-calc-title" onKeyDown={e => { if (e.key === 'Escape') { setOpen(false); toggle.current?.focus(); } }}>
      <div className="hv-hero-calc-body">
      <h2 id="hero-calc-title" className="hv-sr-only">Carrying a balance</h2>
      <div className="hv-hero-calc-in">
        <Amount id="calc-balance" label="Balance" value={debt} min={100} max={25000} step={100} unit="$" onChange={setDebt}/>
        <Amount id="calc-apr" label="APR" value={apr} min={0} max={36} step={0.5} unit="%" onChange={setApr}/>
        <Amount id="calc-payment" label="Monthly payment" value={payment} min={25} max={2000} step={5} unit="$" onChange={setPayment}/>
      </div>
      <div className="hv-plans">{card(now)}{card(more)}</div>
      <p className="hv-calc-month">{firstMonth}</p>
      <p className="hv-calc-note">Estimate: interest added monthly at APR ÷ 12, with no new purchases, fees or rate changes.</p>
      {now.ok && <form className="hv-plan-form" noValidate onSubmit={e => {
        e.preventDefault();
        const email = e.currentTarget.elements.namedItem('email') as HTMLInputElement;
        setSent(email.checkValidity() ? 'sent' : 'invalid');
        if (!email.checkValidity()) email.focus();
      }}>
        <div className="hv-plan-row"><label className="hv-sr-only" htmlFor="plan-email">Email address</label><input id="plan-email" name="email" type="email" required autoComplete="email" placeholder="Email address" aria-invalid={sent === 'invalid'} aria-describedby="plan-status" onInput={() => { if (sent === 'invalid') setSent(null); }}/><button type="submit">Email me this plan</button></div>
        <p id="plan-status" role="status">{sent === 'sent' ? "Sending isn't open yet, so your address wasn't saved." : sent === 'invalid' ? 'Enter a full email address.' : ''}</p>
      </form>}
      </div>
    </section>
  </>;
}
