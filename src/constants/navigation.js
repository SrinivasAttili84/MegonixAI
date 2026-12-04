import { ROUTES } from './routes.js';

/** Main navigation shown in the navbar. `hasMenu` marks items with a dropdown. */
export const NAV_ITEMS = Object.freeze([
  { label: 'Home', to: ROUTES.HOME },
  { label: 'Services', to: ROUTES.SERVICES, hasMenu: true },
  { label: 'Training', to: ROUTES.TRAINING, hasMenu: true },
  { label: 'Our Work', to: ROUTES.OUR_WORK },
  { label: 'About Us', to: ROUTES.ABOUT },
  { label: 'Careers', to: ROUTES.CAREERS },
  { label: 'Contact', to: ROUTES.CONTACT },
]);

/** Link columns shown in the footer. */
export const FOOTER_COLUMNS = Object.freeze([
  {
    title: 'Quick Links',
    links: [
      { label: 'Home', to: ROUTES.HOME },
      { label: 'Services', to: ROUTES.SERVICES },
      { label: 'Training', to: ROUTES.TRAINING },
      { label: 'Careers', to: ROUTES.CAREERS },
      { label: 'Contact', to: ROUTES.CONTACT },
    ],
  },
  {
    title: 'Our Services',
    links: [
      { label: 'Web Development', to: ROUTES.SERVICES },
      { label: 'Mobile Development', to: ROUTES.SERVICES },
      { label: 'AI Solutions', to: ROUTES.SERVICES },
      { label: 'Cloud Services', to: ROUTES.SERVICES },
      { label: 'Consulting', to: ROUTES.SERVICES },
    ],
  },
  {
    title: 'Training Programs',
    links: [
      { label: 'Courses', to: ROUTES.TRAINING },
      { label: 'Internships', to: ROUTES.TRAINING },
      { label: 'Career Guidance', to: ROUTES.TRAINING },
      { label: 'FAQs', to: ROUTES.TRAINING },
    ],
  },
]);

export const LEGAL_LINKS = Object.freeze([
  { label: 'Privacy Policy', to: ROUTES.PRIVACY },
  { label: 'Terms of Service', to: ROUTES.TERMS },
]);
