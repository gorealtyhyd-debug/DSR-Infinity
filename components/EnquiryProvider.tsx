'use client';
import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { X, ChevronDown } from 'lucide-react';
import { UNITS } from '@/lib/data';
import { submitLeadToPrivyr } from '@/lib/crm';
import { generateLeadId } from '@/lib/metaPixel';

type Ctx = { open: (context?: string, unit?: string) => void };
const EnquiryCtx = createContext<Ctx>({ open: () => {} });
export const useEnquiry = () => useContext(EnquiryCtx);

const SUBMITTED_STORAGE_KEY = 'dsr_enquiry_submitted';

function hasSubmittedEnquiry(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(SUBMITTED_STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

export function EnquiryProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [state, setState] = useState<{ on: boolean; ctx: string; unit: string; sent: boolean }>({
    on: false,
    ctx: 'ENQUIRY',
    unit: 'Not decided yet',
    sent: false,
  });
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<string>('');
  const interactedOnPageRef = useRef(false);

  const open = useCallback((ctx = 'ENQUIRY', unit?: string) => {
    interactedOnPageRef.current = true;
    setState((s) => ({ on: true, ctx, unit: unit ?? s.unit, sent: false }));
  }, []);

  const close = useCallback(() => {
    interactedOnPageRef.current = true;
    setState((s) => ({ ...s, on: false }));
  }, []);

  // Prevent background scroll when modal is open
  useEffect(() => {
    if (!state.on) {
      document.body.style.overflow = '';
      return;
    }
    const k = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    window.addEventListener('keydown', k);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', k);
      document.body.style.overflow = '';
    };
  }, [state.on, close]);

  // Auto-open modal after 8 seconds if user has not submitted the form
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const currentPath = pathname || window.location.pathname || '/';
    if (currentPath.startsWith('/thank-you')) {
      return;
    }

    interactedOnPageRef.current = false;

    if (hasSubmittedEnquiry()) return;

    const timer = window.setTimeout(() => {
      if (hasSubmittedEnquiry() || interactedOnPageRef.current) return;
      open('Enquiry · Floor Plans & Pricing');
    }, 8000);

    return () => window.clearTimeout(timer);
  }, [open, pathname]);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const unitType = String(data.unit || '').trim();
    const budgetRange = String(data.budget || '').trim();

    const res = await submitLeadToPrivyr({
      name: String(data.name || '').trim(),
      email: String(data.email || '').trim(),
      phone: String(data.phone || '').trim(),
      unitType,
      budgetRange,
      message: String(data.message || '').trim(),
      source: `DSR Infinity - ${state.ctx}`,
    });

    const r = res as { ok?: boolean; success?: boolean };
    const accepted = r.ok ?? r.success ?? true;

    // Mark as submitted so form is NEVER auto-opened again for this user!
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(SUBMITTED_STORAGE_KEY, 'true');
      } catch {}
    }

    setFeedback(res.message);
    setSubmitting(false);
    setState((s) => ({ ...s, on: false, sent: true }));

    if (typeof window === 'undefined') return;

    const leadId = generateLeadId();
    const params = new URLSearchParams();
    if (unitType) params.set('unit', unitType);
    if (budgetRange) params.set('budget', budgetRange);
    if (state.ctx) params.set('source', state.ctx);
    params.set('lead_id', leadId);
    const thankYouUrl = `/thank-you/?${params.toString()}`;

    let redirected = false;
    const goToThankYou = () => {
      if (redirected) return;
      redirected = true;
      window.location.assign(thankYouUrl);
    };

    if (!accepted) {
      goToThankYou();
      return;
    }

    // Lead tracking (Google Tag Manager GTM-55SGVL43)
    const w = window as unknown as { dataLayer?: Record<string, unknown>[] };
    w.dataLayer = w.dataLayer || [];
    w.dataLayer.push({
      event: 'dsr_enquiry_submitted',
      lead_id: leadId,
      unit_type: unitType,
      budget: budgetRange,
      eventCallback: goToThankYou,
      eventTimeout: 2000,
    });
    setTimeout(goToThankYou, 2000);
  }

  return (
    <EnquiryCtx.Provider value={{ open }}>
      {children}

      {/* Modal Dialog */}
      {state.on && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Enquire about DSR Infinity"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-3 sm:p-4 backdrop-blur-[2px]"
          onClick={close}
        >
          <div
            className="relative max-h-[95vh] w-full max-w-[440px] animate-rise overflow-y-auto bg-[#F6F3EE] p-5 sm:p-7 shadow-2xl rounded-sm border border-[#E3DDD3]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Circular Close Button */}
            <button
              type="button"
              aria-label="Close enquiry dialog"
              onClick={close}
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-merlot/25 text-merlot/80 hover:bg-merlot hover:text-foam transition-colors"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Header: Square Dark Box + DSR INFINITY / ENQUIRY */}
            <div className="flex items-center gap-3.5 pb-4 border-b border-merlot/15 pr-10">
              <div className="flex h-12 w-12 items-center justify-center bg-[#2B0917] text-latte shadow-sm shrink-0">
                <span className="font-serif text-2xl leading-none">∞</span>
              </div>
              <div className="flex flex-col">
                <h3 className="font-serif text-[22px] sm:text-[24px] uppercase leading-none tracking-[.18em] text-[#2B0917]">
                  DSR INFINITY
                </h3>
                <span className="text-[10px] uppercase tracking-[.25em] text-[#7A6B62] font-medium mt-1">
                  ENQUIRY
                </span>
              </div>
            </div>

            {state.sent ? (
              <div className="flex flex-col gap-4 py-6">
                <div className="border border-merlot/20 bg-white/70 p-4 text-xs sm:text-sm leading-relaxed text-[#2B0917]">
                  {feedback ||
                    'Thank you! Your enquiry has been received. Our sales specialist will contact you shortly with the cost sheet and live availability.'}
                </div>
                <button
                  type="button"
                  onClick={close}
                  className="w-full rounded-full bg-[#2B0917] py-3.5 text-xs uppercase tracking-[0.2em] text-white hover:bg-[#1A050E] transition-colors"
                >
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={submit} className="flex flex-col gap-3.5 pt-4">
                {/* NAME */}
                <div>
                  <label className="block text-[10.5px] font-normal uppercase tracking-[0.2em] text-[#7A6B62] mb-1">
                    NAME
                  </label>
                  <input
                    name="name"
                    required
                    autoComplete="name"
                    placeholder="Your full name"
                    className="w-full border border-[#D6CEC4] bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#2B0917] placeholder:text-[#9C8F85] focus:border-[#2B0917] focus:bg-white outline-none rounded-[1px] transition-colors"
                  />
                </div>

                {/* NUMBER & MAIL (Two-Column) */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10.5px] font-normal uppercase tracking-[0.2em] text-[#7A6B62] mb-1">
                      NUMBER
                    </label>
                    <input
                      name="phone"
                      type="tel"
                      required
                      autoComplete="tel"
                      placeholder="+91 00000 00000"
                      className="w-full border border-[#D6CEC4] bg-[#FAF8F4] px-3 py-2.5 text-sm text-[#2B0917] placeholder:text-[#9C8F85] focus:border-[#2B0917] focus:bg-white outline-none rounded-[1px] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-[10.5px] font-normal uppercase tracking-[0.2em] text-[#7A6B62] mb-1">
                      MAIL
                    </label>
                    <input
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="you@example.com"
                      className="w-full border border-[#D6CEC4] bg-[#FAF8F4] px-3 py-2.5 text-sm text-[#2B0917] placeholder:text-[#9C8F85] focus:border-[#2B0917] focus:bg-white outline-none rounded-[1px] transition-colors"
                    />
                  </div>
                </div>

                {/* UNIT TYPE */}
                <div>
                  <label className="block text-[10.5px] font-normal uppercase tracking-[0.2em] text-[#7A6B62] mb-1">
                    UNIT TYPE
                  </label>
                  <div className="relative">
                    <select
                      name="unit"
                      defaultValue={state.unit === '-' ? 'Not decided yet' : state.unit}
                      className="w-full appearance-none border border-[#D6CEC4] bg-[#FAF8F4] px-3.5 py-2.5 pr-8 text-sm text-[#2B0917] focus:border-[#2B0917] focus:bg-white outline-none rounded-[1px] transition-colors cursor-pointer"
                    >
                      <option value="Not decided yet">Not decided yet</option>
                      {UNITS.map((u) => (
                        <option key={u.id} value={`Unit ${u.id} — ${u.bhk}`}>
                          Unit {u.id} — {u.bhk} ({u.range})
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#2B0917]/70" />
                  </div>
                </div>

                {/* BUDGET RANGE */}
                <div>
                  <label className="block text-[10.5px] font-normal uppercase tracking-[0.2em] text-[#7A6B62] mb-1">
                    BUDGET RANGE
                  </label>
                  <div className="relative">
                    <select
                      name="budget"
                      defaultValue="₹1.55 – 2.00 Cr"
                      className="w-full appearance-none border border-[#D6CEC4] bg-[#FAF8F4] px-3.5 py-2.5 pr-8 text-sm text-[#2B0917] focus:border-[#2B0917] focus:bg-white outline-none rounded-[1px] transition-colors cursor-pointer"
                    >
                      <option value="₹1.55 – 2.00 Cr">₹1.55 – 2.00 Cr</option>
                      <option value="₹2.00 – 2.50 Cr">₹2.00 – 2.50 Cr</option>
                      <option value="₹2.50 – 3.00 Cr">₹2.50 – 3.00 Cr</option>
                      <option value="₹3.00 Cr and above">₹3.00 Cr and above</option>
                      <option value="Open — advise me">Open — advise me</option>
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#2B0917]/70" />
                  </div>
                </div>

                {/* MESSAGE */}
                <div>
                  <label className="block text-[10.5px] font-normal uppercase tracking-[0.2em] text-[#7A6B62] mb-1">
                    MESSAGE
                  </label>
                  <textarea
                    name="message"
                    rows={3}
                    placeholder="Anything you’d like us to know"
                    className="w-full border border-[#D6CEC4] bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#2B0917] placeholder:text-[#9C8F85] focus:border-[#2B0917] focus:bg-white outline-none rounded-[1px] transition-colors resize-y"
                  />
                </div>

                {/* SUBMIT BUTTON */}
                <button
                  type="submit"
                  disabled={submitting}
                  className="mt-2 w-full rounded-full bg-[#2B0917] hover:bg-[#1A050E] py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-white shadow-md transition-all active:scale-[0.99] disabled:opacity-60 cursor-pointer"
                >
                  {submitting ? 'SUBMITTING...' : 'SUBMIT ENQUIRY'}
                </button>

                {/* CONSENT NOTICE */}
                <p className="text-[11px] text-[#7A6B62] leading-snug">
                  By submitting you agree to be contacted about DSR Infinity Kondapur.
                </p>
              </form>
            )}
          </div>
        </div>
      )}
    </EnquiryCtx.Provider>
  );
}
