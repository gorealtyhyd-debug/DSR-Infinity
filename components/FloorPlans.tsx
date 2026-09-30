'use client';
import Image from 'next/image';
import { useState } from 'react';
import { UNITS } from '@/lib/data';
import { useEnquiry } from './EnquiryProvider';

export default function FloorPlans() {
  const [ui, setUi] = useState(4), [vi, setVi] = useState(0), [zoom, setZoom] = useState(false);
  const { open } = useEnquiry();
  const u = UNITS[ui], v = u.v[Math.min(vi, u.v.length - 1)];
  const alt = `DSR Infinity Unit ${u.id} ${v.bhk} ${v.f} facing floor plan — ${v.sq.toLocaleString('en-IN')} sq.ft`;
  const specs = [['Residence', 'Unit ' + u.id], ['Configuration', v.bhk], ['Saleable area', v.sq.toLocaleString('en-IN') + ' sq.ft'], ['Facing', v.f]];
  return (
    <section id="plans" aria-labelledby="plans-title" className="bg-foam px-5 py-16 sm:px-10 lg:px-[72px] lg:py-28">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="flex flex-col gap-4">
          <p className="eyebrow text-taupe">Floor plans</p>
          <h2 id="plans-title" className="h-display text-[clamp(38px,4.6vw,72px)] leading-none">Five typologies,<br /><em className="italic">fourteen</em> plans.</h2>
        </div>
        <p className="max-w-[34ch] text-sm leading-relaxed text-taupe">Select a residence, then its facing. Every drawing is the dimensioned plan from the sales kit.</p>
      </div>
      <div className="mt-12 grid items-start gap-8 lg:grid-cols-[minmax(250px,.8fr)_minmax(0,2.4fr)]">
        <div className="grid border-t border-merlot/25 sm:grid-cols-2 lg:grid-cols-1" role="tablist" aria-label="Unit types">
          {UNITS.map((x, i) => (
            <button key={x.id} role="tab" aria-selected={i === ui} onClick={() => { setUi(i); setVi(0); }} className={`grid grid-cols-[54px_1fr_18px] items-center gap-3.5 border-b border-merlot/15 px-4 py-5 text-left transition-colors ${i === ui ? 'bg-merlot text-foam' : 'hover:bg-sand'}`}>
              <span className="font-serif text-[46px] font-light leading-[.9]">{x.id}</span>
              <span className="flex flex-col gap-1"><span className="text-[10px] uppercase tracking-[.24em] opacity-80">{x.bhk}</span><span className="whitespace-nowrap text-[17px] font-light">{x.range}</span></span>
              <span className={i === ui ? '' : 'opacity-30'}>→</span>
            </button>
          ))}
        </div>
        <div className="flex flex-col border border-merlot/15 bg-white shadow-[0_40px_80px_-50px_rgba(52,13,26,.45)]">
          <div className="flex flex-wrap items-center justify-between gap-3.5 border-b border-merlot/10 px-5 py-4">
            <div className="flex max-w-full gap-1 overflow-x-auto rounded-full border border-merlot/20 p-1">
              {u.v.map((x, i) => (
                <button key={i} onClick={() => setVi(i)} className={`whitespace-nowrap rounded-full px-4 py-2 text-[10px] uppercase tracking-[.18em] transition-colors ${i === vi ? 'bg-merlot text-foam' : ''}`}>{u.id === 'A' ? `${x.f} · ${x.bhk}` : x.f}</button>
              ))}
            </div>
            <span className="text-[10px] uppercase tracking-[.26em] text-taupe">Plan {String(v.pg).padStart(2, '0')} of 14</span>
          </div>
          <button onClick={() => setZoom(true)} className="relative block aspect-[1905/1347] cursor-zoom-in bg-white p-3 sm:p-7" aria-label="Enlarge floor plan">
            <Image src={`/assets/images/plans/plan-${v.pg}.jpg`} alt={alt} fill sizes="(min-width:1024px) 70vw, 100vw" className="object-contain p-3 sm:p-7" />
          </button>
          <dl className="grid grid-cols-2 border-t border-merlot/10 bg-foam sm:grid-cols-4">
            {specs.map(([k, val]) => <div key={k} className="flex flex-col gap-1.5 border-r border-merlot/10 px-5 py-4"><dt className="text-[9px] uppercase tracking-[.26em] text-taupe">{k}</dt><dd className="font-serif text-[26px] leading-none">{val}</dd></div>)}
          </dl>
          <div className="flex flex-wrap items-center justify-between gap-3.5 border-t border-merlot/10 px-5 py-4">
            <span className="text-xs text-taupe">Click the plan to view full screen.</span>
            <div className="flex flex-wrap gap-2.5">
              <button onClick={() => setZoom(true)} className="btn border border-merlot/35 px-5 py-3 hover:border-merlot">Enlarge</button>
              <button onClick={() => open(`Unit ${u.id} · ${v.f} · cost sheet`, u.id)} className="btn-dark px-6 py-3">Get cost sheet</button>
            </div>
          </div>
        </div>
      </div>
      {zoom && (
        <div className="fixed inset-0 z-[80] flex cursor-zoom-out items-center justify-center bg-merlot-deep/80 p-4 backdrop-blur-sm" onClick={() => setZoom(false)}>
          <div className="relative aspect-[1905/1347] w-full max-w-[1400px] bg-white"><Image src={`/assets/images/plans/plan-${v.pg}.jpg`} alt={alt} fill sizes="100vw" className="object-contain p-3" /></div>
        </div>
      )}
    </section>
  );
}
