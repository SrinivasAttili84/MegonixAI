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
    lead:
      'We are a technology services company that builds digital products for businesses and prepares people to build the future of IT.',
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

  mission: {
    eyebrow: 'Purpose',
    title: 'What guides us',
    items: [
      {
        id: 'mission',
        label: 'Our Mission',
        text:
          'To deliver reliable, scalable technology for our clients and to equip learners with practical skills that lead to meaningful careers.',
      },
      {
        id: 'vision',
        label: 'Our Vision',
        text:
          'To be a trusted technology partner that bridges the gap between business needs and skilled talent, inside and outside India.',
      },
      {
        id: 'goal',
        label: 'Our Goal',
        text:
          'To grow with every client and every learner we work with, measured by the products we ship, the careers we start and the trust we keep.',
      },
    ],
  },

  values: {
    eyebrow: 'Our Values',
    title: 'How we work and what we stand for',
    items: [
      {
        id: 'quality',
        title: 'Engineering Quality',
        text: 'We write maintainable, tested code and design systems that can grow without breaking.',
      },
      {
        id: 'ownership',
        title: 'Ownership',
        text: 'We take responsibility for outcomes, communicate early and follow through until the work is live.',
      },
      {
        id: 'learning',
        title: 'Learn by Building',
        text: 'We believe real projects teach best. Our trainees and teams learn by shipping work that matters.',
      },
      {
        id: 'integrity',
        title: 'Integrity',
        text: 'Clear scope, honest timelines and transparent pricing. We would rather say no than overpromise.',
      },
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

  approach: {
    eyebrow: 'How We Deliver',
    title: 'A clear process from idea to launch',
    steps: [
      { id: 'discover', title: 'Discover', text: 'We understand your goals, users, constraints and success measures before we write a line of code.' },
      { id: 'design', title: 'Design', text: 'We plan architecture, user flows and milestones, and agree on scope and timelines in writing.' },
      { id: 'build', title: 'Build', text: 'We deliver in short iterations with regular demos, code reviews and clear progress updates.' },
      { id: 'support', title: 'Support', text: 'We test, deploy and stay with you after launch to monitor, maintain and improve the product.' },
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

  cta: {
    title: 'Let us build what comes next, together',
    text: 'Whether you are planning a product, hiring for a technical role or starting your own career in technology, we would like to hear from you.',
    primary: { label: 'Discuss Your Project', to: ROUTES.CONTACT },
    secondary: { label: 'Explore Training', to: ROUTES.TRAINING },
  },
});

function TextLink({ cta, className }) {
  return (
    <Link className={className} to={cta.to}>
      {cta.label}
    </Link>
  );
}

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

      {/* Who we are */}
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
        </Container>
      </section>

      {/* Mission / Vision / Goal */}
      <section className="ab-section ab-section--alt">
        <Container>
          <SectionHeading eyebrow={c.mission.eyebrow} title={c.mission.title} />
          <div className="ab-grid ab-grid--three">
            {c.mission.items.map((item) => (
              <article className="ab-card" key={item.id}>
                <p className="ab-card__label">{item.label}</p>
                <p className="ab-card__text">{item.text}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* Values */}
      <section className="ab-section">
        <Container>
          <SectionHeading eyebrow={c.values.eyebrow} title={c.values.title} />
          <div className="ab-grid">
            {c.values.items.map((item) => (
              <article className="ab-card" key={item.id}>
                <h3 className="ab-card__title">{item.title}</h3>
                <p className="ab-card__text">{item.text}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* Train & Hire model */}
      <section className="ab-section ab-section--dark">
        <Container>
          <SectionHeading eyebrow={c.model.eyebrow} title={c.model.title} text={c.model.description} />
          <ol className="ab-steps">
            {c.model.steps.map((s) => (
              <li className="ab-step" key={s.id}>
                <span className="ab-step__num">{s.step}</span>
                <h3 className="ab-step__title">{s.title}</h3>
                <p className="ab-step__text">{s.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Approach */}
      <section className="ab-section">
        <Container>
          <SectionHeading eyebrow={c.approach.eyebrow} title={c.approach.title} />
          <ol className="ab-process">
            {c.approach.steps.map((s, i) => (
              <li className="ab-process__item" key={s.id}>
                <span className="ab-process__index">{i + 1}</span>
                <h3 className="ab-card__title">{s.title}</h3>
                <p className="ab-card__text">{s.text}</p>
              </li>
            ))}
          </ol>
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

      {/* CTA */}
      <section className="ab-cta-wrap">
        <Container>
          <div className="ab-cta">
            <div>
              <h2 className="ab-cta__title">{c.cta.title}</h2>
              <p className="ab-cta__text">{c.cta.text}</p>
            </div>
            <div className="ab-cta__actions">
              <TextLink cta={c.cta.primary} className="ab-btn ab-btn--primary" />
              <TextLink cta={c.cta.secondary} className="ab-btn ab-btn--ghost" />
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
