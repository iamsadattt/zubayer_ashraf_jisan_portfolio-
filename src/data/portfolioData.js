/**
 * Centralized Portfolio & Business Data
 * ---------------------------------------------------------------------------
 * Edit this single file to update personal details, contact information,
 * store divisions, map metadata, or photo/video file paths.
 *
 * Media files live under `public/media/` and are referenced with root-relative
 * `/media/...` URLs. Supported item types: 'image' and 'video'.
 */

export const PROFILE = {
  fullName: 'Md. Zubayer Ashraf Jisan',
  role: 'Proprietor, M/S Jisan Traders',
  shortRole: 'Proprietor · M/S Jisan Traders',
  businessName: 'M/S Jisan Traders',
  location: 'Munshiganj, Bangladesh',
  shortHub: 'Sirajdikhan Bazar, Munshiganj',
  fullAddress:
    'M/S Jisan Traders, Sirajdikhan Bazar (Krishi Bank Road), Munshiganj, Bangladesh',
  heroEyebrow: 'Munshiganj, Bangladesh · Wholesale & Retail Trade',
  heroHeadline:
    'Trusted Wholesale Trade, Essential Supply & Global Perspective.',
  heroBio:
    'Proprietor of M/S Jisan Traders at Sirajdikhan Bazar (Krishi Bank Road), Munshiganj. Operating a dependable wholesale and direct retail supply enterprise across essential groceries, stationery, and hardware materials.',
  portrait: {
    id: 'portrait-founder',
    type: 'image',
    src: '/media/portrait/Founder.png',
    alt: 'Md. Zubayer Ashraf Jisan — Founder & Proprietor of M/S Jisan Traders',
    title: 'Md. Zubayer Ashraf Jisan',
    caption: 'Founder & Proprietor · M/S Jisan Traders',
  },
  coFounderPortrait: {
    id: 'portrait-co-founder',
    type: 'image',
    src: '/media/portrait/Co-Founder.png',
    alt: 'Father & Co-Founder of M/S Jisan Traders',
    title: 'Father & Co-Founder',
    caption: 'Co-Founder · M/S Jisan Traders',
    roleLabel: 'Co-Founder · M/S Jisan Traders',
    heading: 'Father & Co-Founder',
    detail: 'Guiding the family trade legacy & regional supply relationships.',
  },
  heroHighlights: [
    {
      label: 'Flagship Enterprise',
      value: 'M/S Jisan Traders',
      detail: 'Sirajdikhan Bazar, Munshiganj',
    },
    {
      label: 'Core Divisions',
      value: 'Grocery, Stationery & Hardware',
      detail: '3 integrated verticals',
    },
    {
      label: 'Trade Channels',
      value: 'Wholesale & Retail',
      detail: 'Bulk & direct counter supply',
    },
  ],
  heroMetrics: [
    {
      figure: '01',
      label: 'Flagship Enterprise',
      detail: 'M/S Jisan Traders, Munshiganj',
    },
    {
      figure: '03',
      label: 'Product Divisions',
      detail: 'Grocery, Stationery & Hardware',
    },
    {
      figure: '05',
      label: 'Countries Visited',
      detail: 'South & Southeast Asia',
    },
    {
      figure: '02',
      label: 'Supply Modes',
      detail: 'Wholesale & Direct Retail',
    },
  ],
};

/**
 * Contact & Social Configuration
 * ---------------------------------------------------------------------------
 * Replace placeholder email and social links before final deployment.
 */
export const CONTACT_INFO = {
  primaryPhone: {
    label: 'Primary Phone & WhatsApp',
    display: '+880 1992-652369',
    tel: '+8801992652369',
    whatsapp: '8801992652369',
  },
  secondaryPhone: {
    label: 'Secondary Phone & WhatsApp',
    display: '+880 1716-672969',
    tel: '+8801716672969',
    whatsapp: '8801716672969',
  },
  email: 'jisan0219@gmail.com',
  address:
    'M/S Jisan Traders, Sirajdikhan Bazar (Krishi Bank Road), Munshiganj, Bangladesh',
  hours: 'Saturday – Thursday · 8:30 AM – 9:30 PM',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Sirajdikhan+Bazar+Krishi+Bank+Road+Munshiganj+Bangladesh',
  // Placeholder URLs — swap with live Facebook & Instagram profiles
  socials: [
    {
      id: 'facebook',
      label: 'Facebook',
      handle: 'M/S Jisan Traders',
      url: 'https://www.facebook.com/jisan.talukder.50',
    },
    {
      id: 'instagram',
      label: 'Instagram',
      handle: '@jisan_talukdar14',
      url: 'https://www.instagram.com/jisan_talukdar14/',
    },
  ],
};

