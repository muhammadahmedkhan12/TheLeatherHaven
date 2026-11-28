// ---------------------------------------------------------------
// The Leather Haven: one place for every business detail.
// Change values here and they update across the whole site.
// Anything marked TODO must be filled in before going live.
// ---------------------------------------------------------------

export const site = {
  name: 'The Leather Haven',
  url: 'https://theleatherhaven.com',
  tagline: 'From the tannery floor to your shelf.',
  description:
    'Leather sourcing partner in Karachi, Pakistan. We find the right manufacturer and manage your order from sampling to delivery for brands in the USA, UK and Europe.',

  // TODO: replace with the real business email and WhatsApp number.
  email: 'hello@theleatherhaven.com',
  quoteEmail: 'quotes@theleatherhaven.com',
  whatsappNumber: '920000000000', // international format, digits only, e.g. 923001234567
  whatsappDisplay: '+92 000 0000000',
  whatsappMessage: "Hi, I found The Leather Haven website and I'd like to talk about an order.",

  // TODO: confirm the registered business address.
  address: 'Karachi, Sindh, Pakistan',

  social: {
    instagram: 'https://instagram.com/theleatherhaven', // TODO: confirm handle
    linkedin: 'https://www.linkedin.com/company/theleatherhaven', // TODO: confirm page
  },

  // Form handling. The site is static, so forms post to a form service.
  // 1. Create a free form at https://formspree.io (or similar).
  // 2. Paste its endpoint below, e.g. 'https://formspree.io/f/abcdwxyz'.
  // Until this is set, forms show a message asking visitors to email you instead.
  forms: {
    quoteEndpoint: '', // TODO
    catalogueEndpoint: '', // TODO (can be the same endpoint)
  },

  // Path to the wholesale catalogue PDF in /public. TODO: add the finished catalogue.
  cataloguePdf: '/catalogue/the-leather-haven-hair-on-cowhide-2026-27.pdf',

  // Google Analytics 4 measurement ID, e.g. 'G-XXXXXXX'. Leave empty to disable.
  // Analytics only loads after a visitor accepts the cookie banner.
  analyticsId: '', // TODO

  replyPromise: 'We reply within 24 hours (Monday to Saturday).',
};

export const whatsappLink = (message = site.whatsappMessage) =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;

export const nav = [
  { href: '/how-it-works/', label: 'How it works' },
  { href: '/products/', label: 'Products' },
  { href: '/quality/', label: 'Quality' },
  { href: '/about/', label: 'About us' },
  { href: '/faq/', label: 'FAQ' },
];
