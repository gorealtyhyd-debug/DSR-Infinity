import Image from 'next/image';
import EnquireButton from './EnquireButton';
import HeroBackgroundVideo from './HeroBackgroundVideo';

const stats = [
  ['11 Acres', 'Land parcel'],
  ['2,000', 'Residences'],
  ['G+49', 'Sky towers'],
  ['70K', 'Sq.ft clubhouse'],
];

export default function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative flex min-h-[min(90vh,860px)] items-end w-full max-w-full overflow-hidden"
    >
      <Image
        src="/assets/images/exterior.jpg"
        alt="DSR Infinity Kondapur — Infinity by DSR Infra sky towers at dusk on Narne Estates Road"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[50%_35%]"
      />
      <HeroBackgroundVideo />
      <div className="absolute inset-0 bg-gradient-to-t from-merlot-deep/95 via-merlot-deep/55 to-merlot-deep/25" />

      <div className="relative flex w-full animate-rise flex-col gap-4 sm:gap-6 px-4 py-8 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 lg:py-20 text-foam">
        <p className="flex flex-wrap items-center gap-2 sm:gap-3 text-[10px] sm:text-[11px] uppercase tracking-eyebrow text-foam/90">
          <span className="hidden sm:block h-px w-[36px] bg-foam/80" />
          <span>Infinity by DSR Infra</span>
          <span aria-hidden="true">·</span>
          <span>Kondapur, Hyderabad</span>
          <span aria-hidden="true">·</span>
          <span className="text-latte font-medium">New Launch EOI</span>
        </p>

        <h1
          id="hero-title"
          className="h-display text-[clamp(32px,6vw,108px)] leading-[.96] text-wrap:balance"
        >
          <span className="sr-only">DSR Infinity Kondapur (Infinity by DSR Infra) — </span>
          One address,<br />
          <em className="italic font-light">infinitely</em> lived.
        </h1>

        <p className="max-w-[56ch] text-[clamp(14px,1.2vw,19px)] leading-relaxed text-foam/90">
          DSR Infinity Kondapur presents 2,000 hyper-luxury residences in G+49 sky towers across 11 acres — around a 70,000 sq.ft. clubhouse shaped by Earth, Water, Fire, Space and Air.
        </p>

        {/* Pricing Banner - Fully responsive on mobile */}
        <div className="flex max-w-[640px] w-full flex-col sm:flex-row bg-foam text-merlot shadow-2xl rounded-xs overflow-hidden">
          <div className="flex flex-1 flex-col gap-0.5 px-4 py-3 sm:px-6 sm:py-4">
            <span className="text-[9px] sm:text-[10px] uppercase tracking-[.22em] text-taupe font-medium">
              Residences starting at
            </span>
            <span className="text-[clamp(26px,3.8vw,46px)] font-light leading-none">
              ₹1.55 Cr
              <span className="ml-2 text-xs uppercase tracking-[.14em] text-taupe font-normal">
                onwards + PLC
              </span>
            </span>
            <span className="text-[10px] sm:text-[11px] text-taupe mt-0.5">
              2.5, 3, 3.5 &amp; 4 BHK · 1,550 to 3,060 Sq.Ft. Saleable
            </span>
          </div>

          <div className="flex items-center bg-sand px-4 py-3 sm:px-6 sm:py-4">
            <EnquireButton
              context="Hero Pricing Banner"
              className="btn-dark w-full sm:w-auto text-xs py-3 px-6 justify-center"
            >
              Get Pricing &amp; Floor Plans
            </EnquireButton>
          </div>
        </div>

        {/* Four Key Metrics */}
        <dl className="mt-2 grid grid-cols-2 gap-4 border-t border-foam/20 pt-4 sm:grid-cols-4 sm:gap-8 max-w-[700px]">
          {stats.map(([val, lbl]) => (
            <div key={lbl} className="flex flex-col">
              <dt className="text-[9px] sm:text-[10px] uppercase tracking-[.18em] text-foam/70 order-2">
                {lbl}
              </dt>
              <dd className="font-serif text-2xl sm:text-3xl text-latte order-1 leading-tight">
                {val}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
