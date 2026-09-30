import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-merlot px-6 text-center text-foam">
      <span className="font-serif text-7xl text-latte">∞</span>
      <h1 className="font-serif text-4xl font-light">Page not found</h1>
      <Link href="/" className="btn-light">Back to DSR Infinity</Link>
    </main>
  );
}
