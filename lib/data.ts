export const NAV = [
  { href: '/', label: 'Home' },
  { href: '/floor-plans/', label: 'Floor Plans' },
  { href: '/amenities/', label: 'Amenities' },
  { href: '/location/', label: 'Location' },
  { href: '/pricing/', label: 'Pricing' },
  { href: '/guide/', label: 'Guide' },
  { href: '/faqs/', label: 'FAQs' },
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
  { img: '/assets/images/dsr-infinity-kondapur-3BHK-Apartments-clubhouse.webp', pos: 'center', tag: 'Clubhouse · Ground + 1', name: 'Five Elements Clubhouse', body: '70,000 sq.ft. of double-height wellness — pools, lounges, gym and banquet under one roof.' },
  { img: '/assets/images/dsr-infinity-kondapur-3BHK-Apartments-exterior.webp', pos: '50% 94%', tag: 'Podium · Water wing', name: 'Infinity Pool', body: 'A glass-edged infinity pool along the podium, framed by palms and lit for evenings.' },
  { img: '/assets/images/dsr-infinity-kondapur-3BHK-Apartments-clubhouse.webp', pos: '50% 88%', tag: 'Clubhouse · Water wing', name: 'Hydrotherapy Pool', body: 'Recovery pools with thermal plunge and aquatic relaxation loungers.' },
  { img: '/assets/images/dsr-infinity-kondapur-3BHK-Apartments-living.webp', pos: 'center', tag: 'Clubhouse · Space wing', name: 'Mini Theatre & Lounge', body: 'A private screening lounge and star lounge for quiet evenings.' },
  { img: '/assets/images/dsr-infinity-kondapur-3BHK-Apartments-exterior.webp', pos: '50% 0%', tag: 'Rooftop · Air wing', name: 'Sky Decks', body: 'Sunrise yoga decks and breathing observatories high above Kondapur.' },
  { img: '/assets/images/dsr-infinity-kondapur-3BHK-Apartments-exterior.webp', pos: '6% 96%', tag: '11 acres · Earth wing', name: 'Landscaped Parkland', body: 'Tree-lined trails, gardens, play lawns and an amphitheatre between five towers.' },
];

export const AMENITIES = ['Central park', 'Clubhouse', 'Infinity pool', 'Swimming pool', 'Hydrotherapy pool', 'Gymnasium', 'Infrared sauna', 'Mini theatre', 'Banquet hall', 'Co-working spaces', 'Indoor games', 'Star lounge', 'Multi-purpose court', 'Net cricket', 'Tennis court', 'Basketball', 'Badminton', 'Skating rink', 'Kids play area', 'Jogging track', 'Pet park', 'Temple complex', 'Amphitheatre', 'Sunrise yoga deck', 'Oxygen lounge'];

export const LOCATION = [
  { k: 'HITEC City', v: '10 mins' }, { k: 'Financial District', v: '15 mins' }, { k: 'KIMS Hospitals', v: '5 mins' }, { k: 'GSM Mall', v: '6 mins' },
  { k: 'Lingampalli railway station', v: '7 mins' }, { k: 'University of Hyderabad', v: '8 mins' }, { k: 'ORR junction', v: '10 mins' }, { k: 'RGIA airport', v: '35 mins' },
];

export type FaqItem = { q: string; a: string };
export type FaqCategory = {
  id: string;
  title: string;
  eyebrow: string;
  relatedHref: string;
  relatedLabel: string;
  items: FaqItem[];
};

