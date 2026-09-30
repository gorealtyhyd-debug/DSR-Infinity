'use client';
import { useState } from 'react';
import { PRICING, UNITS, floorRise } from '@/lib/data';
import { useEnquiry } from './EnquiryProvider';

const inr = (n: number) => '₹' + Math.round(n).toLocaleString('en-IN');
const cr = (n: number) => (n >= 1e7 ? '₹' + (n / 1e7).toFixed(2) + ' Cr' : '₹' + (n / 1e5).toFixed(2) + ' L');

export default function Pricing() {
  const [eu, setEu] = useState(0), [ef, setEf] = useState(0), [floor, setFloor] = useState(25);
  const { open } = useEnquiry();
  const u = UNITS[eu], v = u.v[Math.min(ef, u.v.length - 1)], size = v.sq, fr = floorRise(floor), plc = v.f === 'East' ? PRICING.eastPlc : 0;
  const rows = [
    { k: 'Base price', s: '@ ₹9,000 / sq.ft', v: size * PRICING.base },
    { k: 'Floor rise', s: `₹${fr} / sq.ft at floor ${floor}`, v: fr * size },
    { k: 'Preferential location', s: plc ? 'East facing · ₹150 / sq.ft' : 'Standard', v: plc * size },
    { k: 'Infrastructure', s: '@ ₹250 / sq.ft', v: PRICING.infra * size },
    { k: 'Car parking', s: 'One slot', v: PRICING.parking },
    { k: 'Legal & documentation', s: '', v: PRICING.legal },
    { k: 'Caution deposit', s: 'Refundable', v: PRICING.deposit },
  ];
  const total = rows.reduce((a, r) => a + r.v, 0);
  const pill = (on: boolean) => `pill normal-case tracking-normal ${on ? 'bg-foam text-merlot border-foam' : 'border-foam/40 text-foam hover:border-foam'}`;
  return (
    <section id="pricing" aria-labelledby="pricing-title" className="bg-merlot px-5 py-16 text-foam sm:px-10 lg:px-[72px] lg:py-28">
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div><p className="eyebrow text-latte">Pricing</p><h2 id="pricing-title" className="h-display mt-4 text-[clamp(34px,4vw,60px)]">Estimate your residence.</h2></div>
        <span className="text-[11px] uppercase tracking-[.2em] text-latte">Indicative · excludes GST &amp; registration</span>
      </div>
      <div className="mt-12 grid gap-5 lg:grid-cols-2">
        <div className="flex flex-col gap-6 border border-foam/30 bg-foam/5 p-7 lg:p-10">
          <fieldset className="flex flex-col gap-2.5"><legend className="mb-2.5 text-[10px] uppercase tracking-[.22em] text-latte">Typology</legend>
            <div className="flex flex-wrap gap-2">{UNITS.map((x, i) => <button key={x.id} onClick={() => { setEu(i); setEf(0); }} className={pill(i === eu)}>{x.id} · {x.bhk}</button>)}</div>
          </fieldset>
          <fieldset className="flex flex-col gap-2.5"><legend className="mb-2.5 text-[10px] uppercase tracking-[.22em] text-latte">Facing</legend>
            <div className="flex flex-wrap gap-2">{u.v.map((x, i) => <button key={i} onClick={() => setEf(i)} className={pill(i === ef)}>{u.id === 'A' ? `${x.f} · ${x.bhk}` : x.f}{x.f === 'East' ? ' +₹150' : ''}</button>)}</div>
          </fieldset>
          <label className="flex flex-col gap-3">
            <span className="flex items-baseline justify-between"><span className="text-[10px] uppercase tracking-[.22em] text-latte">Floor level</span><span className="text-[22px] font-light">Floor {floor}</span></span>
            <input type="range" min={1} max={49} value={floor} onChange={(e) => setFloor(+e.target.value)} className="w-full accent-latte" />
          </label>
          <div className="mt-auto flex flex-col gap-2 border-t border-foam/25 pt-6">
            <span className="text-[10px] uppercase tracking-[.22em] text-latte">Estimated investment · {size.toLocaleString('en-IN')} sq.ft</span>
            <output className="text-[clamp(44px,5vw,68px)] font-light leading-[.95]">{cr(total)}</output>
          </div>
        </div>
        <div className="flex flex-col gap-4 bg-foam p-7 text-merlot lg:p-10">
          <span className="text-[11px] uppercase tracking-[.28em] text-taupe">Cost breakdown</span>
          <dl className="border-t border-merlot/20">
            {rows.map((r) => <div key={r.k} className="flex justify-between gap-3.5 border-b border-merlot/10 py-3"><dt className="flex flex-col gap-0.5"><span className="text-[13px]">{r.k}</span><span className="text-[11px] text-taupe">{r.s}</span></dt><dd className="whitespace-nowrap text-[17px] font-light">{inr(r.v)}</dd></div>)}
          </dl>
          <button onClick={() => open(`Cost sheet · Unit ${u.id}`, u.id)} className="btn-dark mt-auto self-start">Request cost sheet</button>
        </div>
      </div>
    </section>
  );
}
