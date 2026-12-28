import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const LINKS = [
  {
    href: '/',
    eyebrow: 'Overview',
    title: 'DSR Infinity Kondapur Home',
    desc: '11-acre masterplan, 5 sky towers up to G+49 floors, TS RERA P02400011218, and highlights.',
  },
  {
    href: '/floor-plans/',
    eyebrow: 'Design Plan',
    title: '3, 3.5 & 4 BHK Floor Plans',
    desc: 'Explore all 14 dimensioned Vastu layouts from 1,880 to 3,060 sq.ft. across Units A to E.',
  },
  {
    href: '/amenities/',
    eyebrow: 'Five Elements',
    title: '70,000 Sq.Ft. Clubhouse & Amenities',
    desc: 'Earth, Water, Fire, Space & Air wellness wings plus 25+ indoor and outdoor amenities.',
  },
  {
    href: '/location/',
    eyebrow: 'Connectivity',
    title: 'Narne Estates Road Location Map',
    desc: 'Minutes to KIMS, GSM Mall, HITEC City, ORR, Financial District, and CHIREC.',
  },
  {
    href: '/pricing/',
    eyebrow: 'Cost Sheet',
    title: 'Price List & Payment Estimator',
    desc: 'Starting ₹1.55 Cr onwards + PLC, floor-rise calculator, CLP milestones & approved banks.',
  },
  {
    href: '/guide/',
    eyebrow: 'Buyer Guides',
    title: 'Price, EMI, RERA & Kondapur Guide',
    desc: 'Interactive EMI calculator, TS RERA P02400011218 due-diligence checklist & locality insights.',
  },
  {
    href: '/faqs/',
    eyebrow: 'Buyer Q&A',
    title: 'Complete Project FAQs',
    desc: 'Verified answers on TS RERA P02400011218, 5 towers, Atom Design, parking & statutory costs.',
  },
];

export default function ExploreNext({ current }: { current: string }) {
  const items = LINKS.filter((l) => l.href !== current);

  return (
    <section
      aria-label="Explore DSR Infinity Kondapur pages"
      className="w-full max-w-full border-t border-merlot/15 bg-foam px-4 py-12 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 lg:py-16"
    >
      <div className="flex flex-col gap-6 sm:gap-8">
        <div>
          <p className="eyebrow text-taupe">Continue Exploring</p>
          <h2 className="h-display mt-2 text-[clamp(24px,3.2vw,42px)] text-merlot">
            More about DSR Infinity Kondapur
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group flex flex-col justify-between gap-3 border border-merlot/20 bg-white p-5 transition-all hover:border-merlot hover:shadow-md rounded-[2px]"
            >
              <div className="flex flex-col gap-1.5">
                <span className="text-[10px] uppercase tracking-[.22em] text-taupe font-medium">
                  {item.eyebrow}
                </span>
                <h3 className="font-serif text-xl font-light leading-snug text-merlot group-hover:text-merlot-deep">
                  {item.title}
                </h3>
                <p className="text-xs leading-relaxed text-taupe">{item.desc}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[.16em] text-merlot font-medium pt-2 border-t border-merlot/10">
                <span>Explore</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
