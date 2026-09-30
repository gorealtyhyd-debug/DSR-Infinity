import Image from 'next/image';
import EnquireButton from './EnquireButton';

const stats = [['11 Acres', 'Land parcel'], ['2,000', 'Residences'], ['G+49', 'Sky towers'], ['70K', 'Sq.ft clubhouse']];

export default function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative flex min-h-[min(90vh,860px)] items-end overflow-hidden">
      <Image src="/assets/images/exterior.jpg" alt="DSR Infinity sky towers at dusk on Narne Estates Road, Kondapur" fill priority sizes="100vw" className="object-cover object-[50%_35%]" />
      <div className="absolute inset-0 bg-gradient-to-t from-merlot-deep/90 via-merlot-deep/50 to-merlot-deep/20" />
      <div className="relative flex max-w-[1100px] animate-rise flex-col gap-6 px-5 py-10 text-foam sm:px-10 lg:px-[72px] lg:py-20">
        <p className="flex items-center gap-3.5 text-[11px] uppercase tracking-eyebrow"><span className="block h-px w-[46px] bg-foam" />Kondapur, Hyderabad · EOI now open</p>
        <h1 id="hero-title" className="h-display text-[clamp(48px,7vw,108px)] leading-[.94]">
          <span className="sr-only">DSR Infinity Kondapur — </span>One address,<br /><em className="italic">infinitely</em> lived.
        </h1>
        <p className="max-w-[54ch] text-[clamp(15px,1.2vw,19px)] leading-relaxed text-foam/90">2,000 hyper-luxury residences in G+49 sky towers across 11 acres — around a 70,000 sq.ft. clubhouse shaped by Earth, Water, Fire, Space and Air.</p>
        <div className="flex max-w-[640px] flex-wrap bg-foam text-merlot">
          <div className="flex flex-[1_1_240px] flex-col gap-1 px-6 py-4">
            <span className="text-[10px] uppercase tracking-[.28em] text-taupe">Residences starting at</span>
            <span className="text-[clamp(32px,3.8vw,46px)] font-light leading-none">₹1.45 Cr<span className="ml-2.5 text-xs uppercase tracking-[.16em] text-taupe">onwards</span></span>
          </div>
          <div className="flex flex-[0_1_220px] flex-col justify-center gap-1 bg-merlot px-6 py-4 text-foam">
            <span className="text-[10px] uppercase tracking-[.28em] text-latte">New launch</span>
            <span className="text-sm leading-snug">Priority unit selection · 0% brokerage</span>
          </div>
        </div>
        <div className="flex flex-wrap gap-3.5">
          <EnquireButton className="btn-light">Enquire now</EnquireButton>
          <a href="#plans" className="btn-ghost-light">Floor plans</a>
          <a href="#pricing" className="btn-ghost-light">Pricing</a>
        </div>
        <dl className="grid max-w-[720px] grid-cols-2 gap-6 border-t border-foam/30 pt-6 sm:grid-cols-4">
          {stats.map(([v, k]) => (<div key={k} className="flex flex-col-reverse"><dt className="mt-1.5 text-[10px] uppercase tracking-[.22em] text-foam/80">{k}</dt><dd className="text-[38px] font-light leading-none">{v}</dd></div>))}
        </dl>
      </div>
    </section>
  );
}
