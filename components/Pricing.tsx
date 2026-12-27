'use client';
import { useState } from 'react';
import { PRICING, UNITS, floorRise } from '@/lib/data';
import { useEnquiry } from './EnquiryProvider';

const inr = (n: number) => '₹' + Math.round(n).toLocaleString('en-IN');
const cr = (n: number) =>
  n >= 1e7 ? '₹' + (n / 1e7).toFixed(2) + ' Cr' : '₹' + (n / 1e5).toFixed(2) + ' L';

export default function Pricing() {
  const [eu, setEu] = useState(0);
  const [ef, setEf] = useState(0);
  const [floor, setFloor] = useState(25);
  const { open } = useEnquiry();

  const u = UNITS[eu];
  const v = u.v[Math.min(ef, u.v.length - 1)];
  const size = v.sq;
  const fr = floorRise(floor);
  const plc = v.f === 'East' ? PRICING.eastPlc : 0;

  const rows = [
    { k: 'Base price', s: '@ ₹9,000 / sq.ft', v: size * PRICING.base },
    { k: 'Floor rise', s: `₹${fr} / sq.ft at floor ${floor}`, v: fr * size },
    { k: 'Preferential location', s: plc ? 'East facing · ₹150 / sq.ft' : 'Standard', v: plc * size },
    { k: 'Infrastructure', s: '@ ₹250 / sq.ft', v: PRICING.infra * size },
    { k: 'Car parking', s: 'One covered slot', v: PRICING.parking },
    { k: 'Legal & documentation', s: 'Standard charges', v: PRICING.legal },
    { k: 'Caution deposit', s: 'Refundable corpus', v: PRICING.deposit },
  ];

  const total = rows.reduce((a, r) => a + r.v, 0);
  const pill = (on: boolean) =>
    `whitespace-nowrap rounded-full border px-3 py-1.5 sm:px-4 sm:py-2.5 text-xs transition-colors cursor-pointer ${
      on
        ? 'bg-foam text-merlot border-foam font-medium shadow-sm'
        : 'border-foam/30 text-foam hover:border-foam/70'
    }`;

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-title"
      className="w-full max-w-full overflow-hidden bg-merlot px-4 py-12 text-foam sm:px-8 lg:px-12 xl:px-16 2xl:px-20 lg:py-24"
    >
      <div className="w-full">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="eyebrow text-latte">Pricing</p>
            <h2
              id="pricing-title"
              className="h-display mt-2 sm:mt-4 text-[clamp(28px,3.8vw,56px)]"
            >
              DSR Infinity Price &amp; Cost Sheet Estimator.
            </h2>
          </div>
          <span className="text-[10px] sm:text-[11px] uppercase tracking-[.18em] text-latte">
            Indicative · excludes GST &amp; registration
          </span>
        </div>

        <div className="mt-6 sm:mt-10 grid gap-6 lg:grid-cols-2">
          {/* Interactive Price Estimator Controls */}
          <div className="flex flex-col gap-4 sm:gap-6 border border-foam/25 bg-foam/5 p-4 sm:p-7 lg:p-10 shadow-lg rounded-sm">
            {/* Typology Selector */}
            <fieldset className="flex flex-col gap-2">
              <legend className="mb-2 text-[10px] uppercase tracking-[.22em] text-latte">
                Residence Typology
              </legend>
              <div className="flex flex-wrap gap-1.5 sm:gap-2">
                {UNITS.map((x, i) => (
                  <button
                    key={x.id}
                    type="button"
                    onClick={() => {
                      setEu(i);
                      setEf(0);
                    }}
                    className={pill(i === eu)}
                  >
                    Unit {x.id} · {x.bhk}
                  </button>
                ))}
              </div>
            </fieldset>

            {/* Facing Selector */}
            <fieldset className="flex flex-col gap-2">
              <legend className="mb-2 text-[10px] uppercase tracking-[.22em] text-latte">
                Facing &amp; Layout
              </legend>
              <div className="flex flex-wrap gap-1.5 sm:gap-2">
                {u.v.map((x, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setEf(i)}
                    className={pill(i === ef)}
                  >
                    {u.id === 'A' ? `${x.f} · ${x.bhk}` : x.f}
                    {x.f === 'East' ? ' (+₹150 PLC)' : ''}
                  </button>
                ))}
              </div>
            </fieldset>

            {/* Floor Level Slider */}
            <label className="flex flex-col gap-2">
              <span className="flex items-baseline justify-between">
                <span className="text-[10px] uppercase tracking-[.22em] text-latte">
                  Floor level (G+49)
                </span>
                <span className="font-serif text-lg sm:text-2xl font-light text-foam">
                  Floor {floor}
                </span>
              </span>
              <input
                type="range"
                min={1}
                max={49}
                value={floor}
                onChange={(e) => setFloor(+e.target.value)}
                className="h-2 w-full cursor-pointer accent-latte"
                aria-label="Floor level slider"
              />
              <div className="flex justify-between text-[9px] uppercase tracking-wider text-foam/60">
                <span>Podium (Fl 1)</span>
                <span>Mid (Fl 25)</span>
                <span>Crown (Fl 49)</span>
              </div>
            </label>

            {/* Total Price Display */}
            <div className="mt-auto flex flex-col gap-1 border-t border-foam/20 pt-4 sm:pt-6">
              <span className="text-[10px] uppercase tracking-[.22em] text-latte">
                Estimated investment · {size.toLocaleString('en-IN')} sq.ft
              </span>
              <output className="text-[clamp(34px,4.5vw,68px)] font-light leading-[.95] tabular-nums text-foam">
                {cr(total)}
              </output>
            </div>
          </div>

          {/* Cost Breakdown Sheet */}
          <div className="flex flex-col gap-4 bg-foam p-4 sm:p-7 text-merlot lg:p-10 shadow-lg rounded-sm">
            <div className="flex items-center justify-between border-b border-merlot/15 pb-2.5">
              <span className="text-[10px] sm:text-[11px] uppercase tracking-[.24em] text-taupe font-medium">
                Itemized Cost Breakdown
              </span>
              <span className="text-xs uppercase tracking-wider text-merlot font-medium">
                Unit {u.id} · {v.bhk}
              </span>
            </div>

            <dl className="divide-y divide-merlot/10">
              {rows.map((r) => (
                <div
                  key={r.k}
                  className="flex items-center justify-between gap-2.5 py-2 sm:py-3"
                >
                  <dt className="flex flex-col gap-0.5 min-w-0">
                    <span className="text-xs sm:text-[13px] font-normal truncate">{r.k}</span>
                    {r.s && <span className="text-[9px] sm:text-[11px] text-taupe truncate">{r.s}</span>}
                  </dt>
                  <dd className="whitespace-nowrap text-xs sm:text-base font-light tabular-nums text-right shrink-0">
                    {inr(r.v)}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-auto pt-3 border-t border-merlot/20 flex flex-col sm:flex-row items-center justify-between gap-3">
              <span className="text-xs text-taupe text-center sm:text-left">
                Includes parking &amp; amenities charges.
              </span>
              <button
                onClick={() => open(`Cost sheet · Unit ${u.id} · Floor ${floor}`, u.id)}
                className="btn-dark w-full sm:w-auto px-5 py-2.5 text-xs text-center justify-center"
              >
                Request detailed cost sheet
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
