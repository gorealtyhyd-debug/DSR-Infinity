import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { UNITS, WINGS, LOCATION } from '@/lib/data';
import EnquireButton from './EnquireButton';

const PILLARS = [
  {
    href: '/floor-plans/',
    eyebrow: '14 Dimensioned Vastu Layouts',
    title: '3, 3.5 & 4 BHK Floor Plans',
    metric: '1,880 – 3,060 sq.ft.',
    body: 'Compare all five residence series (Units A–E) across East, West, and North orientations with full-screen interactive blueprints.',
    cta: 'Explore DSR Infinity Floor Plans',
    image: '/assets/images/dsr-infinity-kondapur-3BHK-Apartments-living.webp',
    alt: 'DSR Infinity Kondapur 3, 3.5 and 4 BHK apartment interiors',
  },
  {
    href: '/amenities/',
    eyebrow: 'Pancha Bhoota Wellness',
    title: '70,000 Sq.Ft. Five Elements Clubhouse',
    metric: '5 Wings · 25+ Amenities',
    body: 'Experience Earth, Water, Fire, Space, and Air wings — infinity pool, hydrotherapy pool, cryo chambers, star lounge, and sky yoga decks.',
    cta: 'Discover Five Elements Amenities',
    image: '/assets/images/dsr-infinity-kondapur-3BHK-Apartments-clubhouse.webp',
    alt: '70,000 sq.ft. Five Elements Clubhouse at DSR Infinity Kondapur',
  },
  {
    href: '/location/',
    eyebrow: 'Narne Estates Road · Kondapur',
    title: 'West Hyderabad Connectivity',
    metric: '10 Mins to HITEC City',
    body: 'Minutes from KIMS Hospitals (5m), GSM Mall (6m), Lingampalli Station (7m), CHIREC & UoH (8m), ORR (10m), and Financial District (15m).',
    cta: 'View Kondapur Location & Map',
    image: '/assets/images/dsr-infinity-kondapur-3BHK-Apartments-exterior.webp',
    alt: 'DSR Infinity Kondapur sky towers on Narne Estates Road',
  },
];

