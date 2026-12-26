import { buildSchema } from '@/lib/schema';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Overview from '@/components/Overview';
import FiveWings from '@/components/FiveWings';
import FloorPlans from '@/components/FloorPlans';
import Amenities from '@/components/Amenities';
import Location from '@/components/Location';
import Pricing from '@/components/Pricing';
import Faq from '@/components/Faq';
import Footer from '@/components/Footer';

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildSchema()) }} />
      <Header />
      <main className="w-full max-w-full overflow-x-hidden">
        <Hero />
        <Overview />
        <FiveWings />
        <FloorPlans />
        <Amenities />
        <Location />
        <Pricing />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
