'use client';
import Image from 'next/image';
import { useState } from 'react';
import { X, ZoomIn, Download } from 'lucide-react';
import { UNITS } from '@/lib/data';
import { useEnquiry } from './EnquiryProvider';

export default function FloorPlans() {
  const [ui, setUi] = useState(4); // Default to Unit E (matches screenshot)
  const [vi, setVi] = useState(0); // Default to West facing
  const [zoom, setZoom] = useState(false);
  const { open } = useEnquiry();

  const u = UNITS[ui];
  const v = u.v[Math.min(vi, u.v.length - 1)];
  const alt = `Design Plan of DSR Infinity Kondapur (Infinity by DSR Infra) — Unit ${u.id} ${v.bhk} ${v.f} facing floor plan, ${v.sq.toLocaleString('en-IN')} sq.ft`;

  return (
    <section
      id="plans"
      aria-labelledby="plans-title"
      className="bg-foam px-4 py-12 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 lg:py-24 w-full"
    >
      <div id="design-plan" className="scroll-mt-24" />
      <div id="design-plans" className="scroll-mt-24" />
      {/* Section Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 sm:pb-12">
        <div className="flex flex-col gap-3">
          <p className="eyebrow text-taupe">Design Plan of DSR Infinity · Master Plan &amp; Layouts</p>
          <h2
            id="plans-title"
            className="font-serif text-[clamp(34px,4.8vw,72px)] font-light leading-[1.02] text-merlot"
          >
            DSR Infinity Floor Plans —<br />
            <em className="italic font-light">1,880 to 3,060 sq.ft., 14 layouts.</em>
          </h2>
        </div>
        <p className="max-w-[34ch] text-xs sm:text-sm leading-relaxed text-taupe lg:text-right lg:mb-1">
          Select a residence, then its facing. Every drawing is the dimensioned plan from the sales kit.
        </p>
      </div>

      {/* Mobile/Tablet Horizontal Unit Selector Tabs */}
      <div className="flex lg:hidden gap-2 overflow-x-auto pb-3 scrollbar-none -mx-4 px-4 sm:mx-0 sm:px-0 mb-5">
        {UNITS.map((x, i) => {
          const selected = i === ui;
          return (
            <button
              key={x.id}
              role="tab"
              aria-selected={selected}
              onClick={() => {
                setUi(i);
                setVi(0);
              }}
              className={`flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-xs transition-all ${
                selected
                  ? 'bg-[#2a0815] text-foam border-[#2a0815] shadow-md font-medium'
                  : 'bg-white text-merlot border-merlot/25 hover:border-merlot/60'
              }`}
            >
              <span className="font-serif text-base leading-none">Unit {x.id}</span>
              <span className="opacity-80 text-[10px] uppercase tracking-wider">
                {x.bhk}
              </span>
            </button>
          );
        })}
      </div>

      {/* Main Grid: Left Typologies Sidebar + Right Floor Plan Card */}
      <div className="grid items-start gap-6 lg:gap-8 lg:grid-cols-[300px_minmax(0,1fr)] xl:grid-cols-[340px_minmax(0,1fr)] w-full">
        {/* Left Column: Vertical Typologies List (matches screenshot) */}
        <div
          className="hidden lg:flex flex-col border-t border-merlot/25"
          role="tablist"
          aria-label="Residence Typologies"
        >
          {UNITS.map((x, i) => {
            const isSelected = i === ui;
            return (
              <button
                key={x.id}
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setUi(i);
                  setVi(0);
                }}
                className={`flex items-center justify-between border-b border-merlot/20 px-5 py-5 text-left transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#2a0815] text-foam shadow-sm'
                    : 'bg-transparent text-merlot hover:bg-merlot/5'
                }`}
              >
                <div className="flex items-center gap-5">
                  <span className="font-serif text-[40px] font-light leading-none w-8 text-center shrink-0">
                    {x.id}
                  </span>
                  <div className="flex flex-col gap-0.5">
                    <span
                      className={`text-[10px] uppercase tracking-[.22em] font-medium ${
                        isSelected ? 'text-foam/80' : 'text-taupe'
                      }`}
                    >
                      {x.bhk}
                    </span>
                    <span
                      className={`text-[15px] font-light leading-tight ${
                        isSelected ? 'text-foam' : 'text-merlot'
                      }`}
                    >
                      {x.range}
                    </span>
                  </div>
                </div>
                <span
                  className={`text-base font-light pl-2 shrink-0 transition-transform ${
                    isSelected ? 'text-foam translate-x-0.5' : 'text-merlot/30'
                  }`}
                >
                  →
                </span>
              </button>
            );
          })}
        </div>

        {/* Right Column: Clean White Floor Plan Card (matches screenshot) */}
        <div className="flex flex-col border border-merlot/20 bg-white shadow-lg rounded-[2px] overflow-hidden">
          {/* Top Bar: Facing Toggle Capsule on Left, Plan Index on Right */}
          <div className="flex items-center justify-between border-b border-[#eae4d9] px-5 py-4 sm:px-8 sm:py-5">
            {/* Pill Capsule for Facings */}
            <div className="inline-flex items-center rounded-full border border-merlot/25 p-1 bg-white">
              {u.v.map((x, i) => {
                const active = i === vi;
                return (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setVi(i)}
                    className={`rounded-full px-4 sm:px-5 py-1.5 text-[11px] font-medium uppercase tracking-[.18em] transition-all cursor-pointer ${
                      active
                        ? 'bg-[#2a0815] text-foam shadow-sm'
                        : 'text-merlot hover:text-black'
                    }`}
                  >
                    {x.f}
                  </button>
                );
              })}
            </div>

            {/* Plan Counter */}
            <span className="text-[10px] sm:text-[11px] uppercase tracking-[.24em] text-taupe font-medium">
              PLAN {String(v.pg).padStart(2, '0')} OF 14
            </span>
          </div>

          {/* Blueprint Drawing Viewport */}
          <div
            onClick={() => setZoom(true)}
            className="group relative flex aspect-[16/11] sm:aspect-[1.5/1] w-full cursor-zoom-in items-center justify-center p-4 sm:p-8 md:p-12 bg-white"
            title="Click to view full screen"
          >
            <div className="relative h-full w-full max-h-[560px]">
              <Image
                src={`/assets/images/plans/dsr-infinity-kondapur-3BHK-Apartments-plan-${v.pg}.webp`}
                alt={alt}
                fill
                sizes="(min-width: 1024px) 70vw, 100vw"
                className="object-contain transition-transform duration-300 group-hover:scale-[1.01]"
              />
            </div>
          </div>

          {/* 4-Column Beige Ribbon / Table (matches screenshot) */}
          <div className="grid grid-cols-2 md:grid-cols-4 border-t border-[#e2dcd0] bg-[#f4eee4]">
            {/* Residence */}
            <div className="flex flex-col gap-1 border-r border-b md:border-b-0 border-[#e2dcd0] px-5 py-4 sm:px-7 sm:py-5">
              <span className="text-[10px] uppercase tracking-[.2em] text-[#7d7168] font-medium">
                RESIDENCE
              </span>
              <span className="font-serif text-2xl sm:text-[28px] font-light text-[#2a0815] leading-tight">
                Unit {u.id}
              </span>
            </div>

            {/* Configuration */}
            <div className="flex flex-col gap-1 border-b md:border-b-0 md:border-r border-[#e2dcd0] px-5 py-4 sm:px-7 sm:py-5">
              <span className="text-[10px] uppercase tracking-[.2em] text-[#7d7168] font-medium">
                CONFIGURATION
              </span>
              <span className="font-serif text-2xl sm:text-[28px] font-light text-[#2a0815] leading-tight">
                {v.bhk}
              </span>
            </div>

            {/* Saleable Area */}
            <div className="flex flex-col gap-1 border-r border-[#e2dcd0] px-5 py-4 sm:px-7 sm:py-5">
              <span className="text-[10px] uppercase tracking-[.2em] text-[#7d7168] font-medium">
                SALEABLE AREA
              </span>
              <span className="font-serif text-2xl sm:text-[28px] font-light text-[#2a0815] leading-tight">
                {v.sq.toLocaleString('en-IN')} sq.ft
              </span>
            </div>

            {/* Facing */}
            <div className="flex flex-col gap-1 px-5 py-4 sm:px-7 sm:py-5">
              <span className="text-[10px] uppercase tracking-[.2em] text-[#7d7168] font-medium">
                FACING
              </span>
              <span className="font-serif text-2xl sm:text-[28px] font-light text-[#2a0815] leading-tight">
                {v.f}
              </span>
            </div>
          </div>

          {/* Bottom Action Footer (matches screenshot) */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#eae4d9] px-5 py-4 sm:px-8 sm:py-5 bg-white">
            <span className="text-xs text-[#7d7168]">
              Click the plan to view full screen.
            </span>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setZoom(true)}
                className="rounded-full border border-[#2a0815]/30 px-6 py-2 text-xs uppercase tracking-[.14em] text-[#2a0815] hover:border-[#2a0815] hover:bg-merlot/5 transition-colors font-medium"
              >
                ENLARGE
              </button>
              <button
                type="button"
                onClick={() => open(`Unit ${u.id} · ${v.f} Facing · Floor Plan & Cost Sheet`, u.id)}
                className="rounded-full bg-[#2a0815] px-6 py-2 text-xs uppercase tracking-[.14em] text-[#f6f3e8] hover:bg-[#3d0e20] transition-colors font-medium shadow-sm"
              >
                GET COST SHEET
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Crawlable Unit Size & Configuration Matrix for Buyers, Search & AI Overviews */}
      <div className="mt-8 sm:mt-10 overflow-x-auto border border-merlot/20 bg-white rounded-[2px] shadow-sm">
        <table className="w-full text-left border-collapse text-xs sm:text-sm">
          <caption className="sr-only">
            DSR Infinity Kondapur 3, 3.5 and 4 BHK Unit Sizes and Facings Breakdown
          </caption>
          <thead>
            <tr className="border-b border-merlot/20 bg-[#f4eee4] text-[10px] uppercase tracking-[.2em] text-[#7d7168]">
              <th scope="col" className="px-4 py-3.5 font-medium">Unit Series</th>
              <th scope="col" className="px-4 py-3.5 font-medium">Configuration</th>
              <th scope="col" className="px-4 py-3.5 font-medium">Saleable Area</th>
              <th scope="col" className="px-4 py-3.5 font-medium">Vastu Facings</th>
              <th scope="col" className="px-4 py-3.5 font-medium text-right">Floor Plan</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-merlot/15 text-merlot">
            {UNITS.map((unit, idx) => {
              const uniqueFacings = Array.from(new Set(unit.v.map((item) => item.f))).join(', ');
              const exactSizes = Array.from(new Set(unit.v.map((item) => item.sq)))
                .map((s) => `${s.toLocaleString('en-IN')} sq.ft`)
                .join(' / ');
              return (
                <tr key={unit.id} className="hover:bg-foam/60 transition-colors">
                  <th scope="row" className="px-4 py-3.5 font-serif text-base font-normal whitespace-nowrap">
                    Unit {unit.id}
                  </th>
                  <td className="px-4 py-3.5 whitespace-nowrap">{unit.bhk}</td>
                  <td className="px-4 py-3.5 tabular-nums whitespace-nowrap font-medium">{exactSizes}</td>
                  <td className="px-4 py-3.5 text-taupe">{uniqueFacings}</td>
                  <td className="px-4 py-3.5 text-right whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => {
                        setUi(idx);
                        setVi(0);
                      }}
                      className="text-[11px] uppercase tracking-[.16em] text-merlot underline underline-offset-4 hover:text-merlot-deep font-medium"
                    >
                      View Plan
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Fullscreen High-Resolution Zoom Modal */}
      {zoom && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Enlarged floor plan view"
          className="fixed inset-0 z-[80] flex items-center justify-center bg-merlot-deep/95 p-2 sm:p-6 backdrop-blur-md"
          onClick={() => setZoom(false)}
        >
          {/* Top Control Bar */}
          <div
            className="absolute top-3 left-3 right-3 sm:top-5 sm:right-6 sm:left-6 flex items-center justify-between z-20 pointer-events-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2 rounded-full bg-foam/90 px-4 py-1.5 text-xs text-merlot backdrop-blur-sm shadow-lg font-medium">
              <span>Unit {u.id} · {v.bhk} · {v.f} Facing</span>
              <span className="opacity-40">|</span>
              <span>{v.sq.toLocaleString('en-IN')} sq.ft</span>
            </div>

            <button
              type="button"
              onClick={() => setZoom(false)}
              aria-label="Close enlarged floor plan"
              className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-foam text-merlot shadow-xl hover:bg-latte transition-colors cursor-pointer"
            >
              <X className="h-5 w-5 sm:h-6 sm:w-6" />
            </button>
          </div>

          {/* Zoomable Image Container */}
          <div
            className="relative h-[85vh] w-full max-w-[1400px] overflow-auto rounded bg-white p-2 sm:p-6 shadow-2xl flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[1905/1347] w-full min-h-[300px]">
              <Image
                src={`/assets/images/plans/dsr-infinity-kondapur-3BHK-Apartments-plan-${v.pg}.webp`}
                alt={alt}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
