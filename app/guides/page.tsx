import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ExternalLink,
  IndianRupee,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import { SITE } from '@/lib/site';
import { APPROVED_BANKS, LOCATION, PAGE_FAQS, UNITS } from '@/lib/data';
import { buildInnerPageSchema } from '@/lib/schema';
import Header from '@/components/Header';
import PageHero from '@/components/PageHero';
import EmiCalculator from '@/components/EmiCalculator';
import PageFaq from '@/components/PageFaq';
import ExploreNext from '@/components/ExploreNext';
import Footer from '@/components/Footer';
import EnquireButton from '@/components/EnquireButton';

const TITLE = 'DSR Infinity Buyer Guides | Price, EMI, RERA & Kondapur';
const DESCRIPTION =
  'DSR Infinity Buyer Guides | Price, EMI, RERA & Kondapur. Use our EMI calculator, TS RERA P02400011218 checklist, cost breakdown & Kondapur locality guide.';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: `${SITE.url}/guides/` },
  openGraph: {
    type: 'website',
    url: `${SITE.url}/guides/`,
    siteName: SITE.name,
    title: TITLE,
    description: DESCRIPTION,
    locale: SITE.locale,
    images: [{ url: `${SITE.url}/assets/images/dsr-infinity-kondapur-3BHK-Apartments-exterior.jpg`, width: 1376, height: 768, alt: TITLE }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: [`${SITE.url}/assets/images/dsr-infinity-kondapur-3BHK-Apartments-exterior.jpg`],
  },
};

const EXTRA_CHARGES = [
  { label: 'Indicative Base Rate', value: '₹9,000 / sq.ft. onwards' },
  { label: 'Floor Rise Charges', value: '₹0 (Fl 1–9) · ₹30/sq.ft. (Fl 10–19) · ₹50/sq.ft. (Fl 20–49)' },
  { label: 'East / View PLC', value: '₹150 / sq.ft. (East facing / select external views)' },
  { label: 'Amenities & Infrastructure', value: '₹250 / sq.ft. (clubhouse, utilities & podium)' },
  { label: 'Covered Basement Parking', value: '₹4,00,000 per slot (1 slot for 3 BHK · 2 slots for 3.5/4 BHK)' },
  { label: 'Statutory Taxes & Registration', value: '5% GST + ~7.6% Telangana stamp duty & registration' },
  { label: 'Legal, Deposit & Maintenance', value: '₹30,000 legal · ₹50,000 deposit · corpus & 12–24m advance maintenance' },
];

const RERA_CHECKLIST = [
  {
    step: '01',
    title: 'Verify TS RERA ID P02400011218 Online',
    body: 'Search registration ID P02400011218 on the official Telangana RERA portal (rera.telangana.gov.in) to confirm promoter records for DSR Infrastructure Pvt. Ltd. and statutory land title disclosures.',
  },
  {
    step: '02',
    title: 'Confirm the 5-Tower Consolidated Masterplan',
    body: 'Verify the approved 5-tower layout (Space, Earth, Fire, Water, Air) with 4 basements + stilt + 38 / 44 / 49 floors connected by the Infinite Loop rooftop sky-bridge across the 11-acre parcel.',
  },
  {
    step: '03',
    title: 'Inspect RERA Completion & Handover Timeline',
    body: 'Review the official project completion schedule targeting July to December 2031 (target possession: 01 December 2031) and track quarterly construction progress filings on RERA.',
  },
  {
    step: '04',
    title: 'Validate Unit Carpet Area, Balcony & Parking Allotment',
    body: 'Match your selected 3, 3.5, or 4 BHK saleable area (1,880–3,060 sq.ft.), carpet area, facing orientation, balcony layout, and allotted basement parking slots in the official cost sheet before booking.',
  },
  {
    step: '05',
    title: 'Confirm Direct Builder Pricing & Bank Pre-Approvals',
    body: 'Verify 0% brokerage direct developer pricing, Construction-Linked Payment (CLP) tranches, and APF home loan approvals with SBI, HDFC, ICICI, Axis, or Kotak prior to Agreement of Sale.',
  },
];

