import { ExternalLink, MapPin } from 'lucide-react';
import { LOCATION } from '@/lib/data';
import { SITE } from '@/lib/site';

export default function Location() {
  return (
    <section
      id="location"
      aria-labelledby="location-title"
      className="grid items-start gap-8 sm:gap-12 px-4 py-12 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 lg:grid-cols-2 lg:py-24 w-full"
    >
      <div className="flex flex-col gap-4 sm:gap-5">
        <p className="eyebrow text-taupe">Strategic Location</p>
        <h2
          id="location-title"
          className="h-display text-[clamp(28px,3.8vw,54px)] leading-[1.05]"
        >
          DSR Infinity Kondapur Location,<br />
          at the centre of the west.
        </h2>
        <p className="max-w-[44ch] text-xs sm:text-[15px] leading-relaxed text-taupe">
          DSR Infinity Kondapur (Infinity by DSR Infra) is situated on Narne Estates Road, Serilingampalle, Kondapur — minutes from HITEC City, the Financial District, premium international schools and multi-specialty hospitals in West Hyderabad.
        </p>

        {/* Travel Distances Table */}
        <table className="w-full border-t border-merlot/20 text-xs sm:text-sm">
          <caption className="sr-only">Travel times from DSR Infinity Kondapur</caption>
          <tbody className="divide-y divide-merlot/15">
            {LOCATION.map((l) => (
              <tr key={l.k} className="hover:bg-sand/40 transition-colors">
                <th
                  scope="row"
                  className="py-3 text-left text-[10px] sm:text-[11px] font-normal uppercase tracking-[.14em] text-taupe pr-2"
                >
                  {l.k}
                </th>
                <td className="py-3 text-right font-medium text-merlot tabular-nums whitespace-nowrap pl-2">
                  {l.v}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Site Address Card */}
        <address className="flex items-start gap-3 rounded-lg border border-merlot/15 bg-sand/30 p-4 text-xs sm:text-[13px] not-italic text-taupe">
          <MapPin className="h-5 w-5 text-merlot shrink-0 mt-0.5" />
          <div className="flex flex-col gap-1">
            <span className="text-[10px] uppercase tracking-[.18em] text-merlot font-medium">
              DSR Infinity Experience Centre
            </span>
            <span>
              {SITE.address.street}, {SITE.address.locality}, {SITE.address.city}, {SITE.address.region} {SITE.address.postalCode}
            </span>
            <a
              href={SITE.gbpUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[.14em] text-merlot underline underline-offset-4 hover:text-merlot-deep"
            >
              <span>View Verified Google Business Profile</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </address>
      </div>

      {/* Embedded Map Card */}
      <div className="overflow-hidden rounded-lg border border-[#1e2838] bg-[#111726] shadow-xl">
        <div className="relative w-full">
          <iframe
            title="Google Maps Location — DSR Infinity, Kondapur"
            src={`https://maps.google.com/maps?q=DSR+infinity.,+Kondapur,+Hyderabad&z=15&output=embed`}
            className="block h-[280px] sm:h-[400px] lg:h-[480px] w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#111726] px-4 py-3.5 sm:px-5 border-t border-[#1e293b]/80">
          <span className="text-xs sm:text-sm font-normal text-slate-300 truncate">
            Narne Estates Road, Kondapur, Hyderabad, Telangana
          </span>
          <a
            href={SITE.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#e5a93c] hover:text-[#f5b84d] transition-colors uppercase whitespace-nowrap"
          >
            OPEN IN GOOGLE MAPS
            <ExternalLink className="h-3.5 w-3.5 stroke-[2.2]" />
          </a>
        </div>
      </div>
    </section>
  );
}
