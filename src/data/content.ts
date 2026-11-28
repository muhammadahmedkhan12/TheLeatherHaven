// Process, timeline estimator and FAQ content.

export const steps = [
  {
    title: 'Tell us what you need',
    we: 'We review your designs, quantities, budget and deadline, and tell you honestly what is possible.',
    you: 'A clear brief and a straight answer on feasibility.',
  },
  {
    title: 'We match the right workshop',
    we: 'We choose the workshop that suits your product, order size and quality level, not whoever is free.',
    you: 'A recommended maker and a price quote.',
  },
  {
    title: 'Sampling',
    we: 'We manage sample making and revisions until the sample matches your brief.',
    you: 'Physical samples shipped to you for approval.',
  },
  {
    title: 'Production',
    we: 'We follow your order on the workshop floor and deal with problems as they come up.',
    you: 'Regular updates with photos on WhatsApp or email.',
  },
  {
    title: 'Quality check',
    we: 'We inspect hair, stitching, lining, hardware and finishing on your actual pieces before packing.',
    you: 'An inspection report with photos and video of your order.',
  },
  {
    title: 'Shipping and delivery',
    we: 'We handle packing, export documents and freight.',
    you: 'Your order delivered to your door or warehouse.',
  },
];

// Timeline estimator (in weeks). These are typical ranges, not promises.
// TODO: confirm every range with partner workshops before launch.
export const estimator = {
  sampling: [2, 3],
  production: {
    'Under 100': [3, 4],
    '100–500': [4, 6],
    '500–2,000': [6, 8],
    '2,000+': [8, 12],
  } as Record<string, [number, number]>,
  qc: [1, 1],
  shipping: {
    Air: [1, 2],
    Sea: [5, 7],
  } as Record<string, [number, number]>,
};

export const quantityRanges = Object.keys(estimator.production);

// TODO: review every answer and fill in the confirmed numbers.
export const faqs = [
  {
    q: 'What is your minimum order quantity?',
    a: 'It depends on the product and the workshop. For most hair-on cowhide bags we can start with small trial orders. Tell us your quantity in the quote form and we will confirm the minimum for that style.',
  },
  {
    q: 'Can I order samples first?',
    a: 'Yes. We recommend it for every new style. We arrange the samples, ship them to you, and only move to production once you approve them. Sample costs and timing depend on the product and are confirmed in your quote.',
  },
  {
    q: 'How long does an order take?',
    a: 'Sampling usually takes 2–3 weeks. Production depends on quantity, then we allow about a week for quality checks and packing before shipping. Use the timeline estimate on our home page for a rough guide; we confirm exact dates in your quote.',
  },
  {
    q: 'How do you charge?',
    a: 'Our fee is included in the quote you receive, so you see one clear price for the products and our service. There are no hidden charges added after you approve the quote.',
  },
  {
    q: 'Can you put my brand on the products?',
    a: 'Yes. We can add your logo on a leather tag, and you can choose the leather trim colour (tan, dark brown or black) and hardware finish. Monogramming is available for gift orders.',
  },
  {
    q: 'Will my bags look exactly like the photos?',
    a: 'The style, size and trim will match. The hide pattern will not, because each bag is cut from a different natural hide. We photograph your actual pieces and send them to you for approval before they ship.',
  },
  {
    q: 'What happens if pieces fail your quality check?',
    a: 'They do not ship. We have them corrected or remade by the workshop before your order leaves, and we tell you about any delay straight away.',
  },
  {
    q: 'Which countries do you ship to?',
    a: 'We ship to the USA, UK and Europe by air or sea. We handle export documents from Pakistan and can advise on import duties, which depend on your country and the product.',
  },
  {
    q: 'What payment terms do you offer?',
    a: 'Payment terms are agreed per order and set out in your quote. A typical structure is a deposit to start production and the balance before shipping.',
  },
  {
    q: 'Can you make my own design?',
    a: 'Yes. Upload your design, tech pack or reference photos in the quote form and we will tell you which workshop can make it and at what price.',
  },
];
