import { LOCATION } from '@/lib/data';
import { SITE } from '@/lib/site';

export default function Location() {
  return (
    <section id="location" aria-labelledby="location-title" className="grid items-start gap-12 px-5 py-16 sm:px-10 lg:grid-cols-2 lg:px-[72px] lg:py-28">
      <div className="flex flex-col gap-5">
        <p className="eyebrow text-taupe">Location</p>
        <h2 id="location-title" className="h-display text-[clamp(34px,4vw,58px)]">Kondapur,<br />at the centre of the west.</h2>
        <p className="max-w-[42ch] text-[15px] leading-relaxed text-taupe">DSR Infinity is on Narne Estates Road, Serilingampalle, Kondapur — minutes from HITEC City, the Financial District, leading schools and hospitals in West Hyderabad.</p>
        <table className="w-full border-t border-merlot/20 text-sm">
          <caption className="sr-only">Travel times from DSR Infinity Kondapur</caption>
          <tbody>
            {LOCATION.map((l) => <tr key={l.k} className="border-b border-merlot/15"><th scope="row" className="py-3.5 text-left text-[11px] font-normal uppercase tracking-[.14em] text-taupe">{l.k}</th><td className="py-3.5 text-right">{l.v}</td></tr>)}
          </tbody>
        </table>
        <address className="flex flex-col gap-1.5 pt-2 text-[13px] not-italic text-taupe">
          <span className="text-[11px] uppercase tracking-[.16em] text-merlot">DSR Infinity sales gallery</span>
          <span>{SITE.address.street}, {SITE.address.locality}, {SITE.address.city}, {SITE.address.region} {SITE.address.postalCode}</span>
        </address>
      </div>
      <div className="border border-merlot/20 bg-sand p-2.5">
        <iframe title="Map — DSR Infinity, Narne Estates Road, Kondapur" src={`https://maps.google.com/maps?q=${SITE.geo.lat},${SITE.geo.lng}&z=15&output=embed`} className="block h-[min(62vh,560px)] w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
        <div className="flex flex-wrap justify-between gap-2.5 px-1.5 pb-1 pt-3.5 text-[11px] uppercase tracking-[.16em] text-taupe">
          <span>Narne Estates Road · Kondapur</span>
          <a href={`https://maps.google.com/?q=${SITE.geo.lat},${SITE.geo.lng}`} target="_blank" rel="noopener" className="text-merlot">Open larger map ↗</a>
        </div>
      </div>
    </section>
  );
}
