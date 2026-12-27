import { FAQ } from '@/lib/data';
import EnquireButton from './EnquireButton';

export default function Faq() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="w-full max-w-full overflow-hidden border-t border-merlot/15 bg-sand px-4 py-12 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 lg:py-20"
    >
      <div className="w-full grid items-start gap-8 sm:gap-12 lg:grid-cols-2">
        <div className="flex flex-col gap-3.5 sm:gap-4">
          <p className="eyebrow text-taupe">Frequently Asked Questions</p>
          <h2
            id="faq-title"
            className="h-display text-[clamp(28px,3.8vw,52px)] leading-tight"
          >
            DSR Infinity Kondapur FAQs.
          </h2>
          <p className="text-xs sm:text-sm text-taupe max-w-[40ch]">
            Clear answers on TS RERA P02400011218, unit sizes, payment structures, possession timelines, and clubhouse entitlements.
          </p>
          <EnquireButton
            className="btn-dark mt-2 w-full sm:w-auto self-start text-xs"
            context="Site visit"
          >
            Book a site visit
          </EnquireButton>
        </div>

        <div className="border-t border-merlot/25 divide-y divide-merlot/15">
          {FAQ.map((f, i) => (
            <details
              key={f.q}
              open={i === 0}
              className="group"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-3.5 sm:py-5 font-serif text-[clamp(17px,1.6vw,22px)] leading-snug [&::-webkit-details-marker]:hidden hover:text-merlot-deep transition-colors">
                <span className="font-light">{f.q}</span>
                <span className="font-sans text-xl shrink-0 group-open:hidden text-taupe">+</span>
                <span className="hidden font-sans text-xl shrink-0 group-open:inline text-merlot">–</span>
              </summary>
              <p className="pb-4 sm:pb-5 pr-2 sm:pr-8 text-xs sm:text-sm leading-relaxed text-taupe">
                {f.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
