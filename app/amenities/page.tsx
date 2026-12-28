import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE } from '@/lib/site';
import { PAGE_FAQS } from '@/lib/data';
import { buildInnerPageSchema } from '@/lib/schema';
import Header from '@/components/Header';
import PageHero from '@/components/PageHero';
import FiveWings from '@/components/FiveWings';
import Amenities from '@/components/Amenities';
import PageFaq from '@/components/PageFaq';
import ExploreNext from '@/components/ExploreNext';
import Footer from '@/components/Footer';

const TITLE = 'DSR Infinity Amenities | 70,000 Sq.Ft. Five Elements Club';
const DESCRIPTION =
  'Discover the 70,000 sq.ft. Five Elements Clubhouse (Earth, Water, Fire, Space & Air) and 25+ luxury indoor and outdoor amenities at DSR Infinity Kondapur.';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: `${SITE.url}/amenities/` },
  openGraph: {
    type: 'website',
    url: `${SITE.url}/amenities/`,
    siteName: SITE.name,
    title: TITLE,
    description: DESCRIPTION,
    locale: SITE.locale,
    images: [{ url: `${SITE.url}/assets/images/dsr-infinity-kondapur-3BHK-Apartments-clubhouse.jpg`, width: 1376, height: 768, alt: TITLE }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: [`${SITE.url}/assets/images/dsr-infinity-kondapur-3BHK-Apartments-clubhouse.jpg`],
  },
};

export default function AmenitiesPage() {
  const schema = buildInnerPageSchema({
    slug: 'amenities',
    title: TITLE,
    description: DESCRIPTION,
    breadcrumbName: 'Amenities',
    faqs: PAGE_FAQS.amenities,
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Header />
      <main className="w-full max-w-full overflow-x-hidden">
        <PageHero
          breadcrumb="Amenities"
          eyebrow="Pancha Bhoota Wellness Sanctuary"
          title="70,000 Sq.Ft. Five Elements Clubhouse &"
          emphasis="Luxury Amenities"
          description="Shaped around Earth, Water, Fire, Space and Air — DSR Infinity Kondapur unites double-height hydrotherapy pools, cryo chambers, sky yoga decks, and 11 acres of landscaped parkland."
          image="/assets/images/dsr-infinity-kondapur-3BHK-Apartments-clubhouse.webp"
          imageAlt="70,000 sq.ft. Five Elements Clubhouse at DSR Infinity Kondapur"
          ctaLabel="Request Clubhouse Brochure"
          ctaContext="Amenities Page · Clubhouse Brochure"
        />

        <FiveWings />
        <Amenities />

        {/* Contextual Bridge Section */}
        <section className="w-full max-w-full bg-foam px-4 py-10 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 border-t border-merlot/15">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-xs sm:text-sm text-taupe max-w-[62ch]">
              Every residence enjoys full access to the 70,000 sq.ft. clubhouse and 11-acre central park. View our{' '}
              <Link href="/floor-plans/" className="text-merlot underline underline-offset-4 font-medium hover:text-merlot-deep">
                3, 3.5 &amp; 4 BHK Floor Plans
              </Link>{' '}
              or estimate your all-inclusive cost on the{' '}
              <Link href="/pricing/" className="text-merlot underline underline-offset-4 font-medium hover:text-merlot-deep">
                Pricing &amp; Cost Sheet
              </Link>{' '}
              page.
            </p>
            <Link href="/location/" className="btn-dark text-xs px-6 py-3 shrink-0 text-center">
              Explore Kondapur Location
            </Link>
          </div>
        </section>

        <PageFaq
          title="Clubhouse & Amenities FAQs"
          subtitle="Everything buyers ask about the Five Elements wings, wellness chambers, outdoor sports courts, and podium facilities."
          faqs={PAGE_FAQS.amenities}
          context="Amenities FAQ Enquiry"
        />

        <ExploreNext current="/amenities/" />
      </main>
      <Footer />
    </>
  );
}
