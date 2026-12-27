export const NAV = [
  { href: '#overview', label: 'Overview' },
  { href: '#wings', label: 'Five wings' },
  { href: '#design-plan', label: 'Design Plan' },
  { href: '#amenities', label: 'Amenities' },
  { href: '#location', label: 'Location' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#faq', label: 'FAQ' },
];

export const FACTS = [
  { k: 'Developer', v: 'DSR Infra (DSR Group)' },
  { k: 'Location', v: 'Narne Estates Road, Kondapur, Hyderabad 500084' },
  { k: 'Land area', v: '11 acres' },
  { k: 'Residences', v: '2,000' },
  { k: 'Towers', v: '5 towers, G+38 / G+44 / G+49' },
  { k: 'Configurations', v: '3, 3.5 & 4 BHK' },
  { k: 'Unit sizes', v: '1,880 – 3,060 sq.ft. saleable' },
  { k: 'Clubhouse', v: '70,000 sq.ft. Five Elements clubhouse' },
  { k: 'Starting price', v: '₹1.55 Cr onwards + PLC' },
  { k: 'TS RERA No.', v: 'P02400011218' },
  { k: 'Possession', v: 'Target 01 December 2031' },
  { k: 'Status', v: 'New launch — EOI open' },
];

export const HIGHLIGHTS = [
  { title: '11-acre address', body: 'Five sky towers set in landscaped parkland, with residences from 1,880 to 3,060 sq.ft.' },
  { title: '2,000 residences', body: '3, 3.5 and 4 BHK homes rising to G+49 floors.' },
  { title: '70,000 sq.ft clubhouse', body: 'A double-height wellness sanctuary with hydrotherapy pools and cryo pods.' },
  { title: 'Five elemental wings', body: 'Earth, Water, Fire, Space and Air — each shaping a dedicated wing.' },
  { title: 'Air & sky decks', body: 'High-altitude decks with sunrise yoga lawns and breathing observatories.' },
  { title: 'Vastu orientations', body: 'East, West and North facing plans for maximum daylight and airflow.' },
];

export type Wing = { key: 'earth' | 'water' | 'fire' | 'space' | 'air'; label: string; sk: string; short: string; title: string; desc: string; amenities: string[] };
export const WINGS: Wing[] = [
  { key: 'earth', label: 'Earth', sk: 'Prithvi', short: 'Gardens & canopy', title: 'Greenery & botanical canopy', desc: 'Landscaped like a continuous park — 11 acres curated with dense tree cover, botanical gardens and quiet walking paths between the towers.', amenities: ['Landscaped courtyards across 11 acres', 'Tree-lined jogging & walking trails', 'Zen garden pockets between towers'] },
  { key: 'water', label: 'Water', sk: 'Jala', short: 'Pools & hydrotherapy', title: 'Hydrotherapy & water sanctuary', desc: 'Beyond lap swimming — pools engineered for recovery, contrast therapy and aquatic meditation inside the double-height clubhouse.', amenities: ['Infinity sky pool', 'Double-height hydrotherapy pool', 'Hot thermal plunge pool', 'Aquatic relaxation loungers'] },
  { key: 'fire', label: 'Fire', sk: 'Agni', short: 'Strength & heat', title: 'Engineered strength & thermal pods', desc: 'A wing for high-intensity training, infrared detox pods and guided athletic conditioning.', amenities: ['State-of-the-art gym suite', 'Infrared sauna detox pods', 'AI-assisted smart training pods', 'Dedicated HIIT zone'] },
  { key: 'space', label: 'Space', sk: 'Akasha', short: 'Stillness & stars', title: 'Observatory & silent meditation', desc: 'An experimental sanctuary dedicated to stillness, celestial observation and deep mental focus.', amenities: ['Star lounge suite', 'Lunar walk installation', 'Cryotherapy chambers', 'Silent meditation pods'] },
  { key: 'air', label: 'Air', sk: 'Vayu', short: 'Sky decks & breath', title: 'Sky deck & breathing sanctuary', desc: 'High-altitude wellness decks designed for open breezes, sunrise yoga and atmospheric clarity.', amenities: ['Sunrise yoga deck & meditation lawns', 'Aromatherapy oxygen lounge', 'Open-air sky breathing observatory'] },
];

export type Variant = { f: 'North' | 'East' | 'West'; bhk: string; sq: number; pg: number };
export type Unit = { id: string; bhk: string; range: string; v: Variant[] };
export const UNITS: Unit[] = [
  { id: 'A', bhk: '3 BHK', range: '1,880 sq.ft', v: [{ f: 'North', bhk: '3 BHK', sq: 1880, pg: 10 }, { f: 'East', bhk: '3 BHK', sq: 1880, pg: 11 }, { f: 'West', bhk: '3 BHK', sq: 1880, pg: 12 }, { f: 'East', bhk: '3 BHK', sq: 1880, pg: 13 }, { f: 'North', bhk: '3 BHK', sq: 1880, pg: 14 }] },
  { id: 'B', bhk: '3 BHK', range: '1,899 sq.ft', v: [{ f: 'West', bhk: '3 BHK', sq: 1899, pg: 8 }, { f: 'East', bhk: '3 BHK', sq: 1899, pg: 9 }] },
  { id: 'C', bhk: '3 BHK Luxury', range: '2,056 – 2,299 sq.ft', v: [{ f: 'West', bhk: '3 BHK', sq: 2056, pg: 5 }, { f: 'East', bhk: '3 BHK', sq: 2090, pg: 6 }, { f: 'North', bhk: '3 BHK', sq: 2299, pg: 7 }] },
  { id: 'D', bhk: '3.5 BHK', range: '2,575 sq.ft', v: [{ f: 'West', bhk: '3.5 BHK', sq: 2575, pg: 3 }, { f: 'East', bhk: '3.5 BHK', sq: 2575, pg: 4 }] },
  { id: 'E', bhk: '4 BHK Sky Suite', range: '3,060 sq.ft', v: [{ f: 'West', bhk: '4 BHK', sq: 3060, pg: 1 }, { f: 'East', bhk: '4 BHK', sq: 3060, pg: 2 }] },
];

export const FEATURED = [
  { img: '/assets/images/clubhouse.webp', pos: 'center', tag: 'Clubhouse · Ground + 1', name: 'Five Elements Clubhouse', body: '70,000 sq.ft. of double-height wellness — pools, lounges, gym and banquet under one roof.' },
  { img: '/assets/images/exterior.webp', pos: '50% 94%', tag: 'Podium · Water wing', name: 'Infinity Pool', body: 'A glass-edged infinity pool along the podium, framed by palms and lit for evenings.' },
  { img: '/assets/images/clubhouse.webp', pos: '50% 88%', tag: 'Clubhouse · Water wing', name: 'Hydrotherapy Pool', body: 'Recovery pools with thermal plunge and aquatic relaxation loungers.' },
  { img: '/assets/images/living.webp', pos: 'center', tag: 'Clubhouse · Space wing', name: 'Mini Theatre & Lounge', body: 'A private screening lounge and star lounge for quiet evenings.' },
  { img: '/assets/images/exterior.webp', pos: '50% 0%', tag: 'Rooftop · Air wing', name: 'Sky Decks', body: 'Sunrise yoga decks and breathing observatories high above Kondapur.' },
  { img: '/assets/images/exterior.webp', pos: '6% 96%', tag: '11 acres · Earth wing', name: 'Landscaped Parkland', body: 'Tree-lined trails, gardens, play lawns and an amphitheatre between five towers.' },
];

export const AMENITIES = ['Central park', 'Clubhouse', 'Infinity pool', 'Swimming pool', 'Hydrotherapy pool', 'Gymnasium', 'Infrared sauna', 'Mini theatre', 'Banquet hall', 'Co-working spaces', 'Indoor games', 'Star lounge', 'Multi-purpose court', 'Net cricket', 'Tennis court', 'Basketball', 'Badminton', 'Skating rink', 'Kids play area', 'Jogging track', 'Pet park', 'Temple complex', 'Amphitheatre', 'Sunrise yoga deck', 'Oxygen lounge'];

export const LOCATION = [
  { k: 'HITEC City', v: '10 mins' }, { k: 'Financial District', v: '15 mins' }, { k: 'KIMS Hospitals', v: '5 mins' }, { k: 'GSM Mall', v: '6 mins' },
  { k: 'Lingampalli railway station', v: '7 mins' }, { k: 'University of Hyderabad', v: '8 mins' }, { k: 'ORR junction', v: '10 mins' }, { k: 'RGIA airport', v: '35 mins' },
];

export const FAQ = [
  { q: 'Who is the developer behind Infinity by DSR Infra (DSR Infinity Kondapur)?', a: 'DSR Infinity Kondapur — also known as Infinity by DSR Infra — is developed by DSR Infra (DSR Group), one of South India’s established luxury residential builders with landmark high-rise communities across Hyderabad and Bengaluru.' },
  { q: 'What configurations and prices are offered at DSR Infinity Kondapur?', a: 'DSR Infinity Kondapur offers 3, 3.5 and 4 BHK residences from 1,880 to 3,060 sq.ft. saleable across five sky towers (G+38/44/49) — exact sizes: 1,880 sq.ft (Unit A), 1,899 sq.ft (Unit B), 2,056 / 2,090 / 2,299 sq.ft (Unit C), 2,575 sq.ft (Unit D), and 3,060 sq.ft (Unit E) — with pricing starting at ₹1.55 Cr onwards + PLC.' },
  { q: 'Where can I check the Design Plan of DSR Infinity and floor plans?', a: 'All 14 dimensioned Vastu-compliant layouts across Units A, B, C, D and E (East, West and North facing) are available in the Design Plan of DSR Infinity section above, along with instant PDF brochure and cost sheet requests.' },
  { q: 'When is possession of DSR Infinity?', a: 'Target possession is 01 December 2031. Ground development and foundation work are underway as of July 2026.' },
  { q: 'Where exactly is DSR Infinity located?', a: 'DSR Infinity Kondapur is located on Narne Estates Road, Serilingampalle, Kondapur, Hyderabad 500084 — about 6 minutes to GSM Mall, 7 minutes to Lingampalli station and 10 minutes to HITEC City.' },
  { q: 'What is in the Five Elements clubhouse?', a: 'A 70,000 sq.ft. double-height clubhouse with 25+ amenities across Earth, Water, Fire, Space and Air wings — infinity pool, hydrotherapy pool, gym, mini theatre, co-working suites, banquet hall and temple complex.' },
  { q: 'Is the project approved for home loans?', a: 'Yes — pre-approved by SBI, HDFC, ICICI, Axis, Kotak, Bank of Baroda, Citi and Union Bank. Construction-linked plans allow up to 90% loan eligibility.' },
  { q: 'Is there any brokerage?', a: 'No. You connect directly with authorised representatives for baseline builder pricing — 0% brokerage and priority unit selection.' },
  { q: 'What is the RERA registration number for DSR Infinity Kondapur?', a: 'DSR Infinity Kondapur is registered under Telangana RERA with registration number P02400011218. Buyers can verify all statutory approvals on the official Telangana RERA portal (rera.telangana.gov.in).' },
];

export const PRICING = { base: 9000, infra: 250, parking: 400000, legal: 30000, deposit: 50000, eastPlc: 150 };
export const floorRise = (f: number) => (f <= 9 ? 0 : f <= 19 ? (f - 9) * 30 : 300 + (f - 19) * 50);
