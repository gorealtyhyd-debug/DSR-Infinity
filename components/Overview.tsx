import Image from 'next/image';
import { FACTS, HIGHLIGHTS } from '@/lib/data';
import EnquireButton from './EnquireButton';

export default function Overview() {
  const words = ['Earth', 'Water', 'Fire', 'Space', 'Air', '3 · 3.5 · 4 BHK', 'TS RERA: P02400011218', 'Possession Dec 2031'];
  return (
    <>
      <div aria-hidden className="w-full max-w-full overflow-hidden whitespace-nowrap bg-merlot py-3 sm:py-3.5 text-foam">
        <div className="inline-flex animate-marquee gap-6 sm:gap-12 text-[10px] sm:text-[11px] uppercase tracking-[.24em] sm:tracking-[.3em]">
          {[...words, ...words, ...words].map((w, i) => (
            <span key={i} className="flex items-center gap-6 sm:gap-12">
              <span>{w}</span>
              <span className="opacity-40">·</span>
            </span>
          ))}
        </div>
      </div>

      <section
        id="overview"
        aria-labelledby="overview-title"
        className="w-full max-w-full flex flex-col gap-10 sm:gap-14 px-4 py-12 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 lg:py-24"
      >
        <div className="grid items-end gap-6 sm:gap-8 lg:grid-cols-2">
          <h2
            id="overview-title"
            className="h-display text-[clamp(28px,4.5vw,70px)] leading-[1.04]"
          >
            DSR Infinity Kondapur:<br />a <em className="italic">wellness</em> masterplan.
          </h2>
          <p className="max-w-[56ch] text-[clamp(14px,1.15vw,18px)] leading-relaxed text-taupe">
            DSR Infinity Kondapur (Infinity by DSR Infra) is a new-launch luxury gated community by DSR Infra &amp; DSR Group on Narne Estates Road, Kondapur. Every architectural detail traces back to one of five elemental wings; the ground and first floors hold a 70,000 sq.ft. amenity sanctuary rising into G+49 sky towers.
          </p>
        </div>

        {/* Highlights Grid */}
        <ul className="grid gap-6 sm:gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {HIGHLIGHTS.map((h) => (
            <li
              key={h.title}
              className="flex flex-col gap-2 sm:gap-3 border-t border-merlot/25 pt-4 sm:pt-5"
            >
              <span className="block h-1.5 w-1.5 rounded-full bg-merlot" />
              <h3 className="font-serif text-[clamp(20px,2vw,30px)] leading-tight text-merlot">
                {h.title}
              </h3>
              <p className="max-w-[42ch] text-xs sm:text-sm leading-relaxed text-taupe">
                {h.body}
              </p>
            </li>
          ))}
        </ul>

        {/* Clubhouse Feature & Quick Facts */}
        <div className="grid gap-8 sm:gap-10 lg:grid-cols-[1.3fr_1fr]">
          <div className="relative flex min-h-[300px] sm:min-h-[400px] items-end overflow-hidden shadow-lg rounded-sm">
            <Image
              src="/assets/images/dsr-infinity-kondapur-3BHK-Apartments-clubhouse.webp"
              alt="70,000 sq.ft. double-height Five Elements clubhouse at DSR Infinity Kondapur — Infinity by DSR Infra"
              fill
              sizes="(min-width:1024px) 60vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-merlot-deep/90 via-merlot-deep/40 to-transparent" />
            <div className="relative flex w-full flex-col sm:flex-row sm:items-end justify-between gap-4 p-4 sm:p-8 lg:p-10">
              <div className="flex max-w-[54ch] flex-col gap-1">
                <span className="eyebrow text-latte">The clubhouse</span>
                <span className="font-serif text-[clamp(20px,2.2vw,36px)] leading-tight text-foam">
                  70,000 sq.ft. of double-height wellness at the heart of the site.
                </span>
              </div>
              <EnquireButton
                className="btn-ghost-light w-full sm:w-auto px-5 py-2.5 text-xs shrink-0"
                context="Brochure request"
              >
                Request brochure
              </EnquireButton>
            </div>
          </div>

          <div>
            <h3 className="eyebrow mb-3 sm:mb-4 text-taupe">Project at a glance</h3>
            <dl className="border-t border-merlot/25">
              {FACTS.map((f) => (
                <div
                  key={f.k}
                  className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-0.5 sm:gap-4 border-b border-merlot/15 py-2.5 sm:py-3 text-xs sm:text-sm"
                >
                  <dt className="text-[10px] sm:text-[11px] uppercase tracking-[.14em] text-taupe shrink-0">
                    {f.k}
                  </dt>
                  <dd className="font-normal text-merlot text-left sm:text-right">
                    {f.v}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
    </>
  );
}
