'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ArrowRight } from 'lucide-react';
import { NAV } from '@/lib/data';
import EnquireButton from './EnquireButton';
import { useEnquiry } from './EnquiryProvider';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname() || '/';
  const { open } = useEnquiry();

  const isActive = (href: string) => {
    const cleanPath = pathname.endsWith('/') ? pathname : `${pathname}/`;
    const cleanHref = href.endsWith('/') ? href : `${href}/`;
    return cleanPath === cleanHref;
  };

  // Close mobile menu on resize or Esc
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    const handleResize = () => {
      if (window.innerWidth >= 1024) setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 w-full border-b border-merlot/15 bg-foam/95 px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 py-2.5 sm:py-3.5 backdrop-blur-md shadow-[0_2px_16px_rgba(52,13,26,0.06)]">
        <div className="flex w-full items-center justify-between gap-4">
          {/* Brand Zone */}
          <Link
            href="/"
            className="flex items-center gap-2 sm:gap-3 shrink-0 min-w-0"
            aria-label="DSR Infinity Kondapur home"
            onClick={() => setMobileMenuOpen(false)}
          >
            <span className="flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center bg-merlot pb-0.5 font-serif text-[22px] sm:text-[28px] leading-none text-latte shadow-sm shrink-0">
              ∞
            </span>
            <span className="flex flex-col min-w-0">
              <span className="font-serif text-base sm:text-xl md:text-2xl uppercase leading-none tracking-[.12em] sm:tracking-[.16em] text-merlot truncate">
                DSR Infinity
              </span>
              <span className="text-[7px] sm:text-[9px] uppercase tracking-[.18em] sm:tracking-[.26em] text-taupe truncate mt-0.5">
                Kondapur · Hyderabad
              </span>
            </span>
          </Link>

          {/* Desktop Nav Zone */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-4 xl:gap-6 text-xs uppercase tracking-[.15em]">
            <ul className="flex items-center gap-4 xl:gap-6">
              {NAV.map((n) => {
                const active = isActive(n.href);
                return (
                  <li key={n.href}>
                    <Link
                      href={n.href}
                      aria-current={active ? 'page' : undefined}
                      className={`py-1 transition-colors whitespace-nowrap font-medium ${
                        active
                          ? 'text-merlot border-b border-merlot'
                          : 'text-merlot/70 hover:text-merlot'
                      }`}
                    >
                      {n.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Actions Zone */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Desktop / Tablet Enquire CTA */}
            <div className="hidden sm:block">
              <EnquireButton className="btn-dark px-4 py-2 sm:px-5 sm:py-2.5 text-[11px] sm:text-xs">
                Enquire now
              </EnquireButton>
            </div>

            {/* Mobile Hamburger Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((o) => !o)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-merlot/25 text-merlot hover:bg-merlot/5 transition-colors shrink-0"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Layout spacer matching fixed header height */}
      <div className="h-[53px] sm:h-[69px] w-full shrink-0" aria-hidden="true" />

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Site Navigation"
          className="fixed inset-0 z-[60] lg:hidden flex flex-col bg-foam text-merlot animate-rise max-w-full overflow-hidden shadow-2xl"
        >
          {/* Drawer Header */}
          <div className="flex items-center justify-between border-b border-merlot/15 bg-foam px-4 py-3 sm:px-6">
            <Link
              href="/"
              className="flex items-center gap-2.5"
              onClick={() => setMobileMenuOpen(false)}
            >
              <span className="flex h-8 w-8 items-center justify-center bg-merlot pb-1 font-serif text-2xl leading-none text-latte">
                ∞
              </span>
              <span className="font-serif text-lg uppercase tracking-[.14em] text-merlot">
                DSR Infinity
              </span>
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close menu"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-merlot/30 bg-sand/70 text-merlot hover:bg-merlot hover:text-foam transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Drawer Navigation Links */}
          <nav className="flex-1 overflow-y-auto bg-foam px-5 py-6">
            <p className="eyebrow text-merlot/70 mb-3">Explore Residence</p>
            <ul className="flex flex-col divide-y divide-merlot/15">
              {NAV.map((n) => {
                const active = isActive(n.href);
                return (
                  <li key={n.href}>
                    <Link
                      href={n.href}
                      aria-current={active ? 'page' : undefined}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center justify-between py-3.5 text-base tracking-[.04em] transition-colors ${
                        active
                          ? 'font-semibold text-merlot-deep'
                          : 'font-medium text-merlot hover:text-merlot-deep'
                      }`}
                    >
                      <span>{n.label}</span>
                      <ArrowRight className="h-4 w-4 text-merlot/65" />
                    </Link>
                  </li>
                );
              })}
            </ul>

            {/* Quick Actions in Mobile Menu */}
            <div className="mt-6 flex flex-col gap-3 pt-6 border-t border-merlot/15">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  open('Mobile Menu Enquiry');
                }}
                className="btn-dark w-full py-3.5 text-xs text-center justify-center shadow-md"
              >
                Request Cost Sheet &amp; Floor Plans
              </button>
            </div>

            <div className="mt-6 text-center">
              <span className="text-[10px] uppercase tracking-[.2em] text-merlot/70">
                Narne Estates Road · Kondapur · Hyderabad
              </span>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