export default function HomeHub() {
  return (
    <>
      {/* Configurations & Pricing Summary Band */}
      <section
        id="configurations"
        aria-labelledby="configurations-title"
        className="w-full max-w-full border-t border-merlot/15 bg-white px-4 py-12 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 lg:py-20"
      >
        <div className="flex flex-col gap-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <p className="eyebrow text-taupe">Residences &amp; Configurations</p>
              <h2
                id="configurations-title"
                className="h-display mt-2 text-[clamp(28px,4vw,56px)] text-merlot"
              >
                3, 3.5 &amp; 4 BHK Apartments <em className="italic">in Kondapur</em>
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/floor-plans/"
                className="btn-dark text-xs px-5 py-2.5"
              >
                View All 14 Floor Plans
              </Link>
              <Link
                href="/pricing/"
                className="btn border border-merlot/30 text-merlot hover:bg-merlot hover:text-foam text-xs px-5 py-2.5"
              >
                Open Cost Sheet Estimator
              </Link>
            </div>
          </div>

          {/* High-Level Crawlable Configurations Table */}
          <div className="overflow-x-auto border border-merlot/20 bg-foam/30 rounded-[2px]">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <caption className="sr-only">
                DSR Infinity Kondapur Unit Configurations, Sizes and Pricing Summary
              </caption>
              <thead>
                <tr className="border-b border-merlot/20 bg-sand text-[10px] uppercase tracking-[.2em] text-taupe">
                  <th scope="col" className="px-4 py-3.5 font-medium">Unit Series</th>
                  <th scope="col" className="px-4 py-3.5 font-medium">Configuration</th>
                  <th scope="col" className="px-4 py-3.5 font-medium">Saleable Area</th>
                  <th scope="col" className="px-4 py-3.5 font-medium">Vastu Facings</th>
                  <th scope="col" className="px-4 py-3.5 font-medium text-right">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-merlot/15 bg-white text-merlot">
                {UNITS.map((unit) => {
                  const uniqueFacings = Array.from(new Set(unit.v.map((item) => item.f))).join(', ');
                  const exactSizes = Array.from(new Set(unit.v.map((item) => item.sq)))
                    .map((s) => `${s.toLocaleString('en-IN')} sq.ft`)
                    .join(' / ');
                  return (
                    <tr key={unit.id} className="hover:bg-foam/60 transition-colors">
                      <th scope="row" className="px-4 py-3.5 font-serif text-base font-normal whitespace-nowrap">
                        Unit {unit.id}
                      </th>
                      <td className="px-4 py-3.5 whitespace-nowrap">{unit.bhk}</td>
                      <td className="px-4 py-3.5 tabular-nums whitespace-nowrap font-medium">{exactSizes}</td>
                      <td className="px-4 py-3.5 text-taupe">{uniqueFacings}</td>
                      <td className="px-4 py-3.5 text-right whitespace-nowrap">
                        <Link
                          href="/floor-plans/"
                          className="text-[11px] uppercase tracking-[.16em] text-merlot underline underline-offset-4 hover:text-merlot-deep font-medium"
                        >
                          Floor Plan →
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Pricing Callout Strip */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-merlot p-6 sm:p-8 text-foam rounded-[2px] shadow-md">
            <div className="flex flex-col gap-1">
              <span className="eyebrow text-latte">DSR Infinity Kondapur Pricing · TS RERA P02400011218</span>
              <h3 className="font-serif text-2xl sm:text-3xl font-light">
                Starting ₹1.55 Cr onwards + PLC · Base Rate ₹9,000 / sq.ft.
              </h3>
              <p className="text-xs sm:text-sm text-foam/80">
                Pre-approved by SBI, HDFC, ICICI, Axis, Kotak &amp; Bank of Baroda · Construction-linked payment plan · 0% brokerage.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row flex-wrap gap-3 shrink-0">
              <Link
                href="/pricing/"
                className="btn-light text-xs px-5 py-3 justify-center"
              >
                Calculate Cost Sheet
              </Link>
              <Link
                href="/guide/"
                className="btn-ghost-light text-xs px-5 py-3 justify-center"
              >
                EMI &amp; Buyer Guide
              </Link>
              <EnquireButton
                context="Home Pricing Strip"
                className="btn-ghost-light text-xs px-5 py-3 justify-center"
              >
                Request Brochure
              </EnquireButton>
            </div>
          </div>
        </div>
      </section>

      {/* Dedicated Sub-Page Exploration Showcase */}
      <section
        aria-labelledby="explore-pillars-title"
        className="w-full max-w-full bg-merlot px-4 py-12 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 lg:py-20 text-foam"
      >
        <div className="flex flex-col gap-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <p className="eyebrow text-latte">Explore Infinity by DSR Infra</p>
              <h2
                id="explore-pillars-title"
                className="h-display mt-2 text-[clamp(28px,4vw,56px)]"
              >
                Every Dimension of <em className="italic text-latte">DSR Infinity</em>
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-foam/80 max-w-[44ch]">
              Dive deeper into dimensioned Vastu floor plans, the five elemental clubhouse wings ({WINGS.map((w) => w.label).join(', ')}), and Kondapur&apos;s prime connectivity ({LOCATION[0].k}: {LOCATION[0].v}).
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {PILLARS.map((card) => (
              <Link
                key={card.href}
                href={card.href}
                className="group relative flex min-h-[340px] sm:min-h-[380px] flex-col justify-end overflow-hidden border border-foam/20 bg-merlot-deep p-6 shadow-xl rounded-[2px]"
              >
                <Image
                  src={card.image}
                  alt={card.alt}
                  fill
                  sizes="(min-width: 1024px) 33vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-75"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-merlot-deep via-merlot-deep/75 to-merlot-deep/20" />
                <div className="relative z-10 flex flex-col gap-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] uppercase tracking-[.22em] text-latte font-medium">
                      {card.eyebrow}
                    </span>
                    <span className="text-[10px] uppercase tracking-[.16em] text-foam/80 border border-foam/30 px-2 py-0.5">
                      {card.metric}
                    </span>
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-light leading-tight text-foam">
                    {card.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-foam/85">{card.body}</p>
                  <span className="mt-2 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[.18em] text-latte font-medium group-hover:text-foam transition-colors">
                    <span>{card.cta}</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
