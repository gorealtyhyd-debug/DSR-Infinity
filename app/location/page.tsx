import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE } from '@/lib/site';
import { LANDMARK_GROUPS, PAGE_FAQS } from '@/lib/data';
import { buildInnerPageSchema } from '@/lib/schema';
import Header from '@/components/Header';
import PageHero from '@/components/PageHero';
import Location from '@/components/Location';
import PageFaq from '@/components/PageFaq';
import ExploreNext from '@/components/ExploreNext';
import Footer from '@/components/Footer';

const TITLE = 'DSR Infinity Kondapur Location | Narne Estates Road Map';
const DESCRIPTION =
  'View DSR Infinity Kondapur location map on Narne Estates Road, Serilingampalle — 5 mins to KIMS, 6 mins to GSM Mall & 10 mins to HITEC City & ORR.';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: `${SITE.url}/location/` },
  openGraph: {
    type: 'website',
    url: `${SITE.url}/location/`,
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

export default function LocationPage() {
  const schema = buildInnerPageSchema({
    slug: 'location',
    title: TITLE,
    description: DESCRIPTION,
    breadcrumbName: 'Location',
    faqs: PAGE_FAQS.location,
    includePlace: true,
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Header />
      <main className="w-full max-w-full overflow-x-hidden">
        <PageHero
          breadcrumb="Location"
          eyebrow="Narne Estates Road · Serilingampalle"
          title="DSR Infinity Kondapur Location &"
          emphasis="West Hyderabad Connectivity"
          description="Positioned in Kondapur's prime residential corridor — 5 mins to KIMS Hospitals, 6 mins to GSM Mall, 10 mins to HITEC City & ORR, and 15 mins to the Financial District."
          image="/assets/images/dsr-infinity-kondapur-3BHK-Apartments-exterior.webp"
          imageAlt="DSR Infinity Kondapur sky towers on Narne Estates Road"
          ctaLabel="Schedule a Guided Site Visit"
          ctaContext="Location Page · Site Visit"
        />

        <Location />

        {/* Categorized Nearby Landmarks Matrix */}
        <section
          aria-labelledby="landmarks-title"
          className="w-full max-w-full border-t border-merlot/15 bg-white px-4 py-12 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 lg:py-20"
        >
          <div className="flex flex-col gap-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div>
                <p className="eyebrow text-taupe">Neighbourhood Infrastructure</p>
                <h2
                  id="landmarks-title"
                  className="h-display mt-2 text-[clamp(26px,3.6vw,48px)] text-merlot"
                >
                  Schools, Hospitals, IT Hubs &amp; Retail Around Kondapur
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-taupe max-w-[44ch]">
                Ready to see the residences available at this address? Browse our{' '}
                <Link href="/floor-plans/" className="text-merlot underline underline-offset-4 font-medium hover:text-merlot-deep">
                  1,880–3,060 sq.ft. Floor Plans
                </Link>{' '}
                or calculate your investment on the{' '}
                <Link href="/pricing/" className="text-merlot underline underline-offset-4 font-medium hover:text-merlot-deep">
                  Price &amp; Cost Sheet
                </Link>{' '}
                page.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {LANDMARK_GROUPS.map((group) => (
                <div
                  key={group.category}
                  className="flex flex-col gap-3 border border-merlot/15 bg-foam/50 p-5 rounded-[2px]"
                >
                  <h3 className="font-serif text-xl font-normal text-merlot border-b border-merlot/15 pb-2.5">
                    {group.category}
                  </h3>
                  <ul className="divide-y divide-merlot/10 text-xs sm:text-[13px]">
                    {group.items.map((item) => (
                      <li key={item.name} className="flex items-baseline justify-between gap-2 py-2.5">
                        <span className="text-taupe">{item.name}</span>
                        <span className="font-medium text-merlot tabular-nums shrink-0">{item.dist}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <PageFaq
          title="Kondapur Location & Commute FAQs"
          subtitle="Key distances from Narne Estates Road, Serilingampalle to West Hyderabad's tech parks, schools, hospitals, and airport."
          faqs={PAGE_FAQS.location}
          context="Location FAQ Enquiry"
        />

        <ExploreNext current="/location/" />
      </main>
      <Footer />
    </>
  );
}
