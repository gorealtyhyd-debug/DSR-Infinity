import Image from 'next/image';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { SITE } from '@/lib/site';
import EnquireButton from './EnquireButton';

interface PageHeroProps {
  breadcrumb: string;
  eyebrow: string;
  title: string;
  emphasis?: string;
  description: string;
  image?: string;
  imageAlt?: string;
  ctaLabel?: string;
  ctaContext: string;
}

export default function PageHero({
  breadcrumb,
  eyebrow,
  title,
  emphasis,
  description,
  image = '/assets/images/dsr-infinity-kondapur-3BHK-Apartments-exterior.webp',
  imageAlt = 'DSR Infinity Kondapur luxury sky towers on Narne Estates Road',
  ctaLabel = 'Request Brochure & Cost Sheet',
  ctaContext,
}: PageHeroProps) {
  return (
    <section className="relative flex min-h-[340px] sm:min-h-[400px] items-end w-full max-w-full overflow-hidden bg-merlot-deep">
      <Image
        src={image}
        alt={imageAlt}
        fill
        priority
        fetchPriority="high"
        sizes="100vw"
        className="object-cover object-center opacity-55"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-merlot-deep via-merlot-deep/75 to-merlot-deep/45" />

      <div className="relative w-full px-4 py-10 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 sm:py-14 text-foam">
        {/* Semantic Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="mb-4 sm:mb-5">
          <ol className="flex flex-wrap items-center gap-1.5 text-[10px] sm:text-[11px] uppercase tracking-[.2em] text-foam/75">
            <li>
              <Link href="/" className="hover:text-latte transition-colors">
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3 w-3 text-latte/70" />
            </li>
            <li aria-current="page" className="text-latte font-medium">
              {breadcrumb}
            </li>
          </ol>
        </nav>

        <p className="flex flex-wrap items-center gap-2 sm:gap-3 text-[10px] sm:text-[11px] uppercase tracking-eyebrow text-foam/90 mb-3">
          <span className="hidden sm:block h-px w-[32px] bg-foam/70" />
          <span>{eyebrow}</span>
          <span aria-hidden="true">·</span>
          <span className="text-latte font-medium">TS RERA: {SITE.reraNumber}</span>
        </p>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="flex flex-col gap-3 max-w-[780px]">
            <h1 className="h-display text-[clamp(30px,4.8vw,68px)] leading-[1.02] text-foam">
              {title}
              {emphasis ? (
                <>
                  {' '}
                  <em className="italic font-light text-latte">{emphasis}</em>
                </>
              ) : null}
            </h1>
            <p className="max-w-[60ch] text-xs sm:text-[15px] leading-relaxed text-foam/90">
              {description}
            </p>
          </div>

          <div className="shrink-0">
            <EnquireButton
              context={ctaContext}
              className="btn-light w-full sm:w-auto text-xs px-6 py-3.5 justify-center shadow-lg"
            >
              {ctaLabel}
            </EnquireButton>
          </div>
        </div>
      </div>
    </section>
  );
}