export const FAQ_CATEGORIES: FaqCategory[] = [
  {
    id: 'project-location',
    title: 'Project & Location Basics',
    eyebrow: '01 · Overview',
    relatedHref: '/location/',
    relatedLabel: 'View Location & Connectivity Map',
    items: [
      {
        q: 'Who is the developer behind Infinity by DSR Infra (DSR Infinity Kondapur)?',
        a: 'DSR Infinity Kondapur — also known as Infinity by DSR Infra — is developed by DSR Infrastructure Pvt. Ltd. (DSR Group), one of South India’s established luxury residential builders with landmark high-rise communities across Hyderabad and Bengaluru, on an 11-acre land parcel along Narne Estates Road in the Kondapur / Madinaguda (Serilingampalle) corridor right beside Vessella Woods.',
      },
      {
        q: 'What is the project structure and tower configuration?',
        a: 'DSR Infinity comprises 5 high-rise residential sky towers named after the Five Elements — Space, Earth, Fire, Water, and Air — engineered with 4 basement levels + stilt + 38 to 49 residential floors across an 11-acre masterplan.',
      },
      {
        q: 'Where is DSR Infinity located and how well connected is the site?',
        a: 'DSR Infinity is located on Narne Estates Road, Serilingampalle, Kondapur, Hyderabad 500084, right beside Vessella Woods. It sits 4 to 8 km from major IT hubs and transit corridors — including KIMS Hospital (4 km / 5 mins), GSM Mall (6 mins), Lingampalli railway station (7 mins), CHIREC International School and University of Hyderabad (8 mins), HITEC City (5 km / 10 mins), Raidurg Metro (6 km), Gachibowli, and the Financial District (8 km / 15 mins).',
      },
    ],
  },
  {
    id: 'configurations-pricing',
    title: 'Configurations & Pricing',
    eyebrow: '02 · Residences & Rates',
    relatedHref: '/pricing/',
    relatedLabel: 'Open Interactive Cost Sheet Estimator',
    items: [
      {
        q: 'What apartment configurations, sizes, and prices are offered at DSR Infinity Kondapur?',
        a: 'DSR Infinity Kondapur offers spacious 3, 3.5, and 4 BHK residences ranging from 1,880 to 3,060 sq.ft. saleable across five series: Unit A (3 BHK — 1,880 sq.ft.), Unit B (3 BHK — 1,899 sq.ft.), Unit C (3 BHK Luxury — 2,056 / 2,090 / 2,299 sq.ft.), Unit D (3.5 BHK — 2,575 sq.ft.), and Unit E (4 BHK Sky Suite — 3,060 sq.ft.). Indicative base rates start around ₹9,000/sq.ft. onwards with homes starting from ₹1.55 Cr onwards + PLC.',
      },
      {
        q: 'What payment plans and booking EOI options are offered?',
        a: 'Buyers can choose standard Construction-Linked Plans (CLP) with home loan eligibility up to 80–90% from leading banks, or enquire with the authorised sales desk about down-payment / one-time payment (OTP) schemes. Standard Expression of Interest (EOI) booking amounts start around ₹10 Lakhs.',
      },
      {
        q: 'Where can I check the Design Plan of DSR Infinity and floor plans?',
        a: 'All 14 dimensioned, Vastu-compliant layouts across Units A, B, C, D, and E (East, West, and North orientations) can be inspected on the dedicated Floor Plans page, with instant PDF brochure and unit-wise cost sheet downloads available on request.',
      },
    ],
  },
  {
    id: 'legal-possession',
    title: 'Legal Status & Possession',
    eyebrow: '03 · Approvals & Handover',
    relatedHref: '/',
    relatedLabel: 'Review Project Specifications',
    items: [
      {
        q: 'What is the RERA registration number for DSR Infinity Kondapur?',
        a: 'DSR Infinity Kondapur is registered under Telangana RERA (TG-RERA) with registration ID P02400011218. While early concept filings referenced 6 towers, the master plan was consolidated into 5 signature sky towers — buyers can verify the latest approved tower count, plans, and statutory disclosures directly on the official Telangana RERA portal (rera.telangana.gov.in).',
      },
      {
        q: 'When is the possession date for DSR Infinity Kondapur?',
        a: 'The target RERA completion and handover timeline for DSR Infinity Kondapur is July to December 2031 (target possession: 01 December 2031), with site development and foundation works underway.',
      },
      {
        q: 'Is there any brokerage?',
        a: 'No. Enquiring on this website connects you directly with authorised representatives for baseline developer pricing — 0% brokerage and priority unit and floor selection.',
      },
    ],
  },
  {
    id: 'density-towers-layouts',
    title: 'Density, Towers & Floor Layouts',
    eyebrow: '04 · Architecture & Planning',
    relatedHref: '/floor-plans/',
    relatedLabel: 'Compare All 14 Floor Plans',
    items: [
      {
        q: 'How many flats are in the project and what is the community density?',
        a: 'The gated community is planned with approximately 2,000 apartments (1,900–2,300 range across phases) spread over 11 acres, working out to roughly 170–210 homes per acre. Typical residential floors feature 8 to 11 apartments per floor, served by 10 high-speed passenger lifts and 1 service lift per tower.',
      },
      {
        q: 'Why do the 5 towers have different heights?',
        a: 'Towers 1 and 5 rise to 49 floors, Towers 2 and 4 to 44 floors, and the central Tower 3 to 38 floors. This stepped elevation supports the signature "Infinite Loop" sky-bridge and rooftop architectural form connecting the tops of the towers.',
      },
      {
        q: 'Which units come with two balconies?',
        a: 'Larger residences — including select 3 BHK Luxury layouts (2,056–2,299 sq.ft. series), the 2,575 sq.ft. 3.5 BHK (Unit D), and the 3,060 sq.ft. 4 BHK Sky Suite (Unit E) — offer dual balcony layouts, while standard 3 BHK residences (1,880 and 1,899 sq.ft.) feature a single wide sit-out balcony. Exact balcony placements can be reviewed on each dimensioned plan.',
      },
    ],
  },
  {
    id: 'amenities-specifications',
    title: 'Amenities & Specifications',
    eyebrow: '05 · Design & Clubhouse',
    relatedHref: '/amenities/',
    relatedLabel: 'Explore the Five Elements Clubhouse',
    items: [
      {
        q: 'Who are the architects and structural engineers for DSR Infinity?',
        a: 'The architecture and master landscaping of DSR Infinity Kondapur are crafted by Bangkok-based Atom Design, with structural engineering by internationally renowned consultants Bollinger + Grohmann.',
      },
      {
        q: 'What stands out about the Five Elements clubhouse and wellness amenities?',
        a: 'DSR Infinity features a grand G+6 double-height clubhouse (70,000 sq.ft.) themed around the Five Elements — Earth, Water, Fire, Space, and Air — complemented by 22-foot-high themed tower lobbies, a cryotherapy chamber, hyperbaric oxygen lounge, hydrotherapy and infinity pools, infrared sauna detox pods, star lounge, mini theatre, banquet hall, temple complex, and an air-filtration system integrated into the rooftop loop.',
      },
      {
        q: 'What are the ceiling heights, corridor dimensions, and tower spacing?',
        a: 'Architectural specifications include an 11-foot floor-to-floor ceiling height, spacious 8-foot-wide internal corridors, 22-foot-high double-height themed tower lobbies, and approximately 20 meters of open spacing between towers for natural daylight and airflow.',
      },
    ],
  },
  {
    id: 'parking-costs-approvals',
    title: 'Parking, Costs & Approvals',
    eyebrow: '06 · Financial & Logistics',
    relatedHref: '/pricing/',
    relatedLabel: 'Calculate Your All-Inclusive Estimate',
    items: [
      {
        q: 'How is car and two-wheeler parking structured?',
        a: 'Parking is organized across 4 dedicated basement levels designed to accommodate approximately 3,900 cars and 2,900 two-wheelers, keeping ground-level parkland pedestrian-friendly. Standard 3 BHK residences typically include 1 allotted car parking slot, while larger 3.5 BHK and 4 BHK layouts generally include 2 slots (confirm exact allotment in your unit cost sheet).',
      },
      {
        q: 'What extra charges apply over the base rate?',
        a: 'Beyond the base rate (₹9,000/sq.ft. onwards), buyers should budget for floor-rise charges on higher levels of the 38- to 49-floor towers, Preferential Location Charges (PLC) for East-facing, corner, or external-view units, amenities/clubhouse and infrastructure charges, car parking, corpus fund, 12–24 months advance maintenance, 5% GST, and Telangana stamp duty & registration (~7.6%).',
      },
      {
        q: 'Is DSR Infinity approved for home loans?',
        a: 'Yes — the project is pre-approved by major banks including SBI, HDFC, ICICI, Axis, Kotak Mahindra, Bank of Baroda, Citibank, and Union Bank of India, offering up to 80–90% home loan eligibility under construction-linked plans.',
      },
    ],
  },
];

