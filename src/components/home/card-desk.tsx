'use client';
import { useRef, useState } from 'react';
import { utilization, feeValue } from '../../lib/calculators';
export const money = (n: number) => '$' + Math.round(n).toLocaleString('en-US');
export function Slider({ label, value, min, max, step, onChange, percent = false }: { label: string; value: number; min: number; max: number; step: number; onChange: (v: number) => void; percent?: boolean }) {
  const formatted = percent ? value.toFixed(1) + '%' : money(value);
  return <label className="hv-slider"><span>{label}<span className="hv-mono">{formatted}</span></span><input type="range" min={min} max={max} step={step} value={value} aria-valuetext={formatted} onChange={e => onChange(Number(e.target.value))}/></label>;
}
// Carrying a balance lives in the hero (hero-calc.tsx), so the desk keeps the other two.
const tabs = ['Utilization', 'Annual fee'];
export function CardDesk() {
  const [tab, setTab] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const [balance, setBalance] = useState(1200), [limit, setLimit] = useState(5000), [early, setEarly] = useState(0);
  const [spend, setSpend] = useState(1800), [rate, setRate] = useState(1.5), [fee, setFee] = useState(95);
  const payFirst = Math.min(early, balance), pct = utilization(balance, limit), reported = utilization(balance - payFirst, limit), value = feeValue(spend, rate, fee);
  return <div className="hv-calculator">
    <div role="tablist" aria-label="Calculators">{tabs.map((label, i) => <button key={label} ref={el => { refs.current[i] = el; }} id={`desk-tab-${i}`} role="tab" aria-selected={tab === i} aria-controls={`desk-panel-${i}`} tabIndex={tab === i ? 0 : -1} onClick={() => setTab(i)} onKeyDown={e => {
      const next = e.key === 'ArrowRight' ? (i + 1) % tabs.length : e.key === 'ArrowLeft' ? (i + tabs.length - 1) % tabs.length : e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : null;
      if (next !== null) { e.preventDefault(); setTab(next); refs.current[next]?.focus(); }
    }}>{label}</button>)}</div>
    <div role="tabpanel" id="desk-panel-0" aria-labelledby="desk-tab-0" hidden={tab !== 0}>
      <div className="hv-util-result"><output>{reported.toFixed(1)}%</output><span>{payFirst ? `reported, down from ${pct.toFixed(1)}%` : 'of your limit in use'}</span></div><div className="hv-meter"><span className="hv-meter-now" style={{ width: `${Math.min(100, pct)}%` }}/><span style={{ width: `${Math.min(100, reported)}%` }}/></div>
      <Slider label="Balance" value={balance} min={0} max={15000} step={50} onChange={setBalance}/><Slider label="Credit limit" value={limit} min={500} max={30000} step={100} onChange={setLimit}/><Slider label="Paid before the statement closes" value={payFirst} min={0} max={balance} step={50} onChange={setEarly}/>
      <p className="hv-calc-note">Balance ÷ limit. Issuers usually report the statement balance, so a payment before the closing date lowers what’s reported.</p>
    </div>
    <div role="tabpanel" id="desk-panel-1" aria-labelledby="desk-tab-1" hidden={tab !== 1}>
      <div className="hv-results hv-fee-results"><div><span>Earned</span><output>{money(value.earned)}</output></div><div><span>Annual fee</span><output>{money(value.fee)}</output></div><div className={value.net >= 0 ? 'hv-positive' : 'hv-negative'}><span>Net</span><output>{value.net < 0 ? '−' : ''}{money(Math.abs(value.net))}</output></div></div>
      <Slider label="Monthly card spend" value={spend} min={100} max={8000} step={50} onChange={setSpend}/><Slider label="Average return" value={rate} min={0.5} max={5} step={0.25} onChange={setRate} percent/><Slider label="Annual fee" value={fee} min={0} max={700} step={5} onChange={setFee}/>
      <p className="hv-calc-note">{value.net >= 0 ? `At this spend the fee is covered with ${money(value.net)} to spare, before any interest you pay.` : `At this spend the fee costs ${money(-value.net)} more than you earn back.`}</p>
    </div>
  </div>;
}
