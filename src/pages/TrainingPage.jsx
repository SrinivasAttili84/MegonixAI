import { Link } from 'react-router-dom';
import { Container } from '@/components/ui/index.js';
import { ROUTES } from '@/constants/index.js';
import { SITE } from '@/config/site.js';
import '@/styles/training.css';

/* ==========================================================================
   TRAINING PAGE CONTENT
   Edit text, prices and course lists here. Components only read from this.
   Shaped like CMS data so it can later come from an API.
   ========================================================================== */
export const TRAINING_CONTENT = Object.freeze({
  hero: {
    eyebrow: 'Train & Hire',
    title: 'Build In-Demand Skills.',
    accent: 'Kickstart Your Career.',
    lead:
      'Industry-relevant training and real-world opportunities, because your growth is our mission.',
    tags: ['3-Month Programs', 'Industry-Focused', 'Hands-on Projects'],
    primaryCta: { label: 'Explore Combo Programs', href: '#combo-programs' },
    secondaryCta: { label: 'Contact Us', to: ROUTES.CONTACT },
  },

  internship: {
    title: '3-Month Internship',
    subtitle: 'Real-World Projects • Practical Experience',
  },

  categories: {
    eyebrow: 'Explore Our Courses',
    items: [
      {
        id: 'ai',
        title: 'AI & Generative AI',
        description: 'Build intelligent solutions with the power of AI.',
        points: ['Python, Machine Learning', 'Generative AI & LLM', 'RAG & AI Agents, MLOps'],
      },
      {
        id: 'mobile',
        title: 'Mobile App Development',
        description: 'Create stunning mobile apps.',
        points: ['iOS (Swift), Android (Kotlin)', 'Flutter, React Native'],
      },
      {
        id: 'web',
        title: 'Web Development',
        description: 'Build modern web apps.',
        points: ['Angular, React', 'TypeScript, JavaScript'],
      },
      {
        id: 'backend',
        title: 'Backend & Cloud Engineering',
        description: 'Build scalable systems.',
        points: ['Python, FastAPI', 'Docker, Kubernetes'],
      },
    ],
  },

  individualCourses: {
    eyebrow: 'Individual Courses',
    title: 'Choose your path. Build your expertise.',
    items: [
      { id: 'ios', title: 'iOS Development', stack: 'Swift • SwiftUI • Xcode', description: 'Build amazing iOS apps.' },
      { id: 'android', title: 'Android Development', stack: 'Kotlin • Jetpack Compose • Android Studio', description: 'Create powerful Android apps.' },
      { id: 'flutter', title: 'Flutter', stack: 'Dart • Flutter • VS Code', description: 'Build beautiful apps for every platform.' },
      { id: 'react', title: 'React JS', stack: 'JavaScript • React • VS Code', description: 'Build dynamic web apps.' },
      { id: 'angular', title: 'Angular', stack: 'TypeScript • Angular • VS Code', description: 'Create scalable web apps.' },
      { id: 'fullstack', title: 'Full Stack Development', stack: 'React / Angular • Node.js • VS Code', description: 'Build complete web applications.', featured: true },
      { id: 'fastapi', title: 'Python with FastAPI', stack: 'Python • FastAPI • SQL • VS Code / PyCharm', description: 'Build high-performance APIs.' },
      { id: 'python-adv', title: 'Python Advanced', stack: 'Python • Data Science • Jupyter / PyCharm', description: 'Go deeper with Python.' },
    ],
  },

  aiTracks: {
    eyebrow: 'AI Career Tracks',
    subtitle: 'Step into the future with AI',
    items: [
      {
        id: 'analyst',
        title: 'AI Analyst',
        stack: 'Python • SQL • Excel • Jupyter Notebook • Power BI',
        description: 'Analyze data, derive insights and drive decisions.',
      },
      {
        id: 'engineer',
        title: 'AI Engineer',
        stack: 'Python • ML / DL • TensorFlow / PyTorch',
        description: 'Build intelligent solutions and power innovation.',
      },
    ],
    note: 'Get hands-on exposure to AI tools and real-world applications across all courses.',
  },

  combos: {
    id: 'combo-programs',
    eyebrow: '3-Month Combo Programs',
    subtitle: 'Learn multiple technologies. Get career ready.',
    items: [
      { id: 'ai-engineer', title: 'AI Engineer', stack: 'Python + ML + GenAI + LLM', popular: true },
      { id: 'genai-dev', title: 'GenAI Developer', stack: 'Python + LLM + RAG' },
      { id: 'ai-fullstack', title: 'AI Full Stack Developer', stack: 'React + Python + FastAPI' },
      { id: 'mlops', title: 'MLOps Engineer', stack: 'Python + Docker + Kubernetes' },
      { id: 'data-ai', title: 'Data & AI Analyst', stack: 'Python + SQL + Power BI' },
      { id: 'python-backend', title: 'Python Backend Developer', stack: 'FastAPI + PostgreSQL' },
      { id: 'ai-mobile', title: 'AI Mobile Developer', stack: 'Flutter + FastAPI + GenAI' },
      { id: 'cross-platform', title: 'Cross-Platform Developer', stack: 'Flutter + Dart + Firebase' },
      { id: 'fullstack-combo', title: 'Full Stack Developer', stack: 'Angular + React + Python' },
      { id: 'ios-dev', title: 'iOS Developer', stack: 'Swift + SwiftUI' },
    ],
    closing: 'Learn Today. Lead Tomorrow.',
  },

  journey: {
    eyebrow: 'Your 90-Day Learning Journey',
    steps: [
      { id: 'm1', label: 'Month 1', title: 'Foundation', description: 'Core concepts & technologies' },
      { id: 'm2', label: 'Month 2', title: 'Advanced Skills', description: 'Frameworks & integrations' },
      { id: 'm3', label: 'Month 3', title: 'Real-World Projects', description: 'Build. Deploy. Showcase.' },
    ],
  },

  pricing: {
    eyebrow: 'Course Duration & Pricing',
    subtitle: 'Flexible options for your career goals.',
    plans: [
      { id: '3m', duration: '3 Months', name: 'Training Program', price: '₹45,000' },
      { id: '6m', duration: '6 Months', name: 'Training + Internship', price: '₹60,000', featured: true },
    ],
    // Source note: the flyer says "Course Fees: Consult Us for Details". Confirm which is correct.
    footnote: 'Internship is optional and can run for up to 6 months.',
  },

  why: {
    eyebrow: 'Why Choose MegonixAI?',
    items: [
      'Industry-relevant curriculum',
      'Expert trainers & mentorship',
      'Hands-on projects',
      'Career support & guidance',
      'Train & Hire model',
    ],
  },

  outcomes: {
    eyebrow: 'Your Career Outcomes',
    items: [
      'Be job-ready for top tech roles',
      'Gain practical industry exposure',
      'Enhance your skills with AI',
      'Unlock exciting career opportunities',
    ],
  },

  getStarted: {
    eyebrow: 'Get Started: Find Your Perfect Course',
    subtitle: 'Choose between a combo program or an individual course.',
    options: [
      {
        id: 'combo',
        title: 'Combo Programs',
        description: 'A complete learning path for your career goal.',
        cta: { label: 'Explore Combo Programs', href: '#combo-programs' },
        recommended: true,
      },
      {
        id: 'individual',
        title: 'Individual Courses',
        description: 'Learn a specific technology.',
        cta: { label: 'Browse Courses', href: '#individual-courses' },
      },
    ],
  },

  contact: {
    title: 'Start Your Learning Journey Today!',
    tagline: 'Upgrade your skills. Accelerate your career!',
    notes: [
      { label: 'Course Fees:', text: 'Consult us for details' },
      { label: '3-Month Stay Support:', text: 'Reach out for eligibility & details' },
    ],
    cta: { label: 'Enquire Now', to: ROUTES.CONTACT },
  },
});

