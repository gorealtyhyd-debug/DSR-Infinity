'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Search, X } from 'lucide-react';
import { FAQ_CATEGORIES } from '@/lib/data';
import EnquireButton from './EnquireButton';

export default function FaqDirectory() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [query, setQuery] = useState('');

  const normalizedQuery = query.trim().toLowerCase();

  const filteredCategories = useMemo(() => {
    return FAQ_CATEGORIES.filter((cat) => activeCategory === 'all' || cat.id === activeCategory)
      .map((cat) => {
        if (!normalizedQuery) return cat;
        const matchingItems = cat.items.filter(
          (item) =>
            item.q.toLowerCase().includes(normalizedQuery) ||
            item.a.toLowerCase().includes(normalizedQuery) ||
            cat.title.toLowerCase().includes(normalizedQuery)
        );
        return { ...cat, items: matchingItems };
      })
      .filter((cat) => cat.items.length > 0);
  }, [activeCategory, normalizedQuery]);

  const totalMatches = filteredCategories.reduce((sum, cat) => sum + cat.items.length, 0);

  return (
    <section
      aria-label="Categorized DSR Infinity Kondapur FAQs"
      className="w-full max-w-full bg-sand px-4 py-12 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 lg:py-20"
    >
      <div className="flex flex-col gap-8 lg:gap-12">
        {/* Filter & Search Bar */}
        <div className="flex flex-col gap-5 border-b border-merlot/15 pb-7">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <p className="eyebrow text-taupe">Buyer Knowledge Base</p>
              <h2 className="h-display mt-1.5 text-[clamp(26px,3.4vw,44px)] text-merlot">
                Explore Questions by Topic
              </h2>
            </div>

            {/* Search Input */}
            <div className="relative w-full lg:w-[340px]">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-taupe"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search RERA, parking, towers, Atom Design..."
                aria-label="Search DSR Infinity FAQs"
                className="w-full border border-merlot/25 bg-foam pl-10 pr-9 py-2.5 text-xs sm:text-sm text-merlot placeholder:text-taupe/70 focus:border-merlot focus:outline-none rounded-[2px]"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-taupe hover:text-merlot"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Category Filter Buttons */}
          <div
            role="tablist"
            aria-label="FAQ topic categories"
            className="flex flex-wrap items-center gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'all'}
              onClick={() => setActiveCategory('all')}
              className={`border px-3.5 py-2 text-[11px] uppercase tracking-[.14em] transition-colors rounded-[2px] ${
                activeCategory === 'all'
                  ? 'border-merlot bg-merlot text-foam font-medium'
                  : 'border-merlot/25 bg-foam text-merlot hover:border-merlot'
              }`}
            >
              All Topics ({FAQ_CATEGORIES.reduce((sum, c) => sum + c.items.length, 0)})
            </button>
            {FAQ_CATEGORIES.map((cat) => {
              const selected = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`border px-3.5 py-2 text-[11px] uppercase tracking-[.14em] transition-colors rounded-[2px] ${
                    selected
                      ? 'border-merlot bg-merlot text-foam font-medium'
                      : 'border-merlot/25 bg-foam text-merlot hover:border-merlot'
                  }`}
                >
                  {cat.title}
                </button>
              );
            })}
          </div>
        </div>

        {/* Categorized FAQ Accordions */}
        {filteredCategories.length === 0 ? (
          <div className="border border-merlot/20 bg-foam p-8 text-center rounded-[2px]">
            <p className="font-serif text-2xl text-merlot">No matching FAQs found</p>
            <p className="mt-2 text-xs sm:text-sm text-taupe">
              Try a different keyword or ask our authorised sales desk directly for project specifics.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setActiveCategory('all');
                }}
                className="border border-merlot/30 bg-white px-5 py-2.5 text-xs uppercase tracking-[.16em] text-merlot hover:bg-merlot hover:text-foam transition-colors rounded-[2px]"
              >
                Reset Filters
              </button>
              <EnquireButton context="FAQs Page · Custom Buyer Question" className="btn-dark text-xs">
                Ask Our Sales Team
              </EnquireButton>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-10 lg:gap-14">
            {filteredCategories.map((cat, catIdx) => (
              <div
                key={cat.id}
                id={cat.id}
                className="grid items-start gap-6 lg:gap-12 lg:grid-cols-[0.75fr_1.25fr] border-b border-merlot/15 pb-10 lg:pb-12 last:border-b-0 last:pb-0"
              >
                <div className="flex flex-col gap-2.5 lg:sticky lg:top-24">
                  <span className="eyebrow text-taupe">{cat.eyebrow}</span>
                  <h3 className="font-serif text-[clamp(24px,2.6vw,34px)] font-light leading-tight text-merlot">
                    {cat.title}
                  </h3>
                  <Link
                    href={cat.relatedHref}
                    className="mt-2 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[.16em] text-merlot font-medium underline underline-offset-4 hover:text-merlot-deep"
                  >
                    <span>{cat.relatedLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>

                <div className="border-t border-merlot/25 divide-y divide-merlot/15 bg-foam/60 px-4 sm:px-6 rounded-[2px]">
                  {cat.items.map((item, itemIdx) => (
                    <details
                      key={item.q}
                      open={catIdx === 0 && itemIdx === 0}
                      className="group"
                    >
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-4 sm:py-5 font-serif text-[clamp(17px,1.6vw,22px)] leading-snug text-merlot [&::-webkit-details-marker]:hidden hover:text-merlot-deep transition-colors">
                        <span className="font-light">{item.q}</span>
                        <span className="font-sans text-xl shrink-0 group-open:hidden text-taupe">+</span>
                        <span className="hidden font-sans text-xl shrink-0 group-open:inline text-merlot">–</span>
                      </summary>
                      <p className="pb-4 sm:pb-5 pr-2 sm:pr-8 text-xs sm:text-sm leading-relaxed text-taupe">
                        {item.a}
                      </p>
                    </details>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Bottom Summary & Sales Desk CTA */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 border border-merlot/20 bg-merlot-deep px-6 py-7 sm:px-8 sm:py-8 text-foam rounded-[2px]">
          <div className="flex flex-col gap-1.5 max-w-[58ch]">
            <p className="text-[10px] uppercase tracking-[.22em] text-latte">
              Showing {totalMatches} verified answers · 0% Brokerage Desk
            </p>
            <h3 className="font-serif text-2xl sm:text-3xl font-light text-foam">
              Need an official unit-wise cost sheet, stack availability, or RERA extract?
            </h3>
            <p className="text-xs sm:text-sm text-foam/85">
              Connect directly with authorised DSR Infinity Kondapur advisors for verified floor rise schedules, EOI terms, and guided site visits.
            </p>
          </div>
          <EnquireButton
            context="FAQs Page · Request Official Details"
            className="btn-light w-full md:w-auto justify-center text-xs px-6 py-3.5 shrink-0"
          >
            Request Brochure &amp; Cost Sheet
          </EnquireButton>
        </div>
      </div>
    </section>
  );
}
