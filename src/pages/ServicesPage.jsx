import { Link } from 'react-router-dom';
import { Container } from '@/components/ui/index.js';
import { ROUTES } from '@/constants/index.js';
import '@/styles/services.css';

/* ==========================================================================
   SERVICES PAGE CONTENT
   Edit text, bullet points and image paths here. Layout reads from this object.
   Put the card images in public/images/services/ (names below) or change `image`.
   ========================================================================== */
const SERVICES_CONTENT = Object.freeze({
  hero: {
    crumbs: [
      { label: 'Home', to: ROUTES.HOME },
      { label: 'Services' },
    ],
    title: 'Our',
    accent: 'Services',
    lead: 'Innovative technology solutions to help you build, grow and scale your business.',
    pills: ['End-to-End Solutions', 'Scalable & Secure', 'Expert Team'],
  },

  offer: {
    eyebrow: 'What We Offer',
    title: 'Comprehensive Technology Services',
    description: 'From concept to deployment, we deliver modern, scalable and innovative solutions.',
  },

  items: [
    {
      id: 'ecommerce',
      title: 'E-commerce Solutions',
      description: 'Build and scale your online business with powerful e-commerce platforms.',
      points: ['B2C & BBB Platforms', 'Multi-Vendor Marketplaces', 'Secure Payment Integration'],
      cta: { label: 'Explore E-commerce', to: ROUTES.CONTACT },
      image: '/images/services/ecommerce.svg',
      icon: 'cart',
    },
    {
      id: 'consulting',
      title: 'IT Consulting & Resource Provisioning',
      description: 'Get the right technology expertise to accelerate your business growth.',
      points: ['Dedicated Developers', 'Staff Augmentation', 'Technical Consulting'],
      cta: { label: 'Learn More', to: ROUTES.CONTACT },
      image: '/images/services/consulting.svg',
      icon: 'code',
    },
    {
      id: 'recruitment',
      title: 'Recruitment Services',
      description: 'Find and hire top tech talent with our specialized recruitment services.',
      points: ['Talent Sourcing', 'Technical Screening', 'Hiring Support'],
      cta: { label: 'Partner With Us', to: ROUTES.CONTACT },
      image: '/images/services/recruitment.svg',
      icon: 'team',
    },
    {
      id: 'training',
      title: 'Training & Internships',
      description: 'Build skills and gain hands-on experience with our training programs.',
      points: ['Industry-Relevant Courses', 'Practical Projects', 'Internship Opportunities'],
      cta: { label: 'Explore Training', to: ROUTES.TRAINING },
      image: '/images/services/training.svg',
      icon: 'grad',
    },
  ],

  banner: {
    title: "Let's Build Something Great Together",
    text: 'Partner with Megonix AI to turn your ideas into reality.',
    cta: { label: 'Discuss Your Project', to: ROUTES.CONTACT },
  },
});

const ICONS = {
  cart: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 4h2l2.4 10.2a1 1 0 0 0 1 .8h8.9a1 1 0 0 0 1-.8L20 8H7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <circle cx="10" cy="19" r="1.4" fill="currentColor" />
      <circle cx="17" cy="19" r="1.4" fill="currentColor" />
    </svg>
  ),
  code: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M8 7 3 12l5 5M16 7l5 5-5 5M14 4l-4 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  team: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="9" cy="8" r="3" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17" cy="9" r="2.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M3 19c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5M15 14.5c2.8 0 5 1.8 5 4.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  ),
  grad: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m12 5 10 5-10 5L2 10z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M6 12v4c0 1.5 2.7 3 6 3s6-1.5 6-3v-4" fill="none" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  ),
};

function CtaLink({ cta, className }) {
  return (
    <Link className={className} to={cta.to}>
      {cta.label}
    </Link>
  );
}

export default function ServicesPage() {
  const c = SERVICES_CONTENT;

  return (
    <main className="sv">
      {/* Hero */}
      <section className="sv-hero">
        <Container className="sv-hero__inner">
          <nav className="sv-crumbs" aria-label="Breadcrumb">
            {c.hero.crumbs.map((crumb, i) => (
              <span key={crumb.label}>
                {i > 0 && <span className="sv-crumbs__sep">›</span>}
                {crumb.to ? <Link to={crumb.to}>{crumb.label}</Link> : <span>{crumb.label}</span>}
              </span>
            ))}
          </nav>
          <h1 className="sv-hero__title">
            {c.hero.title} <span>{c.hero.accent}</span>
          </h1>
          <p className="sv-hero__lead">{c.hero.lead}</p>
          <ul className="sv-pills">
            {c.hero.pills.map((pill) => (
              <li key={pill}>{pill}</li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Offer */}
      <section className="sv-offer">
        <Container>
          <header className="sv-heading">
            <p className="sv-eyebrow">
              <span className="sv-eyebrow__line" />
              {c.offer.eyebrow}
              <span className="sv-eyebrow__line" />
            </p>
            <h2 className="sv-heading__title">{c.offer.title}</h2>
            <p className="sv-heading__text">{c.offer.description}</p>
          </header>

          <div className="sv-grid">
            {c.items.map((item) => (
              <article className="sv-card" key={item.id}>
                <div
                  className="sv-card__media"
                  style={{ backgroundImage: `url(${import.meta.env.BASE_URL}${item.image.replace(/^\//, "")})` }}
                  role="img"
                  aria-label={item.title}
                />
                <div className="sv-card__body">
                  <span className="sv-card__icon">{ICONS[item.icon]}</span>
                  <h3 className="sv-card__title">{item.title}</h3>
                  <p className="sv-card__text">{item.description}</p>
                  <ul className="sv-card__list">
                    {item.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                  <CtaLink cta={item.cta} className="sv-card__link" />
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* Banner */}
      <section className="sv-banner-wrap">
        <Container>
          <div className="sv-banner">
            <div className="sv-banner__copy">
              <span className="sv-banner__icon" aria-hidden="true">🔄</span>
              <div>
                <h2 className="sv-banner__title">{c.banner.title}</h2>
                <p className="sv-banner__text">{c.banner.text}</p>
              </div>
            </div>
            <CtaLink cta={c.banner.cta} className="sv-btn" />
          </div>
        </Container>
      </section>
    </main>
  );
}
