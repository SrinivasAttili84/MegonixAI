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
    lead: 'Industry-relevant training and real-world opportunities, because your growth is our mission.',
    tags: ['3-Month Programs', 'Industry-Focused', 'Hands-on Projects'],
    primaryCta: { label: 'Explore Combo Programs', href: '#combo-programs' },
    exploreCta: { label: 'Explore Courses', href: '#explore-courses' },
    secondaryCta: { label: 'Contact Us', to: ROUTES.CONTACT },
  },

  chooseTitle: 'Choose your path. Build your expertise.',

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

  aiTracks: {
    eyebrow: 'AI Career Tracks',
    title: 'Lead the Future with AI',
    subtitle: 'Choose a role and build the skills employers are hiring for today.',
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
      {
        id: 'genai',
        title: 'Generative AI Developer',
        stack: 'Python • LLM APIs • LangChain • Vector Databases • FastAPI',
        description: 'Build chatbots, copilots and content tools powered by large language models.',
      },
      {
        id: 'automation',
        title: 'AI Automation Specialist',
        stack: 'Python • Workflow Tools • APIs • Prompt Design',
        description: 'Automate repetitive processes and connect AI into everyday business tools.',
      },
    ],
    note: 'Get hands-on exposure to AI tools and real-world applications across all courses.',
  },

  combos: {
    id: 'combo-programs',
    eyebrow: '3-Month Combo Programs',
    subtitle: 'Learn multiple technologies. Get career ready.',
    items: [
      {
        id: 'ai-engineer',
        title: 'AI Engineer',
        stack: 'Python + ML + GenAI + LLM',
        popular: true,
      },
      { id: 'genai-dev', title: 'GenAI Developer', stack: 'Python + LLM + RAG' },
      { id: 'ai-fullstack', title: 'AI Full Stack Developer', stack: 'React + Python + FastAPI' },
      { id: 'mlops', title: 'MLOps Engineer', stack: 'Python + Docker + Kubernetes' },
      { id: 'data-ai', title: 'Data & AI Analyst', stack: 'Python + SQL + Power BI' },
      { id: 'python-backend', title: 'Python Backend Developer', stack: 'FastAPI + PostgreSQL' },
      { id: 'ai-mobile', title: 'AI Mobile Developer', stack: 'Flutter + FastAPI + GenAI' },
      {
        id: 'cross-platform',
        title: 'Cross-Platform Developer',
        stack: 'Flutter + Dart + Firebase',
      },
      { id: 'fullstack-combo', title: 'Full Stack Developer', stack: 'Angular + React + Python' },
      { id: 'ios-dev', title: 'iOS Developer', stack: 'Swift + SwiftUI' },
    ],
    closing: 'Learn Today. Lead Tomorrow.',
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
      {eyebrow && <p className="tr-eyebrow">{eyebrow}</p>}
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
              <CtaLink cta={c.hero.exploreCta} className="tr-btn tr-btn--ghost" />
              <CtaLink cta={c.hero.secondaryCta} className="tr-btn tr-btn--ghost" />
            </div>
          </div>
        </Container>
      </section>

      {/* Explore categories */}
      <section className="tr-section" id="explore-courses">
        <Container>
          <SectionHeading title={c.chooseTitle} />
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

      {/* AI career tracks */}
      <section className="tr-section tr-section--alt" id="ai-tracks">
        <Container>
          <div className="tr-tracks">
            <div className="tr-tracks__head">
              <p className="tr-tracks__eyebrow">{c.aiTracks.eyebrow}</p>
              <h3>{c.aiTracks.title}</h3>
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
          <SectionHeading eyebrow={c.combos.eyebrow} subtitle={c.combos.subtitle} />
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

      {/* Why choose + outcomes */}
      <section className="tr-section tr-section--alt">
        <Container>
          <div className="tr-outcomes">
            <div className="tr-outcomes__col">
              <h3 className="tr-outcomes__title">{c.why.eyebrow}</h3>
              <ol className="tr-outcomes__list">
                {c.why.items.map((item, i) => (
                  <li key={item}>
                    <span className="tr-outcomes__num">{String(i + 1).padStart(2, '0')}</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ol>
            </div>
            <div className="tr-outcomes__col">
              <h3 className="tr-outcomes__title">{c.outcomes.eyebrow}</h3>
              <ol className="tr-outcomes__list">
                {c.outcomes.items.map((item, i) => (
                  <li key={item}>
                    <span className="tr-outcomes__num">{String(i + 1).padStart(2, '0')}</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Container>
      </section>

      {/* Get started */}
      <section className="tr-section">
        <Container>
          <SectionHeading eyebrow={c.getStarted.eyebrow} subtitle={c.getStarted.subtitle} />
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
              {SITE.contact.showPhoneAndEmail && (
                <>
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
                </>
              )}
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
