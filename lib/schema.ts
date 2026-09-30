import { SITE } from './site';
import { FAQ, UNITS, AMENITIES } from './data';

const addr = { '@type': 'PostalAddress', streetAddress: SITE.address.street, addressLocality: `${SITE.address.locality}, ${SITE.address.city}`, addressRegion: SITE.address.region, postalCode: SITE.address.postalCode, addressCountry: SITE.address.country };
const geo = { '@type': 'GeoCoordinates', latitude: SITE.geo.lat, longitude: SITE.geo.lng };

export function buildSchema() {
  const id = (s: string) => `${SITE.url}/#${s}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebSite', '@id': id('website'), url: SITE.url, name: SITE.name, inLanguage: 'en-IN', publisher: { '@id': id('org') } },
      { '@type': 'Organization', '@id': id('org'), name: SITE.developer, url: SITE.url, logo: `${SITE.url}/icon.svg` },
      {
        '@type': ['ApartmentComplex', 'Place'], '@id': id('project'), name: 'DSR Infinity', alternateName: 'DSR Infinity Kondapur',
        description: SITE.description, url: SITE.url, address: addr, geo,
        hasMap: `https://www.google.com/maps?q=${SITE.geo.lat},${SITE.geo.lng}`,
        numberOfAccommodationUnits: 2000, petsAllowed: true,
        image: [`${SITE.url}/assets/images/exterior.jpg`, `${SITE.url}/assets/images/clubhouse.jpg`, `${SITE.url}/assets/images/living.jpg`],
        amenityFeature: AMENITIES.map((n) => ({ '@type': 'LocationFeatureSpecification', name: n, value: true })),
        containsPlace: UNITS.map((u) => ({
          '@type': 'Apartment', name: `Unit ${u.id} — ${u.bhk}`,
          floorSize: { '@type': 'QuantitativeValue', minValue: Math.min(...u.v.map((v) => v.sq)), maxValue: Math.max(...u.v.map((v) => v.sq)), unitCode: 'FTK' },
        })),
      },
      {
        '@type': 'RealEstateListing', '@id': id('listing'), name: 'DSR Infinity Kondapur — New Launch', url: SITE.url, datePosted: '2026-07-11',
        about: { '@id': id('project') },
        offers: { '@type': 'AggregateOffer', priceCurrency: 'INR', lowPrice: 14500000, highPrice: 30400000, availability: 'https://schema.org/PreOrder', seller: { '@id': id('org') } },
      },
      { '@type': 'FAQPage', '@id': id('faq'), mainEntity: FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
      { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Hyderabad', item: SITE.url }, { '@type': 'ListItem', position: 2, name: 'Kondapur', item: SITE.url }, { '@type': 'ListItem', position: 3, name: 'DSR Infinity', item: SITE.url }] },
    ],
  };
}
