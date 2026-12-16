/**
 * Brand, contact and SEO settings for the whole site.
 * Change company details here only; the footer, training page and services page read from this file.
 */
export const SITE = Object.freeze({
  name: 'Megonix AI',
  tagline: 'Your Technology Partner for a Smarter Tomorrow',
  shortTagline: 'Learn. Build. Innovate.',
  description:
    'We build scalable digital solutions for businesses and empower individuals with industry-ready skills.',
  copyrightHolder: 'Megonix AI',
  locale: 'en-IN',
  contact: {
    // Keep false until the official phone and email are confirmed.
    // Controls only phone and email (Contact info tiles, Training contact list, footer).
    // The address is always shown. The code stays in place.
    showPhoneAndEmail: false,
    email: 'nandu52.kandula@gmail.com',
    phone: '+91 90302 07180',
    address: '#202, SaiVeda Nivas, Coco-cola factory road, ameenpur, 502033',
  },
  socials: [
    { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/' },
    { id: 'x', label: 'X (Twitter)', href: 'https://x.com/' },
    { id: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/' },
    { id: 'github', label: 'GitHub', href: 'https://github.com/' },
  ],
});
