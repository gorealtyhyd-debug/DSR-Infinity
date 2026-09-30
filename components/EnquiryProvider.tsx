'use client';
import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { UNITS } from '@/lib/data';

type Ctx = { open: (context?: string, unit?: string) => void };
const EnquiryCtx = createContext<Ctx>({ open: () => {} });
export const useEnquiry = () => useContext(EnquiryCtx);

const field = 'w-full border border-merlot/30 bg-foam px-3.5 py-3 text-[15px] text-merlot outline-none focus:border-merlot normal-case tracking-normal';
const label = 'flex flex-col gap-2 text-[10px] uppercase tracking-[.22em] text-taupe';

export function EnquiryProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<{ on: boolean; ctx: string; unit: string; sent: boolean }>({ on: false, ctx: 'Enquiry', unit: '-', sent: false });
  const open = useCallback((ctx = 'Enquiry', unit?: string) => setState((s) => ({ on: true, ctx, unit: unit ?? s.unit, sent: false })), []);
  const close = () => setState((s) => ({ ...s, on: false }));
  useEffect(() => { const k = (e: KeyboardEvent) => e.key === 'Escape' && close(); window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k); }, []);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT;
    if (endpoint) { try { await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ ...data, context: state.ctx }) }); } catch {} }
    setState((s) => ({ ...s, sent: true }));
  }

  return (
    <EnquiryCtx.Provider value={{ open }}>
      {children}
      {state.on && (
        <div role="dialog" aria-modal="true" aria-label="Enquire about DSR Infinity" className="fixed inset-0 z-[90] flex items-center justify-center bg-merlot-deep/60 p-4 backdrop-blur-sm" onClick={close}>
          <div className="relative max-h-[92vh] w-full max-w-[520px] animate-rise overflow-y-auto border border-merlot/25 bg-foam p-6 sm:p-10" onClick={(e) => e.stopPropagation()}>
            <button aria-label="Close" onClick={close} className="absolute right-3.5 top-3.5 h-9 w-9 rounded-full border border-merlot/30 text-merlot hover:bg-merlot hover:text-foam">✕</button>
            <div className="mb-6 flex items-center gap-4 border-b border-merlot/20 pb-5">
              <span className="flex h-[54px] w-[54px] items-center justify-center bg-merlot pb-1 font-serif text-4xl text-latte">∞</span>
              <div className="flex flex-col gap-1">
                <span className="font-serif text-[28px] uppercase leading-none tracking-[.16em]">DSR Infinity</span>
                <span className="text-[9px] uppercase tracking-[.3em] text-taupe">{state.ctx}</span>
              </div>
            </div>
            {state.sent ? (
              <div className="flex flex-col gap-4">
                <p className="border border-merlot/25 bg-sand p-5 text-sm leading-relaxed">Thank you — our sales team will call you shortly to share live inventory and confirm a site visit slot.</p>
                <button onClick={close} className="btn-dark self-start">Close</button>
              </div>
            ) : (
              <form onSubmit={submit} className="flex flex-col gap-4">
                <label className={label}>Name<input name="name" required placeholder="Your full name" className={field} /></label>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className={label}>Number<input name="phone" type="tel" required placeholder="+91 00000 00000" className={field} /></label>
                  <label className={label}>Mail<input name="email" type="email" required placeholder="you@example.com" className={field} /></label>
                </div>
                <label className={label}>Unit type
                  <select name="unit" defaultValue={state.unit} className={field}>
                    {UNITS.map((u) => <option key={u.id} value={u.id}>Unit {u.id} · {u.range} · {u.bhk}</option>)}
                    <option value="-">Not decided yet</option>
                  </select>
                </label>
                <label className={label}>Budget range
                  <select name="budget" className={field}><option>₹1.45 – 2.00 Cr</option><option>₹2.00 – 2.50 Cr</option><option>₹2.50 – 3.00 Cr</option><option>₹3.00 Cr and above</option><option>Open — advise me</option></select>
                </label>
                <label className={label}>Message<textarea name="message" rows={3} placeholder="Anything you'd like us to know" className={field} /></label>
                <button type="submit" className="btn-dark mt-2">Submit enquiry</button>
                <span className="text-[11px] leading-relaxed text-taupe">By submitting you agree to be contacted about DSR Infinity Kondapur.</span>
              </form>
            )}
          </div>
        </div>
      )}
    </EnquiryCtx.Provider>
  );
}
