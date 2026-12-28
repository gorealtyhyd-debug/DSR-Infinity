import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { NAV } from '@/lib/data';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: { absolute: 'Page Not Found | DSR Infinity Kondapur' },
  description:
    'The page you are looking for has moved. Explore DSR Infinity Kondapur floor plans, amenities, location, pricing, buyer guides, and FAQs.',
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="w-full max-w-full bg-foam px-4 py-20 sm:px-8 lg:px-12 xl:px-16 2xl:px-20">
        <div className="mx-auto max-w-[760px] border border-merlot/20 bg-white p-8 sm:p-12 rounded-[2px] shadow-sm">
          <p className="eyebrow text-taupe">Error 404 · Page Not Found</p>
          <h1 className="h-display mt-3 text-[clamp(30px,4vw,52px)] text-merlot leading-tight">
            We couldn&apos;t find that page.
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-taupe">
            The link may be outdated or moved. Use the official DSR Infinity Kondapur directory below to explore our 3, 3.5 &amp; 4 BHK floor plans, pricing, buyer guides, and RERA P02400011218 details.
          </p>

          <nav aria-label="Recovery navigation" className="mt-8 grid gap-3 sm:grid-cols-2">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group flex items-center justify-between border border-merlot/20 bg-foam/70 px-4 py-3 text-xs uppercase tracking-[.16em] text-merlot font-medium hover:border-merlot hover:bg-merlot hover:text-foam transition-colors rounded-[2px]"
              >
                <span>{item.label}</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            ))}
          </nav>
        </div>
      </main>
      <Footer />
    </>
  );
}
