import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Container } from '@/components/ui/index.js';
import { ROUTES } from '@/constants/index.js';
import '@/styles/ourwork.css';

/* ==========================================================================
   OUR WORK CONTENT
   Replace the placeholder projects with real ones. For each project:
   - put a laptop screenshot in public/images/work/<id>-laptop.png
   - put a mobile screenshot in public/images/work/<id>-mobile.png
   - set liveUrl to the live website (or leave '' to hide the button)
   If an image is missing, the frame shows the project name instead of breaking.
   ========================================================================== */
const OUR_WORK_CONTENT = Object.freeze({
  hero: {
    crumbs: [{ label: 'Home', to: ROUTES.HOME }, { label: 'Our Work' }],
    title: 'Our',
    accent: 'Work',
    lead:
      'A selection of websites and applications we have designed, built and launched. See how our solutions look on laptop and mobile.',
    pills: ['Web Platforms', 'Mobile Experiences', 'Responsive by Design'],
  },

  views: [
    { id: 'laptop', label: 'Laptop' },
    { id: 'mobile', label: 'Mobile' },
  ],

  projects: [
    {
      id: 'project-1',
      title: 'E-commerce Platform',
      category: 'E-commerce',
      description: 'A multi-vendor storefront with secure payments, product discovery and order tracking.',
      tech: ['React', 'Node.js', 'Payments'],
      liveUrl: '',
    },
    {
      id: 'project-2',
      title: 'Corporate Website',
      category: 'Web Development',
      description: 'A responsive company website with service pages, enquiry flows and content management.',
      tech: ['React', 'Vite', 'SEO'],
      liveUrl: '',
    },
    {
      id: 'project-3',
      title: 'Learning Mobile App',
      category: 'Mobile App',
      description: 'A cross-platform app for course content, progress tracking and live class access.',
      tech: ['Flutter', 'FastAPI', 'Firebase'],
      liveUrl: '',
    },
  ],

  cta: {
    title: 'Have a project in mind?',
    text: 'Tell us what you want to build and we will help you turn it into a product your users love.',
    primary: { label: 'Start a Project', to: ROUTES.CONTACT },
    secondary: { label: 'Explore Services', to: ROUTES.SERVICES },
  },
});

/** Shows a screenshot inside a device frame. Falls back to a label if the image is missing. */
function ScreenshotFrame({ type, src, alt, label }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className={`ow-frame ow-frame--${type}`}>
      <div className="ow-frame__screen">
        {!failed ? (
          <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} />
        ) : (
          <div className="ow-frame__fallback">
            <span>{label}</span>
          </div>
        )}
      </div>
      {type === 'laptop' && <div className="ow-frame__base" aria-hidden="true" />}
    </div>
  );
}

export default function OurWorkPage() {
  const c = OUR_WORK_CONTENT;
  const [view, setView] = useState('laptop');

  return (
    <main className="ow">
      {/* Hero */}
      <section className="ow-hero">
        <Container className="ow-hero__inner">
          <nav className="ow-crumbs" aria-label="Breadcrumb">
            {c.hero.crumbs.map((crumb, i) => (
              <span key={crumb.label}>
                {i > 0 && <span className="ow-crumbs__sep">›</span>}
                {crumb.to ? <Link to={crumb.to}>{crumb.label}</Link> : <span>{crumb.label}</span>}
              </span>
            ))}
          </nav>
          <h1 className="ow-hero__title">
            {c.hero.title} <span>{c.hero.accent}</span>
          </h1>
          <p className="ow-hero__lead">{c.hero.lead}</p>
          <ul className="ow-pills">
            {c.hero.pills.map((pill) => (
              <li key={pill}>{pill}</li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Device tabs + projects */}
      <section className="ow-section">
        <Container>
          <div className="ow-toolbar">
            <div>
              <p className="ow-eyebrow">Selected Projects</p>
              <h2 className="ow-heading__title">See our work on every screen</h2>
            </div>

            <div className="ow-tabs" role="tablist" aria-label="Device view">
              {c.views.map((v) => (
                <button
                  key={v.id}
                  type="button"
                  role="tab"
                  id={`tab-${v.id}`}
                  aria-selected={view === v.id}
                  aria-controls="ow-panel"
                  className={`ow-tab ${view === v.id ? 'is-active' : ''}`}
                  onClick={() => setView(v.id)}
                >
                  {v.label}
                </button>
              ))}
            </div>
          </div>

          <div
            className="ow-grid"
            id="ow-panel"
            role="tabpanel"
            aria-labelledby={`tab-${view}`}
          >
            {c.projects.map((p) => (
              <article className={`ow-card ow-card--${view}`} key={p.id}>
                <div className="ow-card__media">
                  {view === 'laptop' ? (
                    <ScreenshotFrame
                      type="laptop"
                      src={`${import.meta.env.BASE_URL}images/work/${p.id}-laptop.png`}
                      alt={`${p.title} on laptop`}
                      label={p.title}
                    />
                  ) : (
                    <ScreenshotFrame
                      type="mobile"
                      src={`${import.meta.env.BASE_URL}images/work/${p.id}-mobile.png`}
                      alt={`${p.title} on mobile`}
                      label={p.title}
                    />
                  )}
                </div>

                <div className="ow-card__body">
                  <p className="ow-card__category">{p.category}</p>
                  <h3 className="ow-card__title">{p.title}</h3>
                  <p className="ow-card__text">{p.description}</p>
                  <ul className="ow-card__tech">
                    {p.tech.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                  {p.liveUrl && (
                    <a
                      className="ow-card__link"
                      href={p.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      View live site
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="ow-cta-wrap">
        <Container>
          <div className="ow-cta">
            <div>
              <h2 className="ow-cta__title">{c.cta.title}</h2>
              <p className="ow-cta__text">{c.cta.text}</p>
            </div>
            <div className="ow-cta__actions">
              <Link className="ow-btn ow-btn--primary" to={c.cta.primary.to}>
                {c.cta.primary.label}
              </Link>
              <Link className="ow-btn ow-btn--ghost" to={c.cta.secondary.to}>
                {c.cta.secondary.label}
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
