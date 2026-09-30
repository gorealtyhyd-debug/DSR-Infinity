import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, Jost } from 'next/font/google';
import './globals.css';
import { SITE } from '@/lib/site';
import { EnquiryProvider } from '@/components/EnquiryProvider';

const serif = Cormorant_Garamond({ subsets: ['latin'], weight: ['300', '400', '500'], style: ['normal', 'italic'], variable: '--font-serif', display: 'swap' });
const sans = Jost({ subsets: ['latin'], weight: ['300', '400', '500'], variable: '--font-sans', display: 'swap' });

export const viewport: Viewport = { themeColor: '#340D1A', width: 'device-width', initialScale: 1 };

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: SITE.title, template: '%s | DSR Infinity Kondapur' },
  description: SITE.description,
  keywords: ['DSR Infinity', 'DSR Infinity Kondapur', 'luxury apartments Kondapur', '3 BHK Kondapur', '4 BHK Kondapur', 'new launch Hyderabad', 'Narne Estates Road', 'flats near HITEC City', 'DSR Group Hyderabad', 'gated community Kondapur'],
  alternates: { canonical: '/' },
  openGraph: { type: 'website', url: SITE.url, siteName: SITE.name, title: SITE.title, description: SITE.description, locale: SITE.locale, images: [{ url: '/assets/images/exterior.jpg', width: 1600, height: 900, alt: 'DSR Infinity sky towers, Kondapur' }] },
  twitter: { card: 'summary_large_image', title: SITE.title, description: SITE.description, images: ['/assets/images/exterior.jpg'] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
  category: 'Real Estate',
  other: {
    'geo.region': SITE.address.regionCode,
    'geo.placename': `${SITE.address.locality}, ${SITE.address.city}`,
    'geo.position': `${SITE.geo.lat};${SITE.geo.lng}`,
    ICBM: `${SITE.geo.lat}, ${SITE.geo.lng}`,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <EnquiryProvider>{children}</EnquiryProvider>
      </body>
    </html>
  );
}
