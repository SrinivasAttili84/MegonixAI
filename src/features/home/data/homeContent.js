import { ROUTES } from '@/constants/index.js';

/**
 * Content for the home page sections. Shaped like a CMS response so it can be
 * replaced by `GET /cms/home` without touching components.
 */
export const HOME_CONTENT = Object.freeze({
  hero: {
    kicker: 'Innovate • Build • Grow',
    title: ['Megonix AI', 'Your Technology'],
    accent: 'Partner for a Smarter Tomorrow',
    lead: 'We build scalable digital solutions for businesses and empower individuals with industry-ready skills.',
    primaryCta: { label: 'Explore Our Services', to: ROUTES.SERVICES },
    secondaryCta: { label: 'Watch Our Story', href: '#story' },
  },

  audiences: [
    {
      id: 'business',
      tone: 'dark',
      pill: 'For Businesses',
      title: 'Build. Scale. Innovate.',
      body: 'End-to-end software development and technology consulting to turn your ideas into powerful digital products.',
      cta: { label: 'Discuss Your Project', to: ROUTES.CONTACT },
    },
    {
      id: 'learners',
      tone: 'light',
      pill: 'For Learners',
      title: 'Learn. Practice. Grow.',
      body: 'Get hands-on training, work on real projects and kickstart your career with internship opportunities.',
      cta: { label: 'Explore Courses', to: ROUTES.TRAINING },
    },
  ],

  services: {
    eyebrow: 'Our Services',
    title: 'Comprehensive Technology Services',
    description:
      'From concept to deployment, we deliver modern, scalable and innovative solutions.',
    cta: { label: 'Explore All Services', to: ROUTES.SERVICES },
    items: [
      { id: 'ai-cloud', icon: '☁️', title: 'AI & Cloud Solutions' },
      { id: 'ecommerce', icon: '🛒', title: 'E-commerce Platforms' },
      { id: 'web-mobile', icon: '📱', title: 'Web & Mobile Development' },
      { id: 'ui-ux', icon: '🎨', title: 'UI/UX Design' },
      { id: 'product', icon: '💡', title: 'Product Consulting' },
      { id: 'maintenance', icon: '⚙️', title: 'Application Maintenance' },
      { id: 'transformation', icon: '🔄', title: 'Digital Transformation' },
      { id: 'teams', icon: '👥', title: 'Dedicated Development Teams' },
    ],
  },

  work: {
    eyebrow: 'Our Work',
    title: 'Ideas to Impact',
    description: 'Explore our portfolio of successful projects across industries.',
    cta: { label: 'View Our Projects', to: ROUTES.OUR_WORK },
  },

  clients: {
    label: 'Trusted by Innovative Companies',
    names: ['Google', 'Microsoft', 'TATA', 'Flipkart', 'amazon', 'accenture', 'Infosys', 'HCL'],
  },

  strengths: {
    eyebrow: 'Why Megonix AI',
    title: 'Our Strengths',
    description: 'A perfect blend of technology expertise and learning ecosystem.',
    items: [
      {
        id: 'innovation',
        icon: 'spark',
        title: 'Innovation Driven Solutions',
        description: 'We design modern, scalable products using the latest technology and AI.',
      },
      {
        id: 'team',
        icon: 'people',
        title: 'Expert Team & Mentorship',
        description: 'Experienced engineers and trainers guide every project and learner.',
      },
      {
        id: 'learning',
        icon: 'code',
        title: 'Practical Learning Approach',
        description: 'Hands-on projects and real-world tasks build skills you can use on the job.',
      },
      {
        id: 'partnership',
        icon: 'link',
        title: 'Client-Centric Partnership',
        description: 'We work as an extension of your team, with clear communication at every step.',
      },
    ],
  },

  careersCta: {
    title: 'Join Our Team',
    body: 'Build your career with us and be a part of our journey to innovate.',
    cta: { label: 'Explore Careers', to: ROUTES.CAREERS },
  },
});
