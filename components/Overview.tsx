import Image from 'next/image';
import { FACTS, HIGHLIGHTS } from '@/lib/data';
import EnquireButton from './EnquireButton';

export default function Overview() {
  const words = ['Earth', 'Water', 'Fire', 'Space', 'Air', '2.5 · 3 · 3.5 · 4 BHK', 'Possession Dec 2031'];
  return (
    <>
      <div aria-hidden className="overflow-hidden whitespace-nowrap bg-merlot py-4 text-foam">
        <div className="inline-flex animate-marquee gap-12 text-[11px] uppercase tracking-[.3em]">
          {[...words, ...words].map((w, i) => <span key={i} className="flex gap-12">{w}<span>·</span></span>)}
        </div>
      </div>
      <section id="overview" aria-labelledby="overview-title" className="flex flex-col gap-12 px-5 py-16 sm:px-10 lg:px-[72px] lg:py-28">
        <div className="grid items-end gap-8 lg:grid-cols-2">
          <h2 id="overview-title" className="h-display text-[clamp(38px,5vw,76px)]">A masterplan built<br />like a <em className="italic">wellness</em> instrument.</h2>
          <p className="max-w-[46ch] text-[clamp(15px,1.15vw,18px)] leading-relaxed text-taupe">DSR Infinity is a new-launch gated community by DSR Group on Narne Estates Road, Kondapur. Every architectural detail traces back to one of five elemental wings; the ground and first floors hold a 70,000 sq.ft. amenity sanctuary rising into G+49 sky towers.</p>
        </div>
        <ul className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {HIGHLIGHTS.map((h) => (
            <li key={h.title} className="flex flex-col gap-3 border-t border-merlot/30 pt-5">
              <span className="block h-[7px] w-[7px] rounded-full bg-merlot" />
              <h3 className="font-serif text-[clamp(26px,2.4vw,34px)] leading-tight">{h.title}</h3>
              <p className="max-w-[34ch] text-sm leading-relaxed text-taupe">{h.body}</p>
            </li>
          ))}
        </ul>
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div className="relative flex min-h-[320px] items-end overflow-hidden">
            <Image src="/assets/images/clubhouse.jpg" alt="70,000 sq.ft. double-height Five Elements clubhouse at DSR Infinity" fill sizes="(min-width:1024px) 60vw, 100vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-merlot-deep/85 to-merlot-deep/5" />
            <div className="relative flex w-full flex-wrap items-end justify-between gap-5 p-6 lg:p-10">
              <div className="flex max-w-[46ch] flex-col gap-2">
                <span className="eyebrow text-latte">The clubhouse</span>
                <span className="font-serif text-[clamp(26px,2.6vw,40px)] leading-tight text-foam">70,000 sq.ft. of double-height wellness at the heart of the site.</span>
              </div>
              <EnquireButton className="btn-ghost-light" context="Brochure request">Request the brochure</EnquireButton>
            </div>
          </div>
          <div>
            <h3 className="eyebrow mb-4 text-taupe">Project at a glance</h3>
            <dl className="border-t border-merlot/30">
              {FACTS.map((f) => (
                <div key={f.k} className="grid grid-cols-[140px_1fr] gap-4 border-b border-merlot/15 py-3 text-sm">
                  <dt className="text-[11px] uppercase tracking-[.14em] text-taupe">{f.k}</dt><dd>{f.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
    </>
  );
}