export const FAQ: FaqItem[] = FAQ_CATEGORIES.flatMap((category) => category.items);

export const PRICING = { base: 9000, infra: 250, parking: 400000, legal: 30000, deposit: 50000, eastPlc: 150 };
export const floorRise = (f: number) => (f <= 9 ? 0 : f <= 19 ? (f - 9) * 30 : 300 + (f - 19) * 50);

export const PAYMENT_PLAN = [
  { stage: '01 · Expression of Interest & Booking', share: '10%', detail: 'Unit allotment confirmation with priority floor and facing selection.' },
  { stage: '02 · Agreement of Sale', share: '10%', detail: 'Payable within 30 days of booking upon execution of Agreement of Sale.' },
  { stage: '03 · Foundation & Podium Slabs', share: '20%', detail: 'Construction-linked tranches across 4 basements, stilt, and podium levels.' },
  { stage: '04 · Superstructure Tower Slabs (G+49)', share: '40%', detail: 'Milestone-based instalments aligned with verified tower floor progress.' },
  { stage: '05 · Brickwork, Flooring & MEP Finishing', share: '15%', detail: 'Payable during internal finishes, elevation glazing, and services fit-out.' },
  { stage: '06 · Possession & Handover (Target Dec 2031)', share: '5%', detail: 'Final instalment payable at occupancy certificate and key handover.' },
];

