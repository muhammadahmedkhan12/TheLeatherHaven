// Product data for The Leather Haven collection (2026–27).
// TODO: fill in `size` for every product and `moq` / `leadTime` per category
// once confirmed with partner workshops. Empty values are hidden on the site.

export type Product = {
  code: string;
  name: string;
  description: string;
  size: string; // e.g. '22 × 11 × 12 in (56 × 28 × 30 cm)'
  images: string[]; // add more photos of the same style to enable "See another hide"
};

export type Category = {
  slug: string;
  name: string;
  short: string;
  intro: string;
  moq: string;
  leadTime: string;
  cover: string;
  status: 'ready' | 'coming-soon';
  products: Product[];
};

export const categories: Category[] = [
  {
    slug: 'weekenders-duffels',
    name: 'Weekenders & duffels',
    short: 'Full-grain and hair-on leather travel bags with reinforced straps.',
    intro:
      'Weekenders and travel duffels in full-grain and hair-on leather with solid brass or silver hardware. Popular as gifts, corporate sets and boutique statement pieces.',
    moq: '',
    leadTime: '',
    cover: '/images/products/df-02.jpg',
    status: 'ready',
    products: [
      { code: 'DF-01', name: 'Classic Travel Duo', description: 'Cognac leather travel bag with brass clasp and structured handles.', size: '', images: ['/images/products/df-01.jpg'] },
      { code: 'DF-02', name: 'Saddle Weekender', description: 'Rich chestnut full-grain leather duffel with rolled handles and piped seams.', size: '', images: ['/images/products/df-02.jpg'] },
      { code: 'DF-03', name: 'Espresso Weekender', description: 'Deep espresso burnished hide duffel with contrast stitching and luggage tag.', size: '', images: ['/images/products/df-03.jpg'] },
      { code: 'DF-04', name: 'Noir Travel Duffel', description: 'Matte black pebbled leather carry-on duffel with clean vertical straps.', size: '', images: ['/images/products/df-04.jpg'] },
      { code: 'DF-05', name: 'Heritage Travel Case', description: 'Structured tan vegetable-tanned travel case with reinforced corner piping.', size: '', images: ['/images/products/df-05.jpg'] },
    ],
  },
  {
    slug: 'totes-shoulder-bags',
    name: 'Totes & shoulder bags',
    short: 'Roomy carry-alls and structured everyday bags in hide and full-grain leather.',
    intro:
      'Roomy carry-alls and structured everyday bags crafted from natural hair-on cowhide and supple full-grain leather. Strong sellers for boutiques and lifestyle brands.',
    moq: '',
    leadTime: '',
    cover: '/images/products/tb-02.jpg',
    status: 'ready',
    products: [
      { code: 'TB-01', name: 'Speckled Hide Tote', description: 'Ivory and gold-speckled hair-on hide centre panel with distressed brown leather sides.', size: '', images: ['/images/products/tb-01.jpg'] },
      { code: 'TB-02', name: 'Market Tote', description: 'Pull-up cognac leather carry-all with brass rivets and long shoulder straps.', size: '', images: ['/images/products/tb-02.jpg'] },
      { code: 'TB-03', name: 'Black Pebbled Tote', description: 'Supple black grained leather slouch tote with reinforced shoulder strap.', size: '', images: ['/images/products/tb-03.jpg'] },
      { code: 'TB-04', name: 'Taupe Zip Tote', description: 'Structured taupe pebbled leather zip-top tote with contrast espresso handles.', size: '', images: ['/images/products/tb-04.jpg'] },
      { code: 'TB-05', name: 'Saddle Structured Bag', description: 'Minimalist cognac smooth-leather top-handle tote with fine edge paint.', size: '', images: ['/images/products/tb-05.jpg'] },
    ],
  },
  {
    slug: 'satchels-backpacks-cases',
    name: 'Satchels, backpacks & cases',
    short: 'Structured everyday messengers, backpacks and cases in full-grain hide.',
    intro: 'Structured satchels, backpacks and cases in full-grain and hair-on cowhide. Photos and product codes are being prepared.',
    moq: '',
    leadTime: '',
    cover: '/images/products/satchel-cover.jpg',
    status: 'coming-soon',
    products: [],
  },
  {
    slug: 'cowhide-rugs',
    name: 'Natural cowhide rugs',
    short: 'Whole natural hides for interiors.',
    intro: 'Whole natural cowhide rugs for interior stores and lifestyle retailers. Sizes, grades and photos are being prepared.',
    moq: '',
    leadTime: '',
    cover: '/images/products/rug-cover.jpg',
    status: 'coming-soon',
    products: [],
  },
];

export const allProducts = categories.flatMap((c) =>
  c.products.map((p) => ({ ...p, category: c.name, categorySlug: c.slug }))
);

// Customisation options shown in the "Make it yours" picker.
export const trims = [
  { id: 'tan', label: 'Tan', color: '#B8673A' },
  { id: 'dark-brown', label: 'Dark brown', color: '#4A2C1E' },
  { id: 'black', label: 'Black', color: '#1C1A19' },
];
export const hardware = [
  { id: 'silver', label: 'Silver', color: '#C8C9CB' },
  { id: 'antique-brass', label: 'Antique brass', color: '#A8884E' },
];

// Close-up hide & leather photos for the "no two alike" strip.
export const hideSwatches = [
  { src: '/images/hides/hide-01.jpg', from: 'Brown & white hair-on hide' },
  { src: '/images/hides/hide-02.jpg', from: 'Black & white hair-on hide' },
  { src: '/images/hides/hide-03.jpg', from: 'Chestnut & ivory cowhide' },
  { src: '/images/hides/hide-04.jpg', from: 'Full-grain saddle leather' },
  { src: '/images/hides/hide-05.jpg', from: 'Distressed & embossed hides' },
  { src: '/images/hides/hide-06.jpg', from: 'Black pebbled grain leather' },
];
