import { SITE } from '@/lib/site';

export default function Footer() {
  return (
    <footer className="flex flex-col gap-7 border-t border-merlot/15 px-5 pb-10 pt-12 sm:px-10 lg:px-[72px]">
      <div className="grid items-start gap-10 md:grid-cols-2">
        <div className="flex flex-col gap-2.5">
          <span className="font-serif text-3xl uppercase leading-none tracking-[.14em]">DSR Infinity</span>
          <span className="text-[11px] uppercase tracking-[.2em] text-taupe">{SITE.address.street}</span>
          <span className="text-[11px] uppercase tracking-[.2em] text-taupe">{SITE.address.locality}, {SITE.address.city} {SITE.address.postalCode}</span>
        </div>
        <p className="max-w-[56ch] text-[13px] leading-relaxed text-taupe">Disclaimer: This website is meant only for information purposes and should not be considered an official site. It belongs to an authorised channel partner. Images are artistic impressions; plans and areas are indicative.</p>
      </div>
      <div className="flex flex-wrap justify-between gap-4 border-t border-merlot/15 pt-5 text-[11px] uppercase tracking-[.18em] text-taupe">
        <span>© {new Date().getFullYear()} DSR Infinity Kondapur</span><span>All images, plans and areas indicative</span>
      </div>
    </footer>
  );
}