export const APPROVED_BANKS = [
  'State Bank of India (SBI)',
  'HDFC Bank',
  'ICICI Bank',
  'Axis Bank',
  'Kotak Mahindra Bank',
  'Bank of Baroda',
  'Union Bank of India',
  'Citibank',
];

export const LANDMARK_GROUPS = [
  {
    category: 'IT & Business Corridors',
    items: [
      { name: 'HITEC City & Mindspace', dist: '10 mins' },
      { name: 'Outer Ring Road (ORR) Junction', dist: '10 mins' },
      { name: 'Gachibowli IT Hub', dist: '12 mins' },
      { name: 'Financial District & Nanakramguda', dist: '15 mins' },
    ],
  },
  {
    category: 'Schools & Universities',
    items: [
      { name: 'CHIREC International School', dist: '8 mins' },
      { name: 'University of Hyderabad (UoH)', dist: '8 mins' },
      { name: 'Arbor International School', dist: '10 mins' },
      { name: 'Oakridge & DPS Khajaguda', dist: '15–18 mins' },
    ],
  },
  {
    category: 'Hospitals & Healthcare',
    items: [
      { name: 'KIMS Hospitals, Kondapur', dist: '5 mins' },
      { name: 'Citizens Specialty Hospital', dist: '10 mins' },
      { name: 'AIG Hospitals, Gachibowli', dist: '14 mins' },
      { name: 'Continental Hospitals', dist: '18 mins' },
    ],
  },
  {
    category: 'Retail, Transit & Leisure',
    items: [
      { name: 'GSM Mall, Madinaguda', dist: '6 mins' },
      { name: 'Lingampalli Railway Station', dist: '7 mins' },
      { name: 'Sarath City Capital Mall (AMB)', dist: '10 mins' },
      { name: 'KVB Botanical Garden & RGIA Airport', dist: '10 / 35 mins' },
    ],
  },
];

