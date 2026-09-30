export const SITE = {
  name: 'DSR Infinity Kondapur',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://dsrinfinitykondapur.com',
  title: 'DSR Infinity Kondapur | 2.5, 3, 3.5 & 4 BHK Luxury Apartments from ₹1.45 Cr',
  description:
    'DSR Infinity, Kondapur, Hyderabad: 2,000 luxury 2.5–4 BHK residences (1,450–3,033 sq.ft.) in G+49 towers on 11 acres with a 70,000 sq.ft. Five Elements clubhouse. Prices from ₹1.45 Cr. Possession Dec 2031.',
  phone: '+91-00000-00000',
  email: 'sales@dsrinfinitykondapur.com',
  address: {
    street: 'Narne Estates Road, Serilingampalle',
    locality: 'Kondapur',
    city: 'Hyderabad',
    region: 'Telangana',
    regionCode: 'IN-TG',
    postalCode: '500084',
    country: 'IN',
  },
  // TODO: confirm exact site coordinates before launch
  geo: { lat: 17.4655, lng: 78.3565 },
  developer: 'DSR Group',
  locale: 'en_IN',
} as const;