export const INQUIRY_CATEGORIES = [
  'Wholesale Order — General',
  'Grocery & Essentials',
  'Stationery Supplies',
  'Hardware Materials',
  'Retail / Counter Inquiry',
  'Business Partnership',
];

/**
 * Flagship Business Showcase — M/S Jisan Traders
 * ---------------------------------------------------------------------------
 * 1 overview tab ('all') + 3 product division tabs ('grocery', 'stationery', 'hardware').
 */
export const BUSINESS_OVERVIEW = {
  eyebrow: 'Flagship Enterprise · Sirajdikhan Bazar, Munshiganj',
  title: 'M/S Jisan Traders',
  summary:
    'Built on consistent stock availability, transparent pricing, and long-term supplier relationships serving retailers, institutions, contractors, and households across Munshiganj.',
};

export const BUSINESS_DIVISIONS = [
  {
    id: 'all',
    tabLabel: 'All Divisions (Overview)',
    badge: 'Flagship Enterprise · Wholesale & Retail',
    title: 'Integrated Multi-Category Supply Hub',
    inquiryCategory: 'Wholesale Order — General',
    description:
      'Operating from Krishi Bank Road in Sirajdikhan Bazar, M/S Jisan Traders serves as a unified sourcing point for regional shopkeepers, schools, offices, contractors, and walk-in families.',
    highlights: [
      'Three core verticals: Grocery & Essentials, Stationery Supplies, and Hardware Materials',
      'Flexible order sizing — from multi-sack wholesale dispatch to single retail counter purchases',
      'Direct sourcing relationships ensuring steady inventory and competitive market rates',
      'Reliable fulfillment for local retailers, institutions, and construction buyers in Munshiganj',
    ],
    supplyNote: 'Bulk wholesale distribution & daily retail counter service',
    media: [
      {
        id: 'biz-main',
        type: 'image',
        src: '/media/business/Bengali General Storefront with Shopkeeper.png',
        title: 'M/S Jisan Traders — Main Storefront',
        caption: 'Sirajdikhan Bazar (Krishi Bank Road), Munshiganj',
      },
      {
        id: 'biz-counter',
        type: 'image',
        src: '/media/business/IMG_20260721_190758.jpg',
        title: 'Store Counter & Stocked Shelves',
        caption: 'Grocery essentials, packaged consumer goods & hardware stock',
      },
      {
        id: 'biz-video',
        type: 'video',
        src: '/media/business/HnVideoEditor_2026_12_04_113833214.mp4',
        title: 'M/S Jisan Traders — Store Video',
        caption: 'Inside & storefront overview at Sirajdikhan Bazar',
      },
    ],
  },
  {
    id: 'grocery',
    tabLabel: 'Grocery & Essentials',
    badge: 'Division 01 · Essential Commodities',
    title: 'Grocery & Essential Commodities',
    inquiryCategory: 'Grocery & Essentials',
    description:
      'High-turnover food staples and daily household provisions stocked fresh for sub-retailers, local grocers, catering buyers, and direct household shoppers.',
    highlights: [
      'Rice varieties, lentils (dal), edible oils, refined salt, sugar, and flour',
      'Packaged consumer goods, beverages, spices, and daily household essentials',
      'Sack, carton, and case pricing structured for neighborhood grocery retailers',
      'Consistent rotation and clean storage standards across all dry commodities',
    ],
    supplyNote: 'Sack & carton wholesale rates + retail counter quantities',
    media: [
      {
        id: 'groc-1',
        type: 'image',
        src: '/media/business/IMG_20260721_190758.jpg',
        title: 'Packaged Consumer Goods & Counter',
        caption: 'Fast-moving retail and wholesale grocery shelves',
      },
      {
        id: 'groc-2',
        type: 'image',
        src: '/media/business/Bengali General Storefront with Shopkeeper.png',
        title: 'Bulk Staples & Storefront Stock',
        caption: 'Sacks of rice, beverages, onions, and daily essentials',
      },
      {
        id: 'groc-3',
        type: 'video',
        src: '/media/business/HnVideoEditor_2026_12_04_113833214.mp4',
        title: 'Store & Inventory Walkthrough',
        caption: 'Video overview of M/S Jisan Traders supply operations',
      },
    ],
  },
  {
    id: 'stationery',
    tabLabel: 'Stationery Supplies',
    badge: 'Division 02 · Academic & Office',
    title: 'Stationery Supplies',
    inquiryCategory: 'Stationery Supplies',
    description:
      'Dependable volume supply of school, office, and commercial stationery tailored for educational institutions, local bookstores, offices, and students.',
    highlights: [
      'Notebooks, registers, photocopy paper reams, and commercial ledgers',
      'Pens, pencils, markers, files, adhesives, and everyday desk instruments',
      'Seasonal academic bulk packages for schools, madrasas, and coaching centers',
      'Dozen and box wholesale pricing alongside single-unit retail availability',
    ],
    supplyNote: 'Institutional bulk orders & retail school/office supply',
    media: [
      {
        id: 'stat-1',
        type: 'image',
        src: '/media/business/Bengali General Storefront with Shopkeeper.png',
        title: 'M/S Jisan Traders Supply Hub',
        caption: 'Wholesale & retail stationery desk at Sirajdikhan Bazar',
      },
      {
        id: 'stat-2',
        type: 'image',
        src: '/media/business/IMG_20260721_190758.jpg',
        title: 'Retail & Wholesale Counter',
        caption: 'Organized shelf inventory for institutional & daily buyers',
      },
      {
        id: 'stat-3',
        type: 'video',
        src: '/media/business/HnVideoEditor_2026_12_04_113833214.mp4',
        title: 'Store Walkthrough Clip',
        caption: 'Video preview of M/S Jisan Traders operations',
      },
    ],
  },
  {
    id: 'hardware',
    tabLabel: 'Hardware Materials',
    badge: 'Division 03 · Utility & Trade',
    title: 'Hardware Materials',
    inquiryCategory: 'Hardware Materials',
    description:
      'Practical utility, maintenance, and general hardware lines supplying local contractors, workshops, village traders, and homeowners.',
    highlights: [
      'Fasteners, locks, hinges, hand tools, and everyday repair fittings',
      'Household utility hardware, adhesives, ropes, and maintenance essentials',
      'Contractor-ready pack quantities and assorted trade supply bundles',
      'Clear product guidance at the counter for both trade and residential buyers',
    ],
    supplyNote: 'Contractor & trade supply alongside retail counter sales',
    media: [
      {
        id: 'hard-1',
        type: 'image',
        src: '/media/business/IMG_20260721_190758.jpg',
        title: 'Hardware, Wire Coils & Utility Stock',
        caption: 'Wire coils, padlocks, tarpaulin rolls & contractor essentials',
      },
      {
        id: 'hard-2',
        type: 'image',
        src: '/media/business/Bengali General Storefront with Shopkeeper.png',
        title: 'General Utility & Storefront Display',
        caption: 'Ropes, buckets, tools, and bulk trade materials',
      },
      {
        id: 'hard-3',
        type: 'video',
        src: '/media/business/HnVideoEditor_2026_12_04_113833214.mp4',
        title: 'Store & Hardware Counter Tour',
        caption: 'Video overview of M/S Jisan Traders',
      },
    ],
  },
];

