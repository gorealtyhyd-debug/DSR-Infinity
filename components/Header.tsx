import Link from 'next/link';
import { NAV } from '@/lib/data';
import EnquireButton from './EnquireButton';

export default function Header() {
  return (
    <header className="sticky top-0 z-40 flex items-center justify-between gap-6 border-b border-merlot/15 bg-foam/90 px-4 py-3.5 backdrop-blur-md sm:px-8 lg:px-16">
      <Link href="/" className="flex items-center gap-3.5" aria-label="DSR Infinity Kondapur home">
        <span className="flex h-[46px] w-[46px] items-center justify-center bg-merlot pb-1 font-serif text-[32px] leading-none text-latte">∞</span>
        <span className="flex flex-col gap-0.5">
          <span className="font-serif text-2xl uppercase leading-none tracking-[.16em]">DSR Infinity</span>
          <span className="text-[9px] uppercase tracking-[.3em] text-taupe">Kondapur · Hyderabad</span>
        </span>
      </Link>
      <nav aria-label="Primary" className="flex items-center gap-7 text-xs uppercase tracking-[.16em]">
        <ul className="hidden items-center gap-7 xl:flex">
          {NAV.map((n) => <li key={n.href}><a href={n.href} className="hover:text-merlot-deep">{n.label}</a></li>)}
        </ul>
        <EnquireButton className="btn-dark px-5 py-3">Enquire now</EnquireButton>
      </nav>
    </header>
  );
}
