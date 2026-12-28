import type { Metadata } from 'next';
import { SITE } from '@/lib/site';
import { FAQ } from '@/lib/data';
import { buildInnerPageSchema } from '@/lib/schema';
import Header from '@/components/Header';
import PageHero from '@/components/PageHero';
import FaqDirectory from '@/components/FaqDirectory';
import ExploreNext from '@/components/ExploreNext';
import Footer from '@/components/Footer';

const TITLE = 'DSR Infinity Kondapur FAQs | RERA, Towers, Plans & Price';
const DESCRIPTION =
  'Verified answers on DSR Infinity Kondapur: TS RERA P02400011218, 5 towers, 1,880–3,060 sq.ft. plans, Atom Design, parking, pricing & Dec 2031 possession.';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: `${SITE.url}/faqs/` },
  openGraph: {
    type: 'website',
    url: `${SITE.url}/faqs/`,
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

export default function FaqsPage() {
  const schema = buildInnerPageSchema({
    slug: 'faqs',
    title: TITLE,
    description: DESCRIPTION,
    breadcrumbName: 'FAQs',
    faqs: FAQ,
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Header />
      <main className="w-full max-w-full overflow-x-hidden">
        <PageHero
          breadcrumb="FAQs"
          eyebrow="Complete Buyer Guide · Verified Project Facts"
          title="DSR Infinity Kondapur"
          emphasis="FAQs"
          description="Detailed, transparent answers covering project location on Narne Estates Road, 5-tower Infinite Loop architecture, 3, 3.5 & 4 BHK sizes, Atom Design & Bollinger + Grohmann specs, 4-level parking, statutory charges, and TS RERA P02400011218."
          image="/assets/images/dsr-infinity-kondapur-3BHK-Apartments-exterior.webp"
          imageAlt="DSR Infinity Kondapur five sky towers on Narne Estates Road, Hyderabad"
          ctaLabel="Speak with Sales Desk"
          ctaContext="FAQs Page · Hero Enquiry"
        />

        <FaqDirectory />

        <ExploreNext current="/faqs/" />
      </main>
      <Footer />
    </>
  );
}
