import Link from 'next/link';
import { SITE } from '@/lib/site';
import { NAV } from '@/lib/data';

export default function Footer() {
  return (
    <footer className="w-full max-w-full overflow-hidden border-t border-merlot/15 bg-foam px-4 pb-24 sm:pb-12 pt-10 sm:px-8 lg:px-12 xl:px-16 2xl:px-20">
      <div className="w-full flex flex-col gap-6 sm:gap-7">
        <div className="grid items-start gap-6 sm:gap-8 md:grid-cols-2">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center bg-merlot pb-0.5 font-serif text-lg leading-none text-latte shadow-sm">
                ∞
              </span>
              <span className="font-serif text-2xl sm:text-3xl uppercase leading-none tracking-[.14em] text-merlot">
                DSR Infinity
              </span>
            </div>
            <span className="text-[10px] sm:text-[11px] uppercase tracking-[.2em] text-merlot/80 font-medium mt-1">
              Infinity by DSR Infra · Kondapur, West Hyderabad
            </span>
            <span className="text-[10px] sm:text-[11px] uppercase tracking-[.2em] text-taupe">
              {SITE.address.street}, {SITE.address.locality}, {SITE.address.city} {SITE.address.postalCode}
            </span>
            <span className="text-[10px] sm:text-[11px] uppercase tracking-[.18em] text-merlot font-medium mt-0.5">
              TS RERA No.:{' '}
              <a
                href={SITE.reraUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:text-merlot-deep"
              >
                {SITE.reraNumber}
              </a>
            </span>
          </div>

          <p className="max-w-[56ch] text-xs sm:text-[13px] leading-relaxed text-taupe md:ml-auto">
            TS RERA Registration No.: <strong className="font-medium text-merlot">{SITE.reraNumber}</strong> (verify at{' '}
            <a
              href={SITE.reraUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-merlot"
            >
              rera.telangana.gov.in
            </a>
            ). This website is meant solely for informational purposes and presents official project collaterals for DSR Infinity Kondapur (Infinity by DSR Infra) through an authorised marketing channel partner. Images, floor plans, and amenities are artistic impressions and subject to technical refinements per Telangana RERA regulations.
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-merlot/15 pt-4 text-[10px] sm:text-[11px] uppercase tracking-[.16em] text-taupe">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="hover:text-merlot transition-colors">
              {n.label}
            </Link>
          ))}
          <a
            href={SITE.gbpUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-merlot transition-colors"
          >
            Google Business Profile
          </a>
        </nav>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-merlot/15 pt-5 text-[10px] sm:text-[11px] uppercase tracking-[.16em] text-taupe">
          <span>© {new Date().getFullYear()} DSR Infinity Kondapur · Infinity by DSR Infra · All Rights Reserved</span>
          <span>TS RERA: {SITE.reraNumber} · Kondapur, Hyderabad 500084</span>
        </div>
      </div>
    </footer>
  );
}