/* ---------- Small helpers ---------- */

function CtaLink({ cta, className }) {
  if (cta.to) {
    return (
      <Link className={className} to={cta.to}>
        {cta.label}
      </Link>
    );
  }
  return (
    <a className={className} href={cta.href}>
      {cta.label}
    </a>
  );
}

function SectionHeading({ eyebrow, title, subtitle, id }) {
  return (
    <header className="tr-heading" id={id}>
      <p className="tr-eyebrow">{eyebrow}</p>
      {title && <h2 className="tr-heading__title">{title}</h2>}
      {subtitle && <p className="tr-heading__sub">{subtitle}</p>}
    </header>
  );
}

/* ---------- Page ---------- */

export default function TrainingPage() {
  const c = TRAINING_CONTENT;
  const phoneDigits = SITE.contact.phone.replace(/\D/g, '');

  return (
    <main className="tr">
      {/* Hero */}
      <section className="tr-hero">
        <Container className="tr-hero__inner">
          <div className="tr-hero__copy">
            <p className="tr-eyebrow">{c.hero.eyebrow}</p>
            <h1 className="tr-hero__title">
              {c.hero.title} <span>{c.hero.accent}</span>
            </h1>
            <p className="tr-hero__lead">{c.hero.lead}</p>
            <ul className="tr-tags">
              {c.hero.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
            <div className="tr-actions">
              <CtaLink cta={c.hero.primaryCta} className="tr-btn tr-btn--primary" />
              <CtaLink cta={c.hero.secondaryCta} className="tr-btn tr-btn--ghost" />
            </div>
          </div>
        </Container>
      </section>

      {/* Internship banner */}
      <section className="tr-banner-wrap">
        <Container>
          <div className="tr-banner">
            <span className="tr-banner__title">{c.internship.title}</span>
            <span className="tr-banner__sub">{c.internship.subtitle}</span>
          </div>
        </Container>
      </section>

      {/* Explore categories */}
      <section className="tr-section">
        <Container>
          <SectionHeading eyebrow={c.categories.eyebrow} />
          <div className="tr-grid">
            {c.categories.items.map((item) => (
              <article className="tr-card" key={item.id}>
                <h3 className="tr-card__title">{item.title}</h3>
                <p className="tr-card__text">{item.description}</p>
                <ul className="tr-list">
                  {item.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* Individual courses + AI tracks */}
      <section className="tr-section tr-section--alt" id="individual-courses">
        <Container>
          <SectionHeading
            eyebrow={c.individualCourses.eyebrow}
            title={c.individualCourses.title}
          />
          <div className="tr-grid tr-grid--compact">
            {c.individualCourses.items.map((item) => (
              <article
                className={`tr-card ${item.featured ? 'tr-card--featured' : ''}`}
                key={item.id}
              >
                <h3 className="tr-card__title">{item.title}</h3>
                <p className="tr-card__stack">{item.stack}</p>
                <p className="tr-card__text">{item.description}</p>
              </article>
            ))}
          </div>

          <div className="tr-tracks">
            <div className="tr-tracks__head">
              <h3>{c.aiTracks.eyebrow}</h3>
              <p>{c.aiTracks.subtitle}</p>
            </div>
            <div className="tr-grid tr-grid--two">
              {c.aiTracks.items.map((item) => (
                <article className="tr-card tr-card--track" key={item.id}>
                  <h3 className="tr-card__title">{item.title}</h3>
                  <p className="tr-card__stack">{item.stack}</p>
                  <p className="tr-card__text">{item.description}</p>
                </article>
              ))}
            </div>
            <p className="tr-note">{c.aiTracks.note}</p>
          </div>
        </Container>
      </section>

      {/* Combo programs */}
      <section className="tr-section" id={c.combos.id}>
        <Container>
          <SectionHeading
            eyebrow={c.combos.eyebrow}
            subtitle={c.combos.subtitle}
          />
          <div className="tr-grid tr-grid--two">
            {c.combos.items.map((item) => (
              <article className="tr-card tr-card--combo" key={item.id}>
                <div className="tr-card__row">
                  <h3 className="tr-card__title">{item.title}</h3>
                  {item.popular && <span className="tr-badge">Popular</span>}
                </div>
                <p className="tr-card__stack">{item.stack}</p>
              </article>
            ))}
          </div>
          <p className="tr-closing">{c.combos.closing}</p>
        </Container>
      </section>

      {/* 90-day journey */}
      <section className="tr-section tr-section--alt">
        <Container>
          <SectionHeading eyebrow={c.journey.eyebrow} />
          <ol className="tr-journey">
            {c.journey.steps.map((step) => (
              <li className="tr-journey__step" key={step.id}>
                <span className="tr-journey__label">{step.label}</span>
                <h3 className="tr-card__title">{step.title}</h3>
                <p className="tr-card__text">{step.description}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Pricing */}
      <section className="tr-section">
        <Container>
          <SectionHeading
            eyebrow={c.pricing.eyebrow}
            subtitle={c.pricing.subtitle}
          />
          <div className="tr-pricing">
            {c.pricing.plans.map((plan) => (
              <article
                className={`tr-price ${plan.featured ? 'tr-price--featured' : ''}`}
                key={plan.id}
              >
                <p className="tr-price__duration">{plan.duration}</p>
                <p className="tr-price__name">{plan.name}</p>
                <p className="tr-price__amount">{plan.price}</p>
              </article>
            ))}
          </div>
          <p className="tr-footnote">{c.pricing.footnote}</p>
        </Container>
      </section>

      {/* Why choose + outcomes */}
      <section className="tr-section tr-section--alt">
        <Container>
          <div className="tr-grid tr-grid--two">
            <article className="tr-card">
              <h3 className="tr-card__title">{c.why.eyebrow}</h3>
              <ul className="tr-check">
                {c.why.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
            <article className="tr-card">
              <h3 className="tr-card__title">{c.outcomes.eyebrow}</h3>
              <ul className="tr-check">
                {c.outcomes.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          </div>
        </Container>
      </section>

      {/* Get started */}
      <section className="tr-section">
        <Container>
          <SectionHeading
            eyebrow={c.getStarted.eyebrow}
            subtitle={c.getStarted.subtitle}
          />
          <div className="tr-grid tr-grid--two">
            {c.getStarted.options.map((opt) => (
              <article
                className={`tr-card tr-card--option ${opt.recommended ? 'tr-card--featured' : ''}`}
                key={opt.id}
              >
                {opt.recommended && <span className="tr-ribbon">Recommended</span>}
                <h3 className="tr-card__title">{opt.title}</h3>
                <p className="tr-card__text">{opt.description}</p>
                <CtaLink cta={opt.cta} className="tr-btn tr-btn--primary" />
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* Contact */}
      <section className="tr-contact">
        <Container className="tr-contact__inner">
          <div>
            <h2 className="tr-contact__title">{c.contact.title}</h2>
            <p className="tr-contact__tagline">{c.contact.tagline}</p>
            <ul className="tr-contact__list">
              <li>
                <span>Phone</span>
                <a href={`tel:+${phoneDigits}`}>{SITE.contact.phone}</a>
              </li>
              <li>
                <span>WhatsApp</span>
                <a href={`https://wa.me/${phoneDigits}`} target="_blank" rel="noreferrer">
                  {SITE.contact.phone}
                </a>
              </li>
              <li>
                <span>Email</span>
                <a href={`mailto:${SITE.contact.email}`}>{SITE.contact.email}</a>
              </li>
              <li>
                <span>Location</span>
                <p>{SITE.contact.address}</p>
              </li>
            </ul>
            <ul className="tr-contact__notes">
              {c.contact.notes.map((n) => (
                <li key={n.label}>
                  <strong>{n.label}</strong> {n.text}
                </li>
              ))}
            </ul>
            <CtaLink cta={c.contact.cta} className="tr-btn tr-btn--primary" />
          </div>
        </Container>
      </section>
    </main>
  );
}