export const PAGE_FAQS = {
  floorPlans: [
    {
      q: 'What are the exact apartment sizes available at DSR Infinity Kondapur?',
      a: 'DSR Infinity Kondapur offers 3, 3.5 & 4 BHK saleable layouts across five series: Unit A (3 BHK — 1,880 sq.ft.), Unit B (3 BHK — 1,899 sq.ft.), Unit C (3 BHK Luxury — 2,056, 2,090 & 2,299 sq.ft.), Unit D (3.5 BHK — 2,575 sq.ft.), and Unit E (4 BHK Sky Suite — 3,060 sq.ft.).',
    },
    {
      q: 'Are all 14 DSR Infinity floor plans Vastu compliant?',
      a: 'Yes. Every layout across Units A through E is designed with East, West, or North entry orientations, balanced room proportions, generous balconies, and cross-ventilation aligned with Vastu principles.',
    },
    {
      q: 'Can I request CAD / PDF dimensioned brochures for a specific unit?',
      a: 'Yes. Click "Get Cost Sheet" on any layout above to receive the high-resolution PDF floor plan, tower stack availability, and an itemized cost sheet directly from the authorised sales desk.',
    },
  ],
  amenities: [
    {
      q: 'How large is the clubhouse at DSR Infinity Kondapur?',
      a: 'The double-height Five Elements (Pancha Bhoota) clubhouse spans 70,000 sq.ft. across the ground and first podium levels, organized into five dedicated wellness wings: Earth, Water, Fire, Space, and Air.',
    },
    {
      q: 'What signature wellness amenities set Infinity by DSR apart?',
      a: 'Highlights include a glass-edged infinity sky pool, double-height hydrotherapy pool, hot thermal plunge pool, infrared sauna detox pods, cryotherapy chambers, star lounge, aromatherapy oxygen lounge, and rooftop sunrise yoga decks.',
    },
    {
      q: 'Are outdoor sports and family spaces included across the 11-acre site?',
      a: 'Yes — the 11-acre landscaped parkland features a central park, jogging tracks, tennis, basketball, badminton and multi-purpose courts, net cricket, skating rink, kids play zones, pet park, amphitheatre, and a temple complex.',
    },
  ],
  location: [
    {
      q: 'What is the exact address of DSR Infinity Kondapur?',
      a: 'DSR Infinity is located on Narne Estates Road, Serilingampalle, Kondapur, Hyderabad, Telangana 500084 (GPS: 17.4844072, 78.3397655), registered under TS RERA P02400011218.',
    },
    {
      q: 'How far is DSR Infinity from HITEC City, Gachibowli, and ORR?',
      a: 'HITEC City and the Outer Ring Road (ORR) junction are approximately 10 minutes away, Gachibowli is ~12 minutes, the Financial District is ~15 minutes, and Rajiv Gandhi International Airport (RGIA) is ~35 minutes via ORR.',
    },
    {
      q: 'Which hospitals, schools, and malls are closest to DSR Infinity?',
      a: 'KIMS Hospitals is 5 minutes away, GSM Mall is 6 minutes, Lingampalli railway station is 7 minutes, University of Hyderabad and CHIREC International School are 8 minutes, and Sarath City Capital Mall (AMB) is ~10 minutes.',
    },
  ],
  pricing: [
    {
      q: 'What is the starting price of apartments in DSR Infinity Kondapur?',
      a: 'Residences at DSR Infinity Kondapur start from ₹1.55 Cr onwards + PLC (indicative base rate ₹9,000/sq.ft. across 1,880 to 3,060 sq.ft. 3, 3.5 & 4 BHK units, excluding GST and government registration charges).',
    },
    {
      q: 'How are floor rise and East facing PLC calculated?',
      a: 'Floor rise is ₹0 for floors 1–9, ₹30/sq.ft. per floor for floors 10–19, and ₹50/sq.ft. per floor for floors 20–49. East-facing units carry an indicative PLC of ₹150/sq.ft.',
    },
    {
      q: 'Is DSR Infinity RERA registered and approved for home loans?',
      a: 'Yes — DSR Infinity Kondapur is registered under TS RERA (P02400011218) and pre-approved by major banks including SBI, HDFC, ICICI, Axis, Kotak, Bank of Baroda, Union Bank, and Citi with construction-linked payment plans and 0% brokerage.',
    },
  ],
  guide: [
    {
      q: 'How much down payment and EMI should I plan for a 3 BHK at DSR Infinity Kondapur?',
      a: 'For an indicative ₹1.69 Cr – ₹1.85 Cr 3 BHK residence (1,880 sq.ft.), a 20% down payment is roughly ₹34–37 Lakhs, with an 80% home loan at 8.5% p.a. over 20 years working out to an estimated EMI of ~₹1.18–1.29 Lakhs/month under construction-linked disbursements.',
    },
    {
      q: 'How do I verify DSR Infinity Kondapur on the official Telangana RERA portal?',
      a: 'Visit rera.telangana.gov.in, open the Registered Projects search, and enter TS RERA ID P02400011218 to inspect developer details (DSR Infrastructure Pvt. Ltd.), approved 5-tower plans, land parcel records, and the target July–December 2031 completion schedule.',
    },
    {
      q: 'What statutory and extra charges apply over the ₹9,000/sq.ft. base price?',
      a: 'In addition to the base price, buyers should budget for floor-rise charges (₹30/sq.ft./floor on Fl 10–19; ₹50/sq.ft./floor on Fl 20–49), East/view PLC (₹150/sq.ft.), infrastructure (₹250/sq.ft.), covered car parking (₹4L+), legal & deposit fees, corpus fund, advance maintenance, 5% GST, and ~7.6% Telangana stamp duty & registration.',
    },
    {
      q: 'Why is Kondapur (Narne Estates Road) considered a high-growth Hyderabad micro-market?',
      a: 'Narne Estates Road sits in the mature Kondapur–Serilingampalle corridor just 5–8 km from HITEC City, Raidurg Metro, Gachibowli, and the Financial District, backed by established schools (CHIREC), hospitals (KIMS), and retail (GSM & AMB malls) that sustain strong end-user demand and rental yields.',
    },
  ],
};

