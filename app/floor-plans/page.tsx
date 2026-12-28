import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE } from '@/lib/site';
import { PAGE_FAQS } from '@/lib/data';
import { buildInnerPageSchema } from '@/lib/schema';
import Header from '@/components/Header';
import PageHero from '@/components/PageHero';
import FloorPlans from '@/components/FloorPlans';
import PageFaq from '@/components/PageFaq';
import ExploreNext from '@/components/ExploreNext';
import Footer from '@/components/Footer';

const TITLE = 'DSR Infinity Kondapur Floor Plans | 3, 3.5 & 4 BHK Layouts';
const DESCRIPTION =
  'Explore all 14 Vastu-compliant DSR Infinity Kondapur floor plans (Units A–E: 1,880 to 3,060 sq.ft. saleable) with East, West & North facing layouts.';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: `${SITE.url}/floor-plans/` },
  openGraph: {
    type: 'website',
    url: `${SITE.url}/floor-plans/`,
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

const VASTU_HIGHLIGHTS = [
  {
    title: 'East, West & North Vastu Entries',
    body: 'Every tower plate across Units A through E is oriented for morning sunlight, natural cross-ventilation, and compliant kitchen/master-suite placement.',
  },
  {
    title: 'Zero Wasted Corridor Geometry',
    body: 'Thoughtful foyer transitions open into expansive living-dining decks without dark internal passages, maximizing usable carpet efficiency across 1,880–3,060 sq.ft.',
  },
  {
    title: 'High-Rise Sky Suites up to G+49',
    body: 'Corner glazing and wide sit-out balconies frame uninterrupted panoramas over Kondapur, Serilingampalle, and the 11-acre central parkland below.',
  },
];

export default function FloorPlansPage() {
  const schema = buildInnerPageSchema({
    slug: 'floor-plans',
    title: TITLE,
    description: DESCRIPTION,
    breadcrumbName: 'Floor Plans',
    faqs: PAGE_FAQS.floorPlans,
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Header />
      <main className="w-full max-w-full overflow-x-hidden">
        <PageHero
          breadcrumb="Floor Plans"
          eyebrow="Design Plan of DSR Infinity"
          title="DSR Infinity Kondapur Floor Plans —"
          emphasis="3, 3.5 & 4 BHK"
          description="Compare all 14 dimensioned Vastu-compliant layouts across Units A, B, C, D and E — spanning 1,880 to 3,060 sq.ft. saleable in East, West and North orientations."
          image="/assets/images/dsr-infinity-kondapur-3BHK-Apartments-living.webp"
          imageAlt="DSR Infinity Kondapur luxury apartment living room interiors"
          ctaLabel="Download All 14 Floor Plans PDF"
          ctaContext="Floor Plans Page · PDF Brochure"
        />

        <FloorPlans />

        {/* Architectural & Vastu Principles Section */}
        <section
          aria-labelledby="vastu-design-title"
          className="w-full max-w-full border-t border-merlot/15 bg-white px-4 py-12 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 lg:py-20"
        >
          <div className="flex flex-col gap-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div>
                <p className="eyebrow text-taupe">Architectural Craft</p>
                <h2
                  id="vastu-design-title"
                  className="h-display mt-2 text-[clamp(26px,3.6vw,48px)] text-merlot"
                >
                  Vastu Orientation &amp; Spatial Engineering
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-taupe max-w-[44ch]">
                Pair your preferred layout with exact floor-rise and PLC figures on our{' '}
                <Link href="/pricing/" className="text-merlot underline underline-offset-4 font-medium hover:text-merlot-deep">
                  DSR Infinity Price &amp; Cost Sheet Estimator
                </Link>{' '}
                or explore the{' '}
                <Link href="/amenities/" className="text-merlot underline underline-offset-4 font-medium hover:text-merlot-deep">
                  70,000 sq.ft. Five Elements Clubhouse
                </Link>
                .
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {VASTU_HIGHLIGHTS.map((item) => (
                <article key={item.title} className="border-t border-merlot/25 pt-5 flex flex-col gap-2">
                  <h3 className="font-serif text-2xl font-light text-merlot">{item.title}</h3>
                  <p className="text-xs sm:text-sm leading-relaxed text-taupe">{item.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <PageFaq
          title="Floor Plans & Layout FAQs"
          subtitle="Answers on exact saleable areas (1,880–3,060 sq.ft.), Vastu compliance, tower stacks, and dimensioned brochures."
          faqs={PAGE_FAQS.floorPlans}
          context="Floor Plans FAQ Enquiry"
        />

        <ExploreNext current="/floor-plans/" />
      </main>
      <Footer />
    </>
  );
}
