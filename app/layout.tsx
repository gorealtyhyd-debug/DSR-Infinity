import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, Jost } from 'next/font/google';
import './globals.css';
import { SITE } from '@/lib/site';
import {
  META_PIXEL_BASE_SCRIPT,
  META_PIXEL_NOSCRIPT_PAGEVIEW_SRC,
} from '@/lib/metaPixel';
import { EnquiryProvider } from '@/components/EnquiryProvider';

const GTM_ID = 'GTM-55SGVL43';

const serif = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
});

const sans = Jost({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-sans',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#340D1A',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(`${SITE.url}/`),
  title: {
    default: SITE.title,
    template: '%s | DSR Infinity Kondapur',
  },
  description: SITE.description,
  applicationName: 'DSR Infinity Kondapur',
  authors: [{ name: SITE.developer, url: `${SITE.url}/` }],
  creator: SITE.developer,
  publisher: SITE.developer,
  keywords: [
    'DSR Infinity',
    'DSR Infinity Kondapur',
    'Infinity Kondapur',
    'Infinity by DSR Kondapur',
    'Infinity by DSR Infra',
    'DSR Infinity RERA P02400011218',
    'DSR Infra Kondapur',
    'DSR Group Hyderabad',
    'DSR Infinity floor plans',
    'Design Plan of DSR Infinity',
    'DSR Infinity price',
    'DSR Infinity Kondapur brochure',
    'DSR Infinity Narne Estates Road',
    'luxury apartments in Kondapur',
    'gated community in Kondapur',
    '3 BHK flats in Kondapur',
    '4 BHK apartments in Kondapur',
    'new launch apartments West Hyderabad',
  ],
  alternates: {
    canonical: `${SITE.url}/`,
    languages: {
      'en-IN': `${SITE.url}/`,
      'x-default': `${SITE.url}/`,
    },
  },
  openGraph: {
    type: 'website',
    url: `${SITE.url}/`,
    siteName: 'DSR Infinity Kondapur | Infinity by DSR Infra',
    title: SITE.title,
    description:
      'Explore DSR Infinity Kondapur (TS RERA P02400011218) by DSR Infra — 2,000 luxury 3, 3.5 & 4 BHK apartments (1,880–3,060 sq.ft.) from ₹1.55 Cr onwards + PLC.',
    locale: SITE.locale,
    images: [
      {
        url: `${SITE.url}/assets/images/exterior.jpg`,
        width: 1376,
        height: 768,
        alt: 'DSR Infinity Kondapur — Infinity by DSR Infra Sky Towers on Narne Estates Road',
      },
      {
        url: `${SITE.url}/assets/images/clubhouse.jpg`,
        width: 1376,
        height: 768,
        alt: '70,000 sq.ft. Five Elements Clubhouse at DSR Infinity Kondapur',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE.title,
    description:
      'TS RERA P02400011218: Luxury 3, 3.5 & 4 BHK apartments (1,880–3,060 sq.ft.) at DSR Infinity Kondapur by DSR Infra. Starting ₹1.55 Cr onwards + PLC.',
    images: [`${SITE.url}/assets/images/exterior.jpg`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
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
      <head>
        <link rel="preload" as="image" href="/assets/images/exterior.webp" type="image/webp" fetchPriority="high" />
        <link rel="alternate" type="text/plain" href="/llms.txt" title="DSR Infinity Kondapur — LLM Summary" />
        {/* Meta Pixel Code */}
        <script
          id="meta-pixel-base"
          dangerouslySetInnerHTML={{ __html: META_PIXEL_BASE_SCRIPT }}
        />
        {/* End Meta Pixel Code */}
      </head>
      <body className="w-full max-w-full overflow-x-hidden m-0 p-0 min-h-screen">
        <noscript
          dangerouslySetInnerHTML={{
            __html: `<img height="1" width="1" style="display:none" src="${META_PIXEL_NOSCRIPT_PAGEVIEW_SRC}" alt="" />`,
          }}
        />
        <script
          id="gtm"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`,
          }}
        />
        <noscript
          dangerouslySetInnerHTML={{
            __html: `<iframe src="https://www.googletagmanager.com/ns.html?id=${GTM_ID}" height="0" width="0" style="display:none;visibility:hidden"></iframe>`,
          }}
        />
        <EnquiryProvider>{children}</EnquiryProvider>
      </body>
    </html>
  );
}
