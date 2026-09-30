import { FAQ } from '@/lib/data';
import EnquireButton from './EnquireButton';

export default function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="grid items-start gap-12 border-t border-merlot/15 bg-sand px-5 py-16 sm:px-10 lg:grid-cols-2 lg:px-[72px] lg:py-24">
      <div className="flex flex-col gap-4">
        <p className="eyebrow text-taupe">FAQ</p>
        <h2 id="faq-title" className="h-display text-[clamp(34px,4vw,58px)]">Questions buyers ask.</h2>
        <EnquireButton className="btn-dark mt-2 self-start" context="Site visit">Book a site visit</EnquireButton>
      </div>
      <div className="border-t border-merlot/30">
        {FAQ.map((f, i) => (
          <details key={f.q} open={i === 0} className="group border-b border-merlot/20">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-5 font-serif text-[clamp(20px,1.8vw,24px)] leading-snug [&::-webkit-details-marker]:hidden">
              <h3>{f.q}</h3><span className="font-sans text-lg group-open:hidden">+</span><span className="hidden font-sans text-lg group-open:inline">–</span>
            </summary>
            <p className="pb-5 pr-10 text-sm leading-relaxed text-taupe">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
