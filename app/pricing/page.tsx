import type { Metadata } from 'next';
import Link from 'next/link';
import { ShieldCheck, Building2 } from 'lucide-react';
import { SITE } from '@/lib/site';
import { APPROVED_BANKS, PAGE_FAQS, PAYMENT_PLAN } from '@/lib/data';
import { buildInnerPageSchema } from '@/lib/schema';
import Header from '@/components/Header';
import PageHero from '@/components/PageHero';
import Pricing from '@/components/Pricing';
import PageFaq from '@/components/PageFaq';
import ExploreNext from '@/components/ExploreNext';
import Footer from '@/components/Footer';
import EnquireButton from '@/components/EnquireButton';

const TITLE = 'DSR Infinity Kondapur Price & Cost Sheet | ₹1.55 Cr+';
const DESCRIPTION =
  'Check DSR Infinity Kondapur price starting ₹1.55 Cr + PLC. Use our interactive cost sheet estimator, construction-linked payment plan & approved banks.';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: `${SITE.url}/pricing/` },
  openGraph: {
    type: 'website',
    url: `${SITE.url}/pricing/`,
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

export default function PricingPage() {
  const schema = buildInnerPageSchema({
    slug: 'pricing',
    title: TITLE,
    description: DESCRIPTION,
    breadcrumbName: 'Pricing',
    faqs: PAGE_FAQS.pricing,
    includeListing: true,
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Header />
      <main className="w-full max-w-full overflow-x-hidden">
        <PageHero
          breadcrumb="Pricing"
          eyebrow="Transparent Cost Sheet · 0% Brokerage"
          title="DSR Infinity Kondapur Price &"
          emphasis="Cost Sheet Estimator"
          description="3, 3.5 & 4 BHK residences (1,880 to 3,060 sq.ft. saleable) starting from ₹1.55 Cr onwards + PLC. Estimate your exact unit, facing, and floor-rise investment below."
          image="/assets/images/dsr-infinity-kondapur-3BHK-Apartments-exterior.webp"
          imageAlt="DSR Infinity Kondapur luxury residences pricing and cost sheet"
          ctaLabel="Get Official Price Sheet PDF"
          ctaContext="Pricing Page · Official Cost Sheet"
        />

        <Pricing />

        {/* Construction-Linked Payment Plan & Bank Approvals */}
        <section
          aria-labelledby="payment-plan-title"
          className="w-full max-w-full border-t border-merlot/15 bg-foam px-4 py-12 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 lg:py-20"
        >
          <div className="grid gap-10 lg:grid-cols-[1.35fr_1fr] items-start">
            {/* Payment Plan Table */}
            <div className="flex flex-col gap-5">
              <div>
                <p className="eyebrow text-taupe">Milestone Schedule</p>
                <h2
                  id="payment-plan-title"
                  className="h-display mt-2 text-[clamp(26px,3.4vw,44px)] text-merlot"
                >
                  Construction-Linked Payment Plan (CLP)
                </h2>
                <p className="mt-2 text-xs sm:text-sm text-taupe max-w-[54ch]">
                  Payments follow verified construction milestones in compliance with Telangana RERA ({SITE.reraNumber}). Compare exact unit areas on our{' '}
                  <Link href="/floor-plans/" className="text-merlot underline underline-offset-4 font-medium hover:text-merlot-deep">
                    Floor Plans page
                  </Link>
                  .
                </p>
              </div>

              <div className="overflow-x-auto border border-merlot/20 bg-white rounded-[2px] shadow-sm">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <caption className="sr-only">
                    DSR Infinity Kondapur Indicative Construction-Linked Payment Plan
                  </caption>
                  <thead>
                    <tr className="border-b border-merlot/20 bg-sand text-[10px] uppercase tracking-[.2em] text-taupe">
                      <th scope="col" className="px-4 py-3.5 font-medium">Milestone Stage</th>
                      <th scope="col" className="px-4 py-3.5 font-medium text-right">Indicative Share</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-merlot/15">
                    {PAYMENT_PLAN.map((row) => (
                      <tr key={row.stage}>
                        <td className="px-4 py-3.5">
                          <div className="font-medium text-merlot">{row.stage}</div>
                          <div className="text-[11px] text-taupe mt-0.5">{row.detail}</div>
                        </td>
                        <td className="px-4 py-3.5 text-right font-serif text-xl text-merlot tabular-nums whitespace-nowrap">
                          {row.share}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Approved Banks & RERA Card */}
            <div className="flex flex-col gap-5 border border-merlot/20 bg-white p-6 sm:p-8 rounded-[2px] shadow-sm">
              <div className="flex items-center gap-3">
                <Building2 className="h-5 w-5 text-merlot shrink-0" />
                <div>
                  <p className="eyebrow text-taupe">Home Loan Pre-Approvals</p>
                  <h3 className="font-serif text-2xl font-light text-merlot">
                    Leading Approved Banks
                  </h3>
                </div>
              </div>
              <p className="text-xs sm:text-sm leading-relaxed text-taupe">
                Up to 90% home loan eligibility available through India&apos;s top public and private sector banks with streamlined documentation under TS RERA <strong className="font-medium text-merlot">{SITE.reraNumber}</strong>.
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                {APPROVED_BANKS.map((bank) => (
                  <li
                    key={bank}
                    className="flex items-center gap-2 border border-merlot/15 bg-foam/70 px-3.5 py-2.5 text-xs text-merlot font-medium rounded-[2px]"
                  >
                    <ShieldCheck className="h-3.5 w-3.5 text-merlot/75 shrink-0" />
                    <span>{bank}</span>
                  </li>
                ))}
              </ul>

              <div className="border-t border-merlot/15 pt-5 mt-1 flex flex-col gap-3">
                <p className="text-[11px] text-taupe">
                  Direct developer pricing with <strong className="font-medium text-merlot">0% brokerage</strong> and priority stack selection.
                </p>
                <EnquireButton
                  context="Pricing Page · Payment Plan & Loan Assistance"
                  className="btn-dark w-full text-xs py-3.5 justify-center"
                >
                  Request Custom Payment Schedule
                </EnquireButton>
              </div>
            </div>
          </div>
        </section>

        <PageFaq
          title="Pricing, Payment Plan & Loan FAQs"
          subtitle="Clear details on starting prices (₹1.55 Cr+), floor rise, East PLC, TS RERA P02400011218, and approved home loan banks."
          faqs={PAGE_FAQS.pricing}
          context="Pricing FAQ Enquiry"
        />

        <ExploreNext current="/pricing/" />
      </main>
      <Footer />
    </>
  );
}
