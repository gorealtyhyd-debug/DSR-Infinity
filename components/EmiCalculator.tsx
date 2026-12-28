'use client';

import { useMemo, useState } from 'react';
import { Calculator } from 'lucide-react';
import EnquireButton from './EnquireButton';

const UNIT_PRESETS = [
  { label: 'Unit A · 3 BHK (1,880 sq.ft.)', priceLakhs: 179 },
  { label: 'Unit C · 3 BHK Lux (2,090 sq.ft.)', priceLakhs: 198 },
  { label: 'Unit D · 3.5 BHK (2,575 sq.ft.)', priceLakhs: 243 },
  { label: 'Unit E · 4 BHK (3,060 sq.ft.)', priceLakhs: 288 },
];

function formatInr(amount: number): string {
  if (amount >= 10000000) {
    return `₹${(amount / 10000000).toFixed(2)} Cr`;
  }
  if (amount >= 100000) {
    return `₹${(amount / 100000).toFixed(2)} L`;
  }
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

export default function EmiCalculator() {
  const [priceLakhs, setPriceLakhs] = useState<number>(179);
  const [downPaymentPct, setDownPaymentPct] = useState<number>(20);
  const [interestRate, setInterestRate] = useState<number>(8.5);
  const [tenureYears, setTenureYears] = useState<number>(20);

  const result = useMemo(() => {
    const propertyPrice = priceLakhs * 100000;
    const downPayment = (propertyPrice * downPaymentPct) / 100;
    const loanAmount = Math.max(0, propertyPrice - downPayment);
    const monthlyRate = interestRate / 12 / 100;
    const months = tenureYears * 12;

    let emi = 0;
    if (monthlyRate === 0) {
      emi = loanAmount / months;
    } else {
      const factor = Math.pow(1 + monthlyRate, months);
      emi = (loanAmount * monthlyRate * factor) / (factor - 1);
    }

    const totalPayment = emi * months;
    const totalInterest = Math.max(0, totalPayment - loanAmount);
    const principalShare = totalPayment > 0 ? Math.round((loanAmount / totalPayment) * 100) : 100;

    return {
      propertyPrice,
      downPayment,
      loanAmount,
      emi,
      totalInterest,
      totalPayment,
      principalShare,
    };
  }, [priceLakhs, downPaymentPct, interestRate, tenureYears]);

  return (
    <div className="border border-merlot/20 bg-white rounded-[2px] shadow-sm overflow-hidden">
      <div className="border-b border-merlot/15 bg-sand/70 px-5 py-4 sm:px-7 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <Calculator className="h-4 w-4 text-merlot shrink-0" />
          <span className="text-[11px] uppercase tracking-[.2em] text-merlot font-medium">
            Interactive Home Loan &amp; EMI Estimator
          </span>
        </div>
        <span className="text-[11px] text-taupe">
          Pre-approved by SBI, HDFC, ICICI, Axis &amp; Kotak (up to 80–90% LTV)
        </span>
      </div>

      <div className="grid gap-8 p-5 sm:p-7 lg:grid-cols-[1.15fr_0.85fr] items-start">
        {/* Controls Column */}
        <div className="flex flex-col gap-6">
          {/* Unit Presets */}
          <div className="flex flex-col gap-2.5">
            <span className="text-[10px] uppercase tracking-[.2em] text-taupe font-medium">
              Quick Unit Presets (Indicative Pre-Tax Value)
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {UNIT_PRESETS.map((preset) => {
                const active = priceLakhs === preset.priceLakhs;
                return (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => setPriceLakhs(preset.priceLakhs)}
                    className={`border px-3 py-2.5 text-left text-xs transition-colors rounded-[2px] ${
                      active
                        ? 'border-merlot bg-merlot text-foam font-medium'
                        : 'border-merlot/20 bg-foam/70 text-merlot hover:border-merlot'
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Property Value Slider */}
          <label className="flex flex-col gap-2">
            <div className="flex items-center justify-between text-xs sm:text-sm">
              <span className="font-medium text-merlot">Property Value</span>
              <span className="font-serif text-xl text-merlot tabular-nums">
                {formatInr(result.propertyPrice)}
              </span>
            </div>
            <input
              type="range"
              min={155}
              max={350}
              step={1}
              value={priceLakhs}
              onChange={(e) => setPriceLakhs(Number(e.target.value))}
              className="w-full accent-merlot cursor-pointer"
            />
            <div className="flex justify-between text-[10px] uppercase tracking-[.14em] text-taupe">
              <span>₹1.55 Cr</span>
              <span>₹2.50 Cr</span>
              <span>₹3.50 Cr</span>
            </div>
          </label>

          {/* Down Payment % */}
          <label className="flex flex-col gap-2">
            <div className="flex items-center justify-between text-xs sm:text-sm">
              <span className="font-medium text-merlot">Down Payment ({downPaymentPct}%)</span>
              <span className="font-serif text-xl text-merlot tabular-nums">
                {formatInr(result.downPayment)}
              </span>
            </div>
            <input
              type="range"
              min={10}
              max={40}
              step={5}
              value={downPaymentPct}
              onChange={(e) => setDownPaymentPct(Number(e.target.value))}
              className="w-full accent-merlot cursor-pointer"
            />
            <div className="flex justify-between text-[10px] uppercase tracking-[.14em] text-taupe">
              <span>10%</span>
              <span>20% Standard</span>
              <span>40%</span>
            </div>
          </label>

          {/* Interest Rate & Tenure */}
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="flex flex-col gap-2">
              <div className="flex items-center justify-between text-xs sm:text-sm">
                <span className="font-medium text-merlot">Interest Rate (p.a.)</span>
                <span className="font-serif text-xl text-merlot tabular-nums">
                  {interestRate.toFixed(2)}%
                </span>
              </div>
              <input
                type="range"
                min={7.5}
                max={11.0}
                step={0.1}
                value={interestRate}
                onChange={(e) => setInterestRate(Number(e.target.value))}
                className="w-full accent-merlot cursor-pointer"
              />
              <div className="flex justify-between text-[10px] uppercase tracking-[.14em] text-taupe">
                <span>7.5%</span>
                <span>9.0%</span>
                <span>11.0%</span>
              </div>
            </label>

            <label className="flex flex-col gap-2">
              <div className="flex items-center justify-between text-xs sm:text-sm">
                <span className="font-medium text-merlot">Loan Tenure</span>
                <span className="font-serif text-xl text-merlot tabular-nums">
                  {tenureYears} yrs
                </span>
              </div>
              <input
                type="range"
                min={10}
                max={30}
                step={1}
                value={tenureYears}
                onChange={(e) => setTenureYears(Number(e.target.value))}
                className="w-full accent-merlot cursor-pointer"
              />
              <div className="flex justify-between text-[10px] uppercase tracking-[.14em] text-taupe">
                <span>10 yrs</span>
                <span>20 yrs</span>
                <span>30 yrs</span>
              </div>
            </label>
          </div>
        </div>

        {/* Summary Output Panel */}
        <div className="flex flex-col gap-5 border border-merlot/20 bg-merlot-deep p-6 text-foam rounded-[2px]">
          <div>
            <p className="text-[10px] uppercase tracking-[.22em] text-latte">
              Estimated Monthly EMI
            </p>
            <p className="mt-1 font-serif text-[clamp(34px,4vw,48px)] leading-none font-light text-foam tabular-nums">
              ₹{Math.round(result.emi).toLocaleString('en-IN')}
              <span className="text-sm font-sans text-foam/75"> / month</span>
            </p>
          </div>

          {/* Principal vs Interest Visual Bar */}
          <div className="flex flex-col gap-2">
            <div className="h-2.5 w-full overflow-hidden rounded-[2px] bg-foam/15 flex">
              <div
                className="bg-latte transition-all"
                style={{ width: `${result.principalShare}%` }}
                aria-hidden="true"
              />
              <div
                className="bg-foam/40 transition-all"
                style={{ width: `${100 - result.principalShare}%` }}
                aria-hidden="true"
              />
            </div>
            <div className="flex justify-between text-[10px] uppercase tracking-[.14em] text-foam/80">
              <span>Principal ({result.principalShare}%)</span>
              <span>Interest ({100 - result.principalShare}%)</span>
            </div>
          </div>

          <dl className="divide-y divide-foam/15 border-t border-foam/15 text-xs sm:text-sm">
            <div className="flex justify-between py-2.5">
              <dt className="text-foam/75">Home Loan Amount</dt>
              <dd className="font-medium text-foam tabular-nums">{formatInr(result.loanAmount)}</dd>
            </div>
            <div className="flex justify-between py-2.5">
              <dt className="text-foam/75">Down Payment ({downPaymentPct}%)</dt>
              <dd className="font-medium text-foam tabular-nums">{formatInr(result.downPayment)}</dd>
            </div>
            <div className="flex justify-between py-2.5">
              <dt className="text-foam/75">Total Interest Payable</dt>
              <dd className="font-medium text-latte tabular-nums">{formatInr(result.totalInterest)}</dd>
            </div>
            <div className="flex justify-between py-2.5">
              <dt className="text-foam/75">Total Repayment</dt>
              <dd className="font-medium text-foam tabular-nums">{formatInr(result.totalPayment)}</dd>
            </div>
          </dl>

          <p className="text-[11px] leading-relaxed text-foam/70">
            Indicative calculation for planning purposes. Under Construction-Linked Plans (CLP), pre-EMI applies only on disbursed tranches until possession.
          </p>

          <EnquireButton
            context={`Guide EMI Calculator · ${formatInr(result.propertyPrice)} (${tenureYears}y @ ${interestRate}%)`}
            className="btn-light w-full justify-center text-xs py-3.5"
          >
            Get Bank Loan &amp; CLP Schedule
          </EnquireButton>
        </div>
      </div>
    </div>
  );
}
