import { Link } from 'react-router-dom';
import { Container } from '@/components/ui/index.js';
import { ROUTES } from '@/constants/index.js';
import '@/styles/about.css';

/* ==========================================================================
   ABOUT PAGE CONTENT
   Edit wording here. Layout reads from this object.
   Avoid adding client counts, years or awards unless they are verified.
   ========================================================================== */
const ABOUT_CONTENT = Object.freeze({
  hero: {
    crumbs: [{ label: 'Home', to: ROUTES.HOME }, { label: 'About Us' }],
    title: 'About',
    accent: 'Megonix AI',
    lead: 'We are a technology services company that builds digital products for businesses and prepares people to build the future of IT.',
    pills: ['Software & AI Solutions', 'Talent & Training', 'Built on Trust'],
  },

  who: {
    eyebrow: 'Who We Are',
    title: 'A technology partner with two commitments',
    paragraphs: [
      'Megonix AI is an IT services and training company based in Hyderabad, India. We help organisations design, build and scale software, and we help students and professionals gain the skills that the industry is actively hiring for.',
      'Our work rests on one belief: technology creates the most value when the people who build it are ready for it. That is why our business brings together product delivery, talent sourcing and hands-on training under one roof.',
    ],
    highlights: [
      'Custom web, mobile and AI-driven software for growing businesses',
      'Technology consulting and dedicated engineering teams',
      'Recruitment support for technical roles',
      'Industry-aligned training programs and internships',
    ],
  },

  model: {
    eyebrow: 'Our Model',
    title: 'Train & Hire',
    description:
      'Our model connects capability building with delivery. Skilled graduates move into real projects, and our clients get teams that are ready from day one.',
    steps: [
      {
        id: 'train',
        step: '01',
        title: 'Train',
        text: 'Three-month programs combining core concepts, advanced frameworks and real-world projects, guided by working professionals.',
      },
      {
        id: 'practice',
        step: '02',
        title: 'Practise',
        text: 'Optional internships of up to six months, where learners contribute to live projects and build a portfolio that proves their work.',
      },
      {
        id: 'hire',
        step: '03',
        title: 'Hire & Deliver',
        text: 'We place prepared talent with partner organisations and staff client projects with engineers who have already been tested in practice.',
      },
    ],
  },

  why: {
    eyebrow: 'Why Partner With Us',
    title: 'What you can expect',
    items: [
      'A single team for product, talent and training needs',
      'Transparent communication and documented progress',
      'Engineers who value clean architecture and security',
      'Flexible engagement: project delivery, dedicated teams or staff augmentation',
    ],
  },
});

function SectionHeading({ eyebrow, title, text }) {
  return (
    <header className="ab-heading">
      <p className="ab-eyebrow">{eyebrow}</p>
      <h2 className="ab-heading__title">{title}</h2>
      {text && <p className="ab-heading__text">{text}</p>}
    </header>
  );
}

export default function AboutPage() {
  const c = ABOUT_CONTENT;

  return (
    <main className="ab">
      {/* Hero */}
      <section className="ab-hero">
        <Container className="ab-hero__inner">
          <nav className="ab-crumbs" aria-label="Breadcrumb">
            {c.hero.crumbs.map((crumb, i) => (
              <span key={crumb.label}>
                {i > 0 && <span className="ab-crumbs__sep">›</span>}
                {crumb.to ? <Link to={crumb.to}>{crumb.label}</Link> : <span>{crumb.label}</span>}
              </span>
            ))}
          </nav>
          <h1 className="ab-hero__title">
            {c.hero.title} <span>{c.hero.accent}</span>
          </h1>
          <p className="ab-hero__lead">{c.hero.lead}</p>
          <ul className="ab-pills">
            {c.hero.pills.map((pill) => (
              <li key={pill}>{pill}</li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Who we are, with the Train & Hire model */}
      <section className="ab-section">
        <Container>
          <div className="ab-split">
            <div>
              <SectionHeading eyebrow={c.who.eyebrow} title={c.who.title} />
              {c.who.paragraphs.map((p) => (
                <p className="ab-body" key={p.slice(0, 24)}>
                  {p}
                </p>
              ))}
            </div>
            <aside className="ab-panel">
              <h3 className="ab-panel__title">What we do</h3>
              <ul className="ab-check">
                {c.who.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </aside>
          </div>

          <div className="ab-model">
            <SectionHeading
              eyebrow={c.model.eyebrow}
              title={c.model.title}
              text={c.model.description}
            />
            <ol className="ab-steps ab-steps--light">
              {c.model.steps.map((step) => (
                <li className="ab-step" key={step.id}>
                  <span className="ab-step__num">{step.step}</span>
                  <h3 className="ab-step__title">{step.title}</h3>
                  <p className="ab-step__text">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      {/* Why partner */}
      <section className="ab-section ab-section--alt">
        <Container>
          <div className="ab-split">
            <div>
              <SectionHeading eyebrow={c.why.eyebrow} title={c.why.title} />
            </div>
            <ul className="ab-check ab-check--card">
              {c.why.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </Container>
      </section>
    </main>
  );
}
