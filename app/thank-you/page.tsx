import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  CheckCircle2,
  Phone,
  MessageCircle,
  Download,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  Building2,
  Compass,
  FileCheck,
  ShieldCheck,
} from 'lucide-react';
import ThankYouTracker from './ThankYouTracker';
import Footer from '@/components/Footer';
import {
  META_PIXEL_LEAD_INLINE_SCRIPT,
  META_PIXEL_NOSCRIPT_LEAD_SRC,
} from '@/lib/metaPixel';

import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Thank You',
  description:
    'Thank you for enquiring about DSR Infinity Kondapur (TS RERA P02400011218). Our sales desk will share the brochure, floor plans & cost sheet shortly.',
  alternates: {
    canonical: `${SITE.url}/thank-you/`,
  },
  robots: {
    index: false,
    follow: true,
  },
};

const marqueeWords = [
  'Earth',
  'Water',
  'Fire',
  'Space',
  'Air',
  '3 · 3.5 · 4 BHK',
  'TS RERA: P02400011218',
  'Priority Desk Active',
  'Direct Builder Pricing',
  'Target Dec 2031',
];

export default function ThankYouPage() {
  return (
    <div className="min-h-screen bg-foam text-merlot flex flex-col justify-between selection:bg-merlot selection:text-foam w-full max-w-full overflow-x-hidden">
      <script
        id="meta-pixel-lead"
        dangerouslySetInnerHTML={{ __html: META_PIXEL_LEAD_INLINE_SCRIPT }}
      />
      <noscript
        dangerouslySetInnerHTML={{
          __html: `<img height="1" width="1" style="display:none" src="${META_PIXEL_NOSCRIPT_LEAD_SRC}" alt="" />`,
        }}
      />
      <ThankYouTracker />

      {/* Top Luxury Navigation Header (Identical Brand Zone as Homepage) */}
      <header className="fixed top-0 inset-x-0 z-50 w-full border-b border-merlot/15 bg-foam/95 px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 py-2.5 sm:py-3.5 backdrop-blur-md shadow-[0_2px_16px_rgba(52,13,26,0.06)]">
        <div className="flex w-full items-center justify-between gap-4">
          <Link
            href="/"
            className="flex items-center gap-2 sm:gap-3 shrink-0 min-w-0 group"
            aria-label="DSR Infinity home"
          >
            <span className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center bg-merlot pb-0.5 font-serif text-xl sm:text-2xl leading-none text-latte shadow-sm group-hover:bg-[#20050e] transition-colors">
              ∞
            </span>
            <div className="flex flex-col">
              <span className="font-serif text-xl sm:text-2xl uppercase leading-none tracking-[.14em] text-merlot">
                DSR Infinity
              </span>
              <span className="text-[9px] sm:text-[10px] uppercase tracking-[.22em] text-taupe font-medium mt-0.5">
                Kondapur · Hyderabad
              </span>
            </div>
          </Link>

          <div className="flex items-center gap-3 sm:gap-4">
            <a
              href="tel:+919876543210"
              className="hidden md:inline-flex items-center gap-2 text-xs uppercase tracking-[.16em] text-merlot hover:text-merlot/70 transition-colors font-medium"
            >
              <Phone className="h-3.5 w-3.5 text-latte" />
              <span>+91 98765 43210</span>
            </a>

            <Link
              href="/"
              className="btn-dark text-xs py-2 px-4 sm:px-5 flex items-center gap-1.5"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Home</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section with Dusk Photography & Merlot Overlay */}
      <section className="relative flex min-h-[460px] sm:min-h-[520px] items-end w-full overflow-hidden pt-24 sm:pt-28">
        <Image
          src="/assets/images/dsr-infinity-kondapur-3BHK-Apartments-exterior.webp"
          alt="DSR Infinity Sky Towers at dusk on Narne Estates Road, Kondapur"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[50%_35%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-merlot-deep/98 via-merlot-deep/80 to-merlot-deep/45" />

        <div className="relative flex w-full animate-rise flex-col gap-4 sm:gap-6 px-4 py-12 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 text-foam">
          <p className="flex flex-wrap items-center gap-2 sm:gap-3 text-[10px] sm:text-[11px] uppercase tracking-eyebrow text-foam/90">
            <span className="hidden sm:block h-px w-[36px] bg-foam/80" />
            <span>Kondapur, Hyderabad</span>
            <span aria-hidden="true">·</span>
            <span className="text-latte font-medium">Official Priority Registration</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#A2E9B8]">Enquiry Confirmed</span>
          </p>

          <h1 className="h-display text-[clamp(32px,5.5vw,78px)] leading-[1.0] text-wrap:balance">
            Your journey to <br />
            <em className="italic font-light text-latte">infinite luxury</em> begins.
          </h1>

          <p className="max-w-[56ch] text-[clamp(14px,1.2vw,18px)] leading-relaxed text-foam/90">
            Thank you for registering your interest in <strong>DSR Infinity</strong> by DSR Infra. Your priority enquiry has been successfully logged with our sales desk.
          </p>
        </div>
      </section>

      {/* Signature Moving Marquee Ticker */}
      <div
        aria-hidden
        className="w-full overflow-hidden whitespace-nowrap bg-merlot py-3 sm:py-3.5 text-foam border-y border-white/10"
      >
        <div className="inline-flex animate-marquee gap-6 sm:gap-12 text-[10px] sm:text-[11px] uppercase tracking-[.24em] sm:tracking-[.3em]">
          {[...marqueeWords, ...marqueeWords, ...marqueeWords].map((w, i) => (
            <span key={i} className="flex items-center gap-6 sm:gap-12">
              <span>{w}</span>
              <span className="opacity-40 text-latte">·</span>
            </span>
          ))}
        </div>
      </div>

      {/* Main Confirmation Content & Action Hub */}
      <main className="w-full flex flex-col gap-12 sm:gap-16 px-4 py-12 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 lg:py-20">
        {/* Core Confirmation Card */}
        <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr] bg-white border border-merlot/15 p-6 sm:p-10 lg:p-12 shadow-xl rounded-sm">
          {/* Left Column: What Happens Next */}
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-merlot text-latte">
                <CheckCircle2 className="h-6 w-6 stroke-[2]" />
              </span>
              <div className="flex flex-col">
                <span className="text-[10px] sm:text-[11px] uppercase tracking-[.22em] text-taupe font-medium">
                  Status: Priority Confirmed
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl text-merlot leading-tight">
                  What Happens Next?
                </h2>
              </div>
            </div>

            <p className="text-sm sm:text-base leading-relaxed text-taupe">
              Our dedicated senior property consultant is reviewing your requirement and will contact you directly to share authentic developer documents and schedule your private walkthrough.
            </p>

            {/* 3 Step Process */}
            <div className="grid gap-4 border-t border-merlot/10 pt-4">
              <div className="flex items-start gap-3.5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-sand text-merlot font-serif text-sm font-semibold">
                  1
                </span>
                <div>
                  <h3 className="font-serif text-lg text-merlot leading-tight">
                    Instant Digital Collateral Dispatch
                  </h3>
                  <p className="text-xs sm:text-sm text-taupe mt-0.5 leading-relaxed">
                    Official architectural brochure, dimensioned unit layouts, and the master plan are prepared for your review.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-sand text-merlot font-serif text-sm font-semibold">
                  2
                </span>
                <div>
                  <h3 className="font-serif text-lg text-merlot leading-tight">
                    Live Unit Inventory &amp; Exclusive Cost Sheet
                  </h3>
                  <p className="text-xs sm:text-sm text-taupe mt-0.5 leading-relaxed">
                    Access floor rise schedules, payment milestone structures, and preferred orientation options.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-sand text-merlot font-serif text-sm font-semibold">
                  3
                </span>
                <div>
                  <h3 className="font-serif text-lg text-merlot leading-tight">
                    VIP Site Visit &amp; Experience Centre Tour
                  </h3>
                  <p className="text-xs sm:text-sm text-taupe mt-0.5 leading-relaxed">
                    Complimentary guided site visit on Narne Estates Road, Kondapur with dedicated parking and model suite preview.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Quick Action Box */}
          <div className="flex flex-col justify-between bg-sand/60 border border-merlot/10 p-6 sm:p-8 rounded-sm">
            <div className="flex flex-col gap-4">
              <span className="eyebrow text-merlot font-medium">Instant Concierge</span>
              <h2 className="font-serif text-2xl sm:text-3xl text-merlot leading-tight font-light">
                Need immediate information?
              </h2>
              <p className="text-xs sm:text-sm text-taupe leading-relaxed">
                Connect directly with our sales team without waiting for a callback.
              </p>

              <div className="flex flex-col gap-3 mt-2">
                <a
                  href="https://wa.me/919876543210?text=Hello%20DSR%20Infinity%20Team%2C%20I%20have%20submitted%20an%20enquiry%20on%20your%20website.%20Please%20share%20the%20cost%20sheet%20and%20floor%20plans."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2.5 rounded-xs bg-[#25D366] hover:bg-[#20ba59] text-white py-3.5 px-6 text-xs uppercase tracking-[0.16em] font-medium transition-all shadow-md active:scale-[0.99]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Chat on WhatsApp</span>
                </a>

                <a
                  href="tel:+919876543210"
                  className="btn-dark text-xs py-3.5 px-6 flex items-center justify-center gap-2 rounded-xs"
                >
                  <Phone className="h-4 w-4" />
                  <span>Call +91 98765 43210</span>
                </a>

                <Link
                  href="/floor-plans/"
                  className="btn-light text-xs py-3 px-6 flex items-center justify-center gap-2 rounded-xs border border-merlot/20 text-merlot"
                >
                  <Compass className="h-4 w-4" />
                  <span>Browse Floor Plans Online</span>
                </Link>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-merlot/10 flex items-center gap-2 text-[11px] text-taupe">
              <ShieldCheck className="h-4 w-4 text-merlot shrink-0" />
              <span>Direct Developer Authorised Desk · 0% Brokerage</span>
            </div>
          </div>
        </div>

        {/* Visual Project Highlights Section */}
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-1">
            <span className="eyebrow text-taupe">Project Showcase</span>
            <h2 className="font-serif text-3xl sm:text-4xl text-merlot font-light">
              Explore DSR Infinity Kondapur
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {/* Card 1 */}
            <Link
              href="/amenities/"
              className="group relative flex min-h-[300px] flex-col justify-end overflow-hidden rounded-sm border border-merlot/15 p-6 shadow-md"
            >
              <Image
                src="/assets/images/dsr-infinity-kondapur-3BHK-Apartments-clubhouse.webp"
                alt="70,000 sq.ft. Five Elements Clubhouse"
                fill
                sizes="(min-width: 1024px) 33vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-merlot-deep/95 via-merlot-deep/40 to-transparent" />
              <div className="relative z-10 flex flex-col gap-1 text-foam">
                <span className="text-[10px] uppercase tracking-[.22em] text-latte">The Clubhouse</span>
                <span className="font-serif text-2xl leading-tight">70,000 Sq.Ft · 5 Wings</span>
                <span className="text-xs text-foam/80 flex items-center gap-1 mt-1 group-hover:text-latte transition-colors">
                  <span>Explore Pancha Bhoota theme</span>
                  <ArrowRight className="h-3 w-3" />
                </span>
              </div>
            </Link>

            {/* Card 2 */}
            <Link
              href="/floor-plans/"
              className="group relative flex min-h-[300px] flex-col justify-end overflow-hidden rounded-sm border border-merlot/15 p-6 shadow-md"
            >
              <Image
                src="/assets/images/dsr-infinity-kondapur-3BHK-Apartments-living.webp"
                alt="Luxury Residences Living Room"
                fill
                sizes="(min-width: 1024px) 33vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-merlot-deep/95 via-merlot-deep/40 to-transparent" />
              <div className="relative z-10 flex flex-col gap-1 text-foam">
                <span className="text-[10px] uppercase tracking-[.22em] text-latte">Residences</span>
                <span className="font-serif text-2xl leading-tight">3, 3.5 &amp; 4 BHK Sky Suites</span>
                <span className="text-xs text-foam/80 flex items-center gap-1 mt-1 group-hover:text-latte transition-colors">
                  <span>View dimensioned floor plans</span>
                  <ArrowRight className="h-3 w-3" />
                </span>
              </div>
            </Link>

            {/* Card 3 */}
            <Link
              href="/location/"
              className="group relative flex min-h-[300px] flex-col justify-end overflow-hidden rounded-sm border border-merlot/15 p-6 shadow-md"
            >
              <Image
                src="/assets/images/dsr-infinity-kondapur-3BHK-Apartments-exterior.webp"
                alt="11 Acres Land parcel and Sky Towers"
                fill
                sizes="(min-width: 1024px) 33vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-merlot-deep/95 via-merlot-deep/40 to-transparent" />
              <div className="relative z-10 flex flex-col gap-1 text-foam">
                <span className="text-[10px] uppercase tracking-[.22em] text-latte">Connectivity</span>
                <span className="font-serif text-2xl leading-tight">Narne Estates Road, Kondapur</span>
                <span className="text-xs text-foam/80 flex items-center gap-1 mt-1 group-hover:text-latte transition-colors">
                  <span>10 mins to HITEC City &amp; ORR</span>
                  <ArrowRight className="h-3 w-3" />
                </span>
              </div>
            </Link>
          </div>
        </div>
      </main>

      {/* Official Footer (Identical to Homepage) */}
      <Footer />
    </div>
  );
}
