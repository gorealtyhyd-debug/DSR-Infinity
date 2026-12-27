'use client';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { AMENITIES, FEATURED } from '@/lib/data';

export default function Amenities() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % FEATURED.length), 6000);
    return () => clearInterval(t);
  }, []);

  const f = FEATURED[i];

  return (
    <section
      id="amenities"
      aria-labelledby="amenities-title"
      className="w-full max-w-full overflow-hidden bg-merlot px-4 py-12 text-foam sm:px-8 lg:px-12 xl:px-16 2xl:px-20 lg:py-24"
    >
      <div className="w-full">
        <p className="text-[10px] uppercase tracking-eyebrow text-latte">Amenities</p>
        <div className="mt-2 sm:mt-3.5 flex flex-wrap items-end justify-between gap-3 sm:gap-4">
          <h2
            id="amenities-title"
            className="h-display text-[clamp(28px,4.4vw,64px)]"
          >
            25+ Luxury Amenities, <em className="italic">inside the gates</em>
          </h2>
          <span className="text-[10px] sm:text-[11px] tracking-[.2em] text-foam/75">
            <span className="text-foam font-medium">0{i + 1}</span> / 0{FEATURED.length}
          </span>
        </div>

        {/* Featured Amenity Stage */}
        <div className="relative mt-6 sm:mt-8 min-h-[300px] sm:min-h-[440px] aspect-[16/10] sm:aspect-[2.05/1] w-full overflow-hidden bg-merlot-deep shadow-2xl rounded-sm">
          {FEATURED.map((x, k) => (
            <Image
              key={k}
              src={x.img}
              alt={`${x.name} at DSR Infinity Kondapur`}
              fill
              sizes="100vw"
              className="object-cover transition-opacity duration-1000"
              style={{ objectPosition: x.pos, opacity: k === i ? 1 : 0 }}
            />
          ))}
          <div className="absolute inset-0 bg-gradient-to-t from-merlot-deep/95 via-merlot-deep/45 to-transparent" />

          {/* Carousel Prev/Next Navigation Controls */}
          <div className="absolute top-3 right-3 sm:top-1/2 sm:-translate-y-1/2 sm:right-6 sm:left-6 flex justify-between pointer-events-none z-10 gap-2">
            <button
              onClick={() => setI((i + FEATURED.length - 1) % FEATURED.length)}
              aria-label="Previous amenity"
              className="pointer-events-auto flex h-9 w-9 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-foam/60 bg-merlot-deep/60 text-foam backdrop-blur-sm hover:bg-foam hover:text-merlot transition-colors"
            >
              ←
            </button>
            <button
              onClick={() => setI((i + 1) % FEATURED.length)}
              aria-label="Next amenity"
              className="pointer-events-auto flex h-9 w-9 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-foam/60 bg-merlot-deep/60 text-foam backdrop-blur-sm hover:bg-foam hover:text-merlot transition-colors"
            >
              →
            </button>
          </div>

          {/* Amenity Description Overlay */}
          <div className="absolute bottom-4 left-4 right-4 sm:bottom-10 sm:left-10 flex max-w-[560px] flex-col items-start gap-2 sm:gap-3 z-10">
            <span className="whitespace-nowrap border border-foam/60 px-2.5 py-1 text-[8px] sm:text-[9px] uppercase tracking-[.22em] bg-merlot-deep/50 backdrop-blur-sm">
              {f.tag}
            </span>
            <h3 className="font-serif text-[clamp(24px,3.8vw,56px)] font-light leading-none">
              {f.name}
            </h3>
            <p className="text-xs sm:text-sm leading-relaxed text-foam/90 max-w-[50ch]">
              {f.body}
            </p>
          </div>
        </div>

        {/* Amenity Carousel Thumbnails */}
        <div className="mt-3.5 sm:mt-5 flex gap-2 overflow-x-auto pb-2 scrollbar-none w-full">
          {FEATURED.map((x, k) => (
            <button
              key={k}
              onClick={() => setI(k)}
              aria-label={`Select ${x.name}`}
              className={`relative h-12 w-16 sm:h-16 sm:w-24 shrink-0 overflow-hidden border transition-all rounded-xs ${
                k === i ? 'border-foam opacity-100 scale-[1.02] shadow-md' : 'border-foam/25 opacity-50 hover:opacity-80'
              }`}
            >
              <Image
                src={x.img}
                alt=""
                fill
                sizes="96px"
                className="object-cover"
                style={{ objectPosition: x.pos }}
              />
            </button>
          ))}
        </div>

        {/* Comprehensive Amenities Tag Cloud */}
        <div className="mt-8 sm:mt-12 pt-6 sm:pt-8 border-t border-foam/20">
          <p className="eyebrow text-latte mb-3.5">Complete Sanctuary Features</p>
          <ul className="flex flex-wrap gap-1.5 sm:gap-2.5" aria-label="All amenities">
            {AMENITIES.map((a) => (
              <li
                key={a}
                className="whitespace-nowrap rounded-full border border-foam/25 bg-foam/5 px-3 py-1.5 sm:px-3.5 sm:py-2 text-[10px] sm:text-[11px] tracking-wide text-foam/90 hover:border-foam/60 transition-colors"
              >
                {a}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
