import { SITE } from './site';
import { FAQ, UNITS, AMENITIES } from './data';

const addr = {
  '@type': 'PostalAddress',
  streetAddress: SITE.address.street,
  addressLocality: SITE.address.locality,
  addressRegion: SITE.address.region,
  postalCode: SITE.address.postalCode,
  addressCountry: SITE.address.country,
};

const geo = {
  '@type': 'GeoCoordinates',
  latitude: SITE.geo.lat,
  longitude: SITE.geo.lng,
};

export function buildSchema() {
  const baseUrl = `${SITE.url}/`;
  const id = (s: string) => `${SITE.url}/#${s}`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': id('website'),
        url: baseUrl,
        name: 'DSR Infinity Kondapur | Infinity by DSR Infra',
        alternateName: [
          'DSR Infinity',
          'DSR Infinity Kondapur',
          'Infinity by DSR Infra',
          'DSR Infinity Hyderabad',
        ],
        inLanguage: 'en-IN',
        publisher: { '@id': id('org') },
      },
      {
        '@type': 'WebPage',
        '@id': id('webpage'),
        url: baseUrl,
        name: SITE.title,
        description: SITE.description,
        inLanguage: 'en-IN',
        isPartOf: { '@id': id('website') },
        about: { '@id': id('project') },
        mainEntity: { '@id': id('project') },
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: `${SITE.url}/assets/images/exterior.jpg`,
          width: 1376,
          height: 768,
        },
        video: { '@id': id('hero-video') },
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['#hero-title', '#overview-title', '#plans-title', '#location-title', '#faq-title'],
        },
        datePublished: '2026-07-11',
        dateModified: '2026-12-26',
        breadcrumb: { '@id': id('breadcrumb') },
      },
      {
        '@type': 'Organization',
        '@id': id('org'),
        name: 'DSR Infra (DSR Group)',
        alternateName: ['DSR Infra', 'DSR Group', 'Infinity by DSR Infra', 'DSR Builders Hyderabad'],
        url: baseUrl,
        logo: {
          '@type': 'ImageObject',
          url: `${SITE.url}/icon.svg`,
        },
        address: addr,
        knowsAbout: [
          'DSR Infinity Kondapur',
          'Infinity by DSR Infra',
          'Luxury High-Rise Apartments in Kondapur',
          'Pancha Bhoota Five Elements Clubhouse Architecture',
          'West Hyderabad Residential Real Estate',
        ],
        areaServed: [
          { '@type': 'City', name: 'Hyderabad' },
          { '@type': 'Place', name: 'Kondapur, West Hyderabad' },
          { '@type': 'Place', name: 'Serilingampalle, Hyderabad' },
          { '@type': 'Place', name: 'HITEC City, Hyderabad' },
          { '@type': 'Place', name: 'Financial District, Hyderabad' },
        ],
      },
      {
        '@type': ['ApartmentComplex', 'Place'],
        '@id': id('project'),
        name: 'DSR Infinity Kondapur',
        alternateName: [
          'DSR Infinity',
          'Infinity by DSR Infra',
          'DSR Infinity by DSR Infra',
          'DSR Kondapur Apartments',
          'DSR Group Kondapur New Launch',
        ],
        description: SITE.description,
        url: baseUrl,
        address: addr,
        geo,
        containedInPlace: {
          '@type': 'Place',
          name: 'Kondapur, Serilingampalle, West Hyderabad, Telangana',
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Kondapur',
            addressRegion: 'Telangana',
            addressCountry: 'IN',
          },
        },
        hasMap: SITE.mapsUrl,
        numberOfAccommodationUnits: 2000,
        petsAllowed: true,
        image: [
          {
            '@type': 'ImageObject',
            url: `${SITE.url}/assets/images/exterior.jpg`,
            width: 1376,
            height: 768,
            caption: 'DSR Infinity Kondapur — Infinity by DSR Infra Sky Towers on Narne Estates Road',
          },
          {
            '@type': 'ImageObject',
            url: `${SITE.url}/assets/images/clubhouse.jpg`,
            width: 1376,
            height: 768,
            caption: '70,000 sq.ft. Five Elements Clubhouse at DSR Infinity Kondapur',
          },
          {
            '@type': 'ImageObject',
            url: `${SITE.url}/assets/images/living.jpg`,
            width: 1376,
            height: 768,
            caption: 'Luxury apartment living interiors at DSR Infinity Kondapur',
          },
        ],
        additionalProperty: [
          { '@type': 'PropertyValue', name: 'Land Parcel', value: '11 Acres' },
          { '@type': 'PropertyValue', name: 'Towers', value: '5 Sky Towers (G+38 / G+44 / G+49)' },
          { '@type': 'PropertyValue', name: 'Total Residences', value: '2,000 Units' },
          { '@type': 'PropertyValue', name: 'Saleable Area Range', value: '1,550 – 3,060 sq.ft.' },
          { '@type': 'PropertyValue', name: 'Clubhouse Area', value: '70,000 sq.ft. Five Elements (Pancha Bhoota) Clubhouse' },
          { '@type': 'PropertyValue', name: 'Starting Price', value: '₹1.55 Cr onwards + PLC' },
          { '@type': 'PropertyValue', name: 'Target Possession', value: '01 December 2031' },
          { '@type': 'PropertyValue', name: 'RERA Status', value: SITE.reraStatus },
        ],
        amenityFeature: AMENITIES.map((n) => ({
          '@type': 'LocationFeatureSpecification',
          name: n,
          value: true,
        })),
        containsPlace: UNITS.map((u) => ({
          '@type': 'Apartment',
          name: `DSR Infinity Unit ${u.id} — ${u.bhk} (${u.range})`,
          description: `Luxury ${u.bhk} residence at DSR Infinity Kondapur (Infinity by DSR Infra), West Hyderabad.`,
          floorSize: {
            '@type': 'QuantitativeValue',
            minValue: Math.min(...u.v.map((v) => v.sq)),
            maxValue: Math.max(...u.v.map((v) => v.sq)),
            unitCode: 'FTK',
          },
        })),
      },
      {
        '@type': 'VideoObject',
        '@id': id('hero-video'),
        name: 'DSR Infinity Kondapur — Five Elements Luxury Preview',
        description:
          'A 10-second showcase of DSR Infinity Kondapur (Infinity by DSR Infra): sunlit botanical gardens, glass-edged infinity pool, fitness and infrared wellness lounge, twilight sky-lounge, and sunrise rooftop yoga deck in West Hyderabad.',
        thumbnailUrl: `${SITE.url}/assets/images/exterior.jpg`,
        contentUrl: `${SITE.url}/assets/video/hero-preview.mp4`,
        embedUrl: baseUrl,
        uploadDate: '2026-12-26T00:00:00+05:30',
        duration: 'PT10S',
        encodingFormat: 'video/mp4',
        width: 1280,
        height: 720,
        publisher: { '@id': id('org') },
      },
      {
        '@type': 'RealEstateListing',
        '@id': id('listing'),
        name: 'DSR Infinity Kondapur — Infinity by DSR Infra (2.5, 3, 3.5 & 4 BHK)',
        description: SITE.description,
        url: baseUrl,
        datePosted: '2026-07-11',
        about: { '@id': id('project') },
        offers: {
          '@type': 'AggregateOffer',
          priceCurrency: 'INR',
          lowPrice: 15500000,
          highPrice: 34750000,
          offerCount: 5,
          priceSpecification: {
            '@type': 'UnitPriceSpecification',
            priceCurrency: 'INR',
            unitText: 'sq.ft',
            price: 9000,
          },
          availability: 'https://schema.org/PreOrder',
          seller: { '@id': id('org') },
        },
      },
      {
        '@type': 'FAQPage',
        '@id': id('faq'),
        mainEntity: FAQ.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: f.a,
          },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        '@id': id('breadcrumb'),
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'DSR Infinity Kondapur — Infinity by DSR Infra',
            item: baseUrl,
          },
        ],
      },
    ],
  };
}