const KONDAPUR_PILLARS = [
  {
    title: 'Direct IT Corridor Proximity',
    body: 'Positioned on Narne Estates Road beside Vessella Woods, cutting daily commutes to HITEC City (5 km / 10 mins), Raidurg Metro (6 km), Gachibowli (12 mins), and Financial District (8 km / 15 mins).',
  },
  {
    title: 'Mature Social Infrastructure',
    body: 'Surrounded by top-tier institutions already operating within 5–10 minutes: KIMS Hospitals (4 km), CHIREC International School, University of Hyderabad, GSM Mall, and Sarath City Capital Mall (AMB).',
  },
  {
    title: 'Large-Format 3–4 BHK Demand',
    body: 'West Hyderabad tech leadership and family upgraders increasingly favour spacious 1,880–3,060 sq.ft. gated sky-tower communities with resort-grade clubhouses, supporting resilient resale and rental yields.',
  },
];

export default function GuidePage() {
  const schema = buildInnerPageSchema({
    slug: 'guides',
    title: TITLE,
    description: DESCRIPTION,
    breadcrumbName: 'Guides',
    faqs: PAGE_FAQS.guide,
    includePlace: true,
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Header />
      <main className="w-full max-w-full overflow-x-hidden">
        <PageHero
          breadcrumb="Guides"
          eyebrow="Complete Homebuyer Handbook · Kondapur, West Hyderabad"
          title="DSR Infinity Buyer Guides:"
          emphasis="Price, EMI, RERA & Kondapur"
          description="Everything a homebuyer needs to evaluate DSR Infinity Kondapur with confidence — transparent all-in pricing, interactive home loan EMI planning, TS RERA P02400011218 due diligence, and Kondapur real estate insights."
          image="/assets/images/dsr-infinity-kondapur-3BHK-Apartments-living.webp"
          imageAlt="DSR Infinity Kondapur luxury apartment interior and homebuyer guide"
          ctaLabel="Download Official Cost Sheet"
          ctaContext="Guide Page · Hero Cost Sheet Request"
        />

        {/* Quick Topic Jump Bar */}
        <nav
          aria-label="Buyer guide sections"
          className="w-full border-b border-merlot/15 bg-foam px-4 py-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20"
        >
          <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-[11px] uppercase tracking-[.16em]">
            <span className="text-taupe mr-1">Jump to Guide:</span>
            {[
              { href: '#price-guide', label: '01 · Price & All-In Costs' },
              { href: '#emi-guide', label: '02 · Home Loan & EMI' },
              { href: '#rera-guide', label: '03 · TS RERA Checklist' },
              { href: '#kondapur-guide', label: '04 · Kondapur Locality' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="border border-merlot/20 bg-white px-3.5 py-2 text-merlot font-medium hover:border-merlot hover:bg-merlot hover:text-foam transition-colors rounded-[2px]"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>

        {/* SECTION 01: PRICE & ALL-INCLUSIVE COST GUIDE */}
        <section
          id="price-guide"
          aria-labelledby="price-guide-title"
          className="w-full max-w-full bg-sand px-4 py-12 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 lg:py-20"
        >
          <div className="flex flex-col gap-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div>
                <p className="eyebrow text-taupe flex items-center gap-2">
                  <IndianRupee className="h-3.5 w-3.5 text-merlot" />
                  <span>01 · Price &amp; Budgeting Guide</span>
                </p>
                <h2
                  id="price-guide-title"
                  className="h-display mt-2 text-[clamp(26px,3.5vw,46px)] text-merlot"
                >
                  Understanding DSR Infinity Pricing &amp; Statutory Costs
                </h2>
                <p className="mt-2 text-xs sm:text-sm text-taupe max-w-[64ch]">
                  Residences at DSR Infinity Kondapur span 1,880 to 3,060 sq.ft. across 3, 3.5, and 4 BHK layouts starting from ₹1.55 Cr onwards + PLC. Budget accurately by factoring in floor-rise slabs, PLC, parking, and Telangana statutory taxes.
                </p>
              </div>
              <Link
                href="/price/"
                className="inline-flex items-center gap-2 border border-merlot/30 bg-foam px-5 py-3 text-xs uppercase tracking-[.16em] text-merlot font-medium hover:bg-merlot hover:text-foam transition-colors rounded-[2px] self-start lg:self-auto"
              >
                <span>Open Full Cost Sheet Estimator</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] items-start">
              {/* Unit Series Snapshot */}
              <div className="overflow-x-auto border border-merlot/20 bg-white rounded-[2px] shadow-sm">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <caption className="sr-only">
                    DSR Infinity Kondapur Unit Series and Starting Guide
                  </caption>
                  <thead>
                    <tr className="border-b border-merlot/20 bg-foam text-[10px] uppercase tracking-[.2em] text-taupe">
                      <th scope="col" className="px-4 py-3.5 font-medium">Series</th>
                      <th scope="col" className="px-4 py-3.5 font-medium">Configuration</th>
                      <th scope="col" className="px-4 py-3.5 font-medium">Saleable Area</th>
                      <th scope="col" className="px-4 py-3.5 font-medium text-right">Plans</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-merlot/15">
                    {UNITS.map((u) => (
                      <tr key={u.id}>
                        <td className="px-4 py-3.5 font-medium text-merlot">Unit {u.id}</td>
                        <td className="px-4 py-3.5 text-merlot">{u.bhk}</td>
                        <td className="px-4 py-3.5 text-taupe tabular-nums">{u.range}</td>
                        <td className="px-4 py-3.5 text-right">
                          <Link
                            href="/floor-plans/"
                            className="text-[11px] uppercase tracking-[.14em] text-merlot underline underline-offset-4 hover:text-merlot-deep"
                          >
                            View
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Extra Charges Breakdown */}
              <div className="border border-merlot/20 bg-foam p-5 sm:p-6 rounded-[2px]">
                <h3 className="font-serif text-2xl font-light text-merlot">
                  Cost Components Over Base Rate
                </h3>
                <dl className="mt-4 divide-y divide-merlot/15 text-xs sm:text-sm">
                  {EXTRA_CHARGES.map((item) => (
                    <div key={item.label} className="py-2.5 flex flex-col gap-0.5">
                      <dt className="font-medium text-merlot">{item.label}</dt>
                      <dd className="text-taupe">{item.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 02: HOME LOAN & EMI GUIDE */}
        <section
          id="emi-guide"
          aria-labelledby="emi-guide-title"
          className="w-full max-w-full border-t border-merlot/15 bg-foam px-4 py-12 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 lg:py-20"
        >
          <div className="flex flex-col gap-8">
            <div className="max-w-[68ch]">
              <p className="eyebrow text-taupe">02 · Home Loan &amp; Cashflow Planning</p>
              <h2
                id="emi-guide-title"
                className="h-display mt-2 text-[clamp(26px,3.5vw,46px)] text-merlot"
              >
                DSR Infinity EMI Calculator &amp; Bank Loan Guide
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-taupe">
                Plan your monthly outflow across 3, 3.5, and 4 BHK options. With pre-approved banking partners ({APPROVED_BANKS.slice(0, 5).join(', ')}, and more), eligible salaried and NRI buyers can finance up to 80–90% under Construction-Linked Plans (CLP).
              </p>
            </div>

            <EmiCalculator />
          </div>
        </section>

        {/* SECTION 03: TS RERA DUE DILIGENCE GUIDE */}
        <section
          id="rera-guide"
          aria-labelledby="rera-guide-title"
          className="w-full max-w-full border-t border-merlot/15 bg-sand px-4 py-12 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 lg:py-20"
        >
          <div className="flex flex-col gap-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div className="max-w-[66ch]">
                <p className="eyebrow text-taupe flex items-center gap-2">
                  <ShieldCheck className="h-3.5 w-3.5 text-merlot" />
                  <span>03 · Legal &amp; Regulatory Verification</span>
                </p>
                <h2
                  id="rera-guide-title"
                  className="h-display mt-2 text-[clamp(26px,3.5vw,46px)] text-merlot"
                >
                  TS RERA {SITE.reraNumber} Verification Checklist
                </h2>
                <p className="mt-2 text-xs sm:text-sm text-taupe">
                  DSR Infinity Kondapur by DSR Infrastructure Pvt. Ltd. is registered under Telangana RERA ({SITE.reraNumber}). Follow this five-step legal due-diligence checklist before executing your Expression of Interest (EOI) or Agreement of Sale.
                </p>
              </div>

              <a
                href={SITE.reraUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-merlot bg-merlot px-5 py-3 text-xs uppercase tracking-[.16em] text-foam font-medium hover:bg-merlot-deep transition-colors rounded-[2px] self-start lg:self-auto"
              >
                <span>Verify on Telangana RERA</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {RERA_CHECKLIST.map((item) => (
                <article
                  key={item.step}
                  className="flex flex-col gap-2.5 border border-merlot/20 bg-white p-5 sm:p-6 rounded-[2px]"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] uppercase tracking-[.22em] text-taupe font-medium">
                      Step {item.step}
                    </span>
                    <CheckCircle2 className="h-4 w-4 text-merlot" />
                  </div>
                  <h3 className="font-serif text-xl sm:text-2xl font-light text-merlot leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm leading-relaxed text-taupe">{item.body}</p>
                </article>
              ))}

              {/* Architectural Spec Summary Card */}
              <article className="flex flex-col justify-between gap-4 border border-merlot/25 bg-merlot-deep p-5 sm:p-6 text-foam rounded-[2px]">
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2 text-latte text-[11px] uppercase tracking-[.2em]">
                    <Building2 className="h-4 w-4" />
                    <span>Verified Design Partners</span>
                  </div>
                  <h3 className="font-serif text-2xl font-light text-foam">
                    Atom Design &amp; Bollinger + Grohmann
                  </h3>
                  <p className="text-xs sm:text-sm leading-relaxed text-foam/85">
                    11-ft floor-to-floor heights, 8-ft corridors, 22-ft themed tower lobbies, ~20m tower spacing, and 4-level basement parking (~3,900 cars) across 5 sky towers.
                  </p>
                </div>
                <EnquireButton
                  context="Guide Page · Request RERA & Spec Extract"
                  className="btn-light w-full justify-center text-xs py-3"
                >
                  Request RERA &amp; Spec Brochure
                </EnquireButton>
              </article>
            </div>
          </div>
        </section>

        {/* SECTION 04: KONDAPUR LOCALITY & INVESTMENT GUIDE */}
        <section
          id="kondapur-guide"
          aria-labelledby="kondapur-guide-title"
          className="w-full max-w-full border-t border-merlot/15 bg-foam px-4 py-12 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 lg:py-20"
        >
          <div className="flex flex-col gap-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div className="max-w-[66ch]">
                <p className="eyebrow text-taupe flex items-center gap-2">
                  <MapPin className="h-3.5 w-3.5 text-merlot" />
                  <span>04 · West Hyderabad Micro-Market Guide</span>
                </p>
                <h2
                  id="kondapur-guide-title"
                  className="h-display mt-2 text-[clamp(26px,3.5vw,46px)] text-merlot"
                >
                  Why Homebuyers Choose Kondapur &amp; Narne Estates Road
                </h2>
                <p className="mt-2 text-xs sm:text-sm text-taupe">
                  Located in the Kondapur–Serilingampalle corridor beside Vessella Woods, DSR Infinity pairs immediate IT-corridor convenience with 11 acres of landscaped calm and a 70,000 sq.ft. Five Elements clubhouse.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/location/"
                  className="inline-flex items-center gap-2 border border-merlot/30 bg-white px-4 py-2.5 text-xs uppercase tracking-[.16em] text-merlot font-medium hover:bg-merlot hover:text-foam transition-colors rounded-[2px]"
                >
                  <span>Full Location Map</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/amenities/"
                  className="inline-flex items-center gap-2 border border-merlot/30 bg-white px-4 py-2.5 text-xs uppercase tracking-[.16em] text-merlot font-medium hover:bg-merlot hover:text-foam transition-colors rounded-[2px]"
                >
                  <span>Explore Amenities</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            <div className="grid gap-5 lg:grid-cols-3">
              {KONDAPUR_PILLARS.map((pillar) => (
                <div
                  key={pillar.title}
                  className="border border-merlot/20 bg-white p-6 rounded-[2px] flex flex-col gap-2"
                >
                  <h3 className="font-serif text-2xl font-light text-merlot">{pillar.title}</h3>
                  <p className="text-xs sm:text-sm leading-relaxed text-taupe">{pillar.body}</p>
                </div>
              ))}
            </div>

            {/* Key Commute Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 border-t border-merlot/15 pt-6">
              {LOCATION.map((item) => (
                <div
                  key={item.k}
                  className="border border-merlot/15 bg-sand/60 px-4 py-3.5 rounded-[2px]"
                >
                  <div className="font-serif text-xl sm:text-2xl text-merlot">{item.v}</div>
                  <div className="text-[11px] uppercase tracking-[.14em] text-taupe mt-0.5">
                    {item.k}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <PageFaq
          title="DSR Infinity Buyer Guide FAQs"
          subtitle="Quick answers on down payments, EMI estimates, Telangana RERA P02400011218 verification, statutory costs, and Kondapur appreciation."
          faqs={PAGE_FAQS.guide}
          context="Guide Page · FAQ Enquiry"
        />

        <ExploreNext current="/guides/" />
      </main>
      <Footer />
    </>
  );
}