/**
 * Geographic Hub & International Travel Footprint (5 Countries)
 * ---------------------------------------------------------------------------
 * Coordinates use [longitude, latitude] for d3-geo projection.
 * `isoNumeric` matches TopoJSON feature IDs in world-atlas/countries-110m.json.
 */
export const HUB_LOCATION = {
  id: 'bangladesh',
  name: 'Bangladesh',
  city: 'Munshiganj (Sirajdikhan Bazar)',
  label: 'Business Hub',
  isoNumeric: '050',
  coordinates: [90.5305, 23.5422],
};

export const TRAVEL_REGIONS = [
  { id: 'all', label: 'All (5)' },
  { id: 'south-asia', label: 'South Asia (3)' },
  { id: 'southeast-asia', label: 'Southeast Asia (2)' },
];

export const TRAVEL_COUNTRIES = [
  {
    id: 'nepal',
    name: 'Nepal',
    regionId: 'south-asia',
    regionLabel: 'South Asia',
    isoNumeric: '524',
    coordinates: [85.324, 27.7172],
    subtitle: 'Kathmandu Valley · Pokhara · Himalayan Foothills',
    note: 'Exploring historic trading quarters in Kathmandu, lakeside mornings in Pokhara, and mountain perspectives across Nepal.',
    coverImage: '/media/travel/nepal/FB_IMG_1796299605974.jpg',
    media: [
      {
        id: 'nepal-1',
        type: 'image',
        src: '/media/travel/nepal/FB_IMG_1796299605974.jpg',
        title: 'Misty Hilltop Terrace View',
        caption: 'Nepal · Himalayan Foothills',
      },
      {
        id: 'nepal-2',
        type: 'image',
        src: '/media/travel/nepal/FB_IMG_1796299613005.jpg',
        title: 'Nepal Travel Moment II',
        caption: 'Nepal Travel Archive',
      },
      {
        id: 'nepal-3',
        type: 'image',
        src: '/media/travel/nepal/FB_IMG_1796299621006.jpg',
        title: 'Nepal Travel Moment III',
        caption: 'Nepal Travel Archive',
      },
      {
        id: 'nepal-4',
        type: 'image',
        src: '/media/travel/nepal/FB_IMG_1796299630249.jpg',
        title: 'Nepal Travel Moment IV',
        caption: 'Nepal Travel Archive',
      },
      {
        id: 'nepal-5',
        type: 'image',
        src: '/media/travel/nepal/FB_IMG_1796299638240.jpg',
        title: 'Nepal Travel Moment V',
        caption: 'Nepal Travel Archive',
      },
    ],
  },
  {
    id: 'maldives',
    name: 'Maldives',
    regionId: 'south-asia',
    regionLabel: 'South Asia',
    isoNumeric: '462',
    coordinates: [73.5093, 4.1755],
    subtitle: 'Malé · Kaafu Atoll · Island Lagoons',
    note: 'Coastal voyages across crystal atolls, vibrant harbor life in Malé, and serene Indian Ocean horizons.',
    coverImage: '/media/travel/maldives/FB_IMG_1796299714680.jpg',
    media: [
      {
        id: 'maldives-1',
        type: 'image',
        src: '/media/travel/maldives/FB_IMG_1796299714680.jpg',
        title: 'Tree-Lined Island Avenue',
        caption: 'Maldives · Island Stroll',
      },
      {
        id: 'maldives-2',
        type: 'image',
        src: '/media/travel/maldives/FB_IMG_1796299720031.jpg',
        title: 'Maldives Travel Moment II',
        caption: 'Maldives Travel Archive',
      },
      {
        id: 'maldives-3',
        type: 'image',
        src: '/media/travel/maldives/FB_IMG_1796299723933.jpg',
        title: 'Maldives Travel Moment III',
        caption: 'Maldives Travel Archive',
      },
      {
        id: 'maldives-4',
        type: 'image',
        src: '/media/travel/maldives/FB_IMG_1796299729726.jpg',
        title: 'Maldives Travel Moment IV',
        caption: 'Maldives Travel Archive',
      },
      {
        id: 'maldives-5',
        type: 'image',
        src: '/media/travel/maldives/FB_IMG_1796299741024.jpg',
        title: 'Maldives Travel Moment V',
        caption: 'Maldives Travel Archive',
      },
      {
        id: 'maldives-6',
        type: 'image',
        src: '/media/travel/maldives/FB_IMG_1796299745186.jpg',
        title: 'Maldives Travel Moment VI',
        caption: 'Maldives Travel Archive',
      },
      {
        id: 'maldives-7',
        type: 'image',
        src: '/media/travel/maldives/FB_IMG_1796299755818.jpg',
        title: 'Maldives Travel Moment VII',
        caption: 'Maldives Travel Archive',
      },
      {
        id: 'maldives-8',
        type: 'image',
        src: '/media/travel/maldives/FB_IMG_1796299762662.jpg',
        title: 'Maldives Travel Moment VIII',
        caption: 'Maldives Travel Archive',
      },
    ],
  },
  {
    id: 'sri-lanka',
    name: 'Sri Lanka',
    regionId: 'south-asia',
    regionLabel: 'South Asia',
    isoNumeric: '144',
    coordinates: [79.8612, 6.9271],
    subtitle: 'Colombo · Kandy · Highland & Coastal Routes',
    note: 'Experiencing Colombo’s port-city commercial energy, highland lake scenery, and Sri Lanka’s coastal heritage.',
    coverImage: '/media/travel/sri-lanka/FB_IMG_1796299805594.jpg',
    media: [
      {
        id: 'sri-lanka-1',
        type: 'image',
        src: '/media/travel/sri-lanka/FB_IMG_1796299805594.jpg',
        title: 'Lakeside Classic Stop',
        caption: 'Sri Lanka · Scenic Highlands',
      },
      {
        id: 'sri-lanka-2',
        type: 'image',
        src: '/media/travel/sri-lanka/FB_IMG_1796299816713.jpg',
        title: 'Sri Lanka Travel Moment II',
        caption: 'Sri Lanka Travel Archive',
      },
      {
        id: 'sri-lanka-3',
        type: 'image',
        src: '/media/travel/sri-lanka/FB_IMG_1796299820924.jpg',
        title: 'Sri Lanka Travel Moment III',
        caption: 'Sri Lanka Travel Archive',
      },
      {
        id: 'sri-lanka-4',
        type: 'image',
        src: '/media/travel/sri-lanka/FB_IMG_1796299827954.jpg',
        title: 'Sri Lanka Travel Moment IV',
        caption: 'Sri Lanka Travel Archive',
      },
      {
        id: 'sri-lanka-5',
        type: 'image',
        src: '/media/travel/sri-lanka/FB_IMG_1796299837320.jpg',
        title: 'Sri Lanka Travel Moment V',
        caption: 'Sri Lanka Travel Archive',
      },
      {
        id: 'sri-lanka-6',
        type: 'image',
        src: '/media/travel/sri-lanka/FB_IMG_1796299846986.jpg',
        title: 'Sri Lanka Travel Moment VI',
        caption: 'Sri Lanka Travel Archive',
      },
      {
        id: 'sri-lanka-7',
        type: 'image',
        src: '/media/travel/sri-lanka/FB_IMG_1796299858429.jpg',
        title: 'Sri Lanka Travel Moment VII',
        caption: 'Sri Lanka Travel Archive',
      },
    ],
  },
  {
    id: 'indonesia',
    name: 'Indonesia',
    regionId: 'southeast-asia',
    regionLabel: 'Southeast Asia',
    isoNumeric: '360',
    coordinates: [115.1889, -8.4095],
    subtitle: 'Jakarta · Bali · Tropical Highlands & Coast',
    note: 'Observing Southeast Asia’s largest commercial archipelago alongside Bali’s waterfalls, highlands, and coastal heritage.',
    coverImage: '/media/travel/indonesia/FB_IMG_1796299936440.jpg',
    media: [
      {
        id: 'indonesia-1',
        type: 'image',
        src: '/media/travel/indonesia/FB_IMG_1796299936440.jpg',
        title: 'Tropical Rainforest Waterfall',
        caption: 'Indonesia · Nature Expedition',
      },
      {
        id: 'indonesia-2',
        type: 'image',
        src: '/media/travel/indonesia/FB_IMG_1796299940853.jpg',
        title: 'Indonesia Travel Moment II',
        caption: 'Indonesia Travel Archive',
      },
      {
        id: 'indonesia-3',
        type: 'image',
        src: '/media/travel/indonesia/FB_IMG_1796299945980.jpg',
        title: 'Indonesia Travel Moment III',
        caption: 'Indonesia Travel Archive',
      },
      {
        id: 'indonesia-4',
        type: 'image',
        src: '/media/travel/indonesia/FB_IMG_1796299957809.jpg',
        title: 'Indonesia Travel Moment IV',
        caption: 'Indonesia Travel Archive',
      },
      {
        id: 'indonesia-5',
        type: 'image',
        src: '/media/travel/indonesia/FB_IMG_1796299961972.jpg',
        title: 'Indonesia Travel Moment V',
        caption: 'Indonesia Travel Archive',
      },
      {
        id: 'indonesia-6',
        type: 'image',
        src: '/media/travel/indonesia/FB_IMG_1796299965635.jpg',
        title: 'Indonesia Travel Moment VI',
        caption: 'Indonesia Travel Archive',
      },
      {
        id: 'indonesia-7',
        type: 'image',
        src: '/media/travel/indonesia/FB_IMG_1796299970972.jpg',
        title: 'Indonesia Travel Moment VII',
        caption: 'Indonesia Travel Archive',
      },
      {
        id: 'indonesia-8',
        type: 'image',
        src: '/media/travel/indonesia/FB_IMG_1796299975834.jpg',
        title: 'Indonesia Travel Moment VIII',
        caption: 'Indonesia Travel Archive',
      },
      {
        id: 'indonesia-9',
        type: 'image',
        src: '/media/travel/indonesia/FB_IMG_1796299984833.jpg',
        title: 'Indonesia Travel Moment IX',
        caption: 'Indonesia Travel Archive',
      },
      {
        id: 'indonesia-10',
        type: 'image',
        src: '/media/travel/indonesia/FB_IMG_1796299993132.jpg',
        title: 'Indonesia Travel Moment X',
        caption: 'Indonesia Travel Archive',
      },
    ],
  },
  {
    id: 'malaysia',
    name: 'Malaysia',
    regionId: 'southeast-asia',
    regionLabel: 'Southeast Asia',
    isoNumeric: '458',
    coordinates: [101.6869, 3.139],
    subtitle: 'Kuala Lumpur · KLCC · Urban & Highland Landmarks',
    note: 'Exploring Kuala Lumpur’s modern retail infrastructure, iconic skyline around KLCC, and highland panoramas.',
    coverImage: '/media/travel/malaysia/Petronas Towers Park Stroll.png',
    media: [
      {
        id: 'malaysia-1',
        type: 'image',
        src: '/media/travel/malaysia/Petronas Towers Park Stroll.png',
        title: 'KLCC Park & Petronas Towers',
        caption: 'Kuala Lumpur, Malaysia',
      },
      {
        id: 'malaysia-2',
        type: 'image',
        src: '/media/travel/malaysia/IMG_1299.jpg',
        title: 'Malaysia Travel Moment II',
        caption: 'Malaysia Travel Archive',
      },
      {
        id: 'malaysia-3',
        type: 'image',
        src: '/media/travel/malaysia/IMG_20260905_124443.jpg',
        title: 'Malaysia Travel Moment III',
        caption: 'Malaysia Travel Archive',
      },
      {
        id: 'malaysia-4',
        type: 'image',
        src: '/media/travel/malaysia/IMG_20260905_125826.jpg',
        title: 'Malaysia Travel Moment IV',
        caption: 'Malaysia Travel Archive',
      },
      {
        id: 'malaysia-5',
        type: 'image',
        src: '/media/travel/malaysia/IMG_20260905_134651.jpg',
        title: 'Malaysia Travel Moment V',
        caption: 'Malaysia Travel Archive',
      },
      {
        id: 'malaysia-6',
        type: 'image',
        src: '/media/travel/malaysia/IMG_20260905_135215.jpg',
        title: 'Malaysia Travel Moment VI',
        caption: 'Malaysia Travel Archive',
      },
      {
        id: 'malaysia-7',
        type: 'image',
        src: '/media/travel/malaysia/IMG_20260907_153936.jpg',
        title: 'Malaysia Travel Moment VII',
        caption: 'Malaysia Travel Archive',
      },
      {
        id: 'malaysia-8',
        type: 'image',
        src: '/media/travel/malaysia/FB_IMG_1796300153442.jpg',
        title: 'Malaysia Travel Moment VIII',
        caption: 'Malaysia Travel Archive',
      },
    ],
  },
];

export const NAV_LINKS = [
  { id: 'overview', label: 'Overview' },
  { id: 'business', label: 'Business' },
  { id: 'world-map', label: 'World Map' },
  { id: 'travel-gallery', label: 'Travel Gallery' },
  { id: 'contact', label: 'Contact' },
];
