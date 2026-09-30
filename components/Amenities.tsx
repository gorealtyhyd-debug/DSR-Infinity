'use client';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { AMENITIES, FEATURED } from '@/lib/data';

export default function Amenities() {
  const [i, setI] = useState(0);
  useEffect(() => { const t = setInterval(() => setI((x) => (x + 1) % FEATURED.length), 5000); return () => clearInterval(t); }, []);
  const f = FEATURED[i];
  return (
    <section id="amenities" aria-labelledby="amenities-title" className="bg-merlot px-5 py-16 text-foam sm:px-10 lg:px-[72px] lg:py-28">
      <p className="text-[10px] uppercase tracking-eyebrow text-latte">Amenities</p>
      <div className="mt-3.5 flex flex-wrap items-end justify-between gap-4">
        <h2 id="amenities-title" className="h-display text-[clamp(38px,4.6vw,68px)]">A clubhouse life, <em className="italic">inside the gates</em></h2>
        <span className="text-[11px] tracking-[.2em] text-foam/75"><span className="text-foam">0{i + 1}</span> / 0{FEATURED.length}</span>
      </div>
      <div className="relative mt-8 aspect-[2.05/1] min-h-[420px] overflow-hidden bg-merlot-deep">
        {FEATURED.map((x, k) => (
          <Image key={k} src={x.img} alt={`${x.name} at DSR Infinity Kondapur`} fill sizes="100vw" className="object-cover transition-opacity duration-1000" style={{ objectPosition: x.pos, opacity: k === i ? 1 : 0 }} />
        ))}
        <div className="absolute inset-0 bg-gradient-to-t from-merlot-deep/90 via-merlot-deep/25 to-transparent" />
        <button onClick={() => setI((i + FEATURED.length - 1) % FEATURED.length)} aria-label="Previous amenity" className="absolute left-5 top-1/2 h-11 w-11 -translate-y-1/2 rounded-full border border-foam/60 bg-merlot-deep/45 hover:bg-foam hover:text-merlot">←</button>
        <button onClick={() => setI((i + 1) % FEATURED.length)} aria-label="Next amenity" className="absolute right-5 top-1/2 h-11 w-11 -translate-y-1/2 rounded-full border border-foam/60 bg-merlot-deep/45 hover:bg-foam hover:text-merlot">→</button>
        <div className="absolute bottom-6 left-6 right-6 flex max-w-[560px] flex-col items-start gap-3 lg:bottom-11 lg:left-10">
          <span className="whitespace-nowrap border border-foam/60 px-3 py-2 text-[9px] uppercase tracking-[.24em]">{f.tag}</span>
          <h3 className="font-serif text-[clamp(34px,4vw,58px)] font-light leading-none">{f.name}</h3>
          <p className="text-sm leading-relaxed text-foam/90">{f.body}</p>
        </div>
      </div>
      <div className="mt-5 flex flex-wrap gap-2.5">
        {FEATURED.map((x, k) => (
          <button key={k} onClick={() => setI(k)} aria-label={x.name} className={`relative h-[60px] w-24 overflow-hidden border transition ${k === i ? 'border-foam opacity-100' : 'border-foam/20 opacity-55'}`}>
            <Image src={x.img} alt="" fill sizes="96px" className="object-cover" style={{ objectPosition: x.pos }} />
          </button>
        ))}
      </div>
      <ul className="mt-10 flex flex-wrap gap-2.5" aria-label="All amenities">
        {AMENITIES.map((a) => <li key={a} className="whitespace-nowrap rounded-full border border-foam/30 px-4 py-2.5 text-[11px] tracking-wide">{a}</li>)}
      </ul>
    </section>
  );
}
