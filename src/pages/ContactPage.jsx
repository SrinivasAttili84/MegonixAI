import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Container } from '@/components/ui/index.js';
import { ROUTES } from '@/constants/index.js';
import { SITE } from '@/config/site.js';
import '@/styles/contact.css';

/* ==========================================================================
   CONTACT PAGE CONTENT
   Edit wording and the enquiry options here. Phone, email, address and social
   links come from src/config/site.js so every page stays in sync.
   ========================================================================== */
const CONTACT_CONTENT = Object.freeze({
  hero: {
    crumbs: [{ label: 'Home', to: ROUTES.HOME }, { label: 'Contact' }],
    title: 'Contact',
    accent: 'Us',
    lead: 'Tell us what you are building, hiring for or learning. Our team will get back to you as soon as possible.',
    pills: ['Free Consultation', 'Quick Response', 'Projects, Hiring & Training'],
  },

  enquiryOptions: [
    'E-commerce Solutions',
    'IT Consulting & Resource Provisioning',
    'Recruitment Services',
    'Training & Internships',
    'Other',
  ],

  form: {
    eyebrow: 'Send an Enquiry',
    title: 'Let us know how we can help',
    text: 'Fill in the form and your email app will open with your message ready to send.',
    submit: 'Send Enquiry',
  },

  map: {
    title: 'Find us',
    note: 'Our office in Ameenpur, Hyderabad.',
  },

  socialTitle: 'Connect with us',
  socialText: 'Follow our updates, projects and learning sessions.',

  closing: {
    title: 'Ready to start?',
    text: 'Whether you need a product built, a team extended or a career started, we are ready to talk.',
    primary: { label: 'Explore Services', to: ROUTES.SERVICES },
    secondary: { label: 'Explore Training', to: ROUTES.TRAINING },
  },
});

const EMPTY_FORM = Object.freeze({
  name: '',
  email: '',
  phone: '',
  company: '',
  interest: '',
  message: '',
});

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = 'Please enter your name.';
  if (!EMAIL_PATTERN.test(values.email.trim()))
    errors.email = 'Please enter a valid email address.';
  if (!values.interest) errors.interest = 'Please choose what you are interested in.';
  if (values.message.trim().length < 10)
    errors.message = 'Please share a few more details (at least 10 characters).';
  return errors;
}

export default function ContactPage() {
  const c = CONTACT_CONTENT;
  const phoneDigits = SITE.contact.phone.replace(/\D/g, '');
  const [values, setValues] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    const subject = `Website enquiry: ${values.interest}`;
    const body = [
      `Name: ${values.name}`,
      `Email: ${values.email}`,
      `Phone: ${values.phone || '-'}`,
      `Company: ${values.company || '-'}`,
      `Interested in: ${values.interest}`,
      '',
      values.message,
    ].join('\n');

    window.location.href = `mailto:${SITE.contact.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
    setValues(EMPTY_FORM);
  };

  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(SITE.contact.address)}&output=embed`;

  const infoCards = [
    {
      id: 'phone',
      label: 'Call us',
      value: SITE.contact.phone,
      href: `tel:+${phoneDigits}`,
    },
    {
      id: 'whatsapp',
      label: 'WhatsApp',
      value: SITE.contact.phone,
      href: `https://wa.me/${phoneDigits}`,
      external: true,
    },
    {
      id: 'email',
      label: 'Email',
      value: SITE.contact.email,
      href: `mailto:${SITE.contact.email}`,
    },
    {
      id: 'address',
      label: 'Visit us',
      value: SITE.contact.address,
      href: null,
    },
  ];

  return (
    <main className="ct">
      {/* Hero */}
      <section className="ct-hero">
        <Container className="ct-hero__inner">
          <nav className="ct-crumbs" aria-label="Breadcrumb">
            {c.hero.crumbs.map((crumb, i) => (
              <span key={crumb.label}>
                {i > 0 && <span className="ct-crumbs__sep">›</span>}
                {crumb.to ? <Link to={crumb.to}>{crumb.label}</Link> : <span>{crumb.label}</span>}
              </span>
            ))}
          </nav>
          <h1 className="ct-hero__title">
            {c.hero.title} <span>{c.hero.accent}</span>
          </h1>
          <p className="ct-hero__lead">{c.hero.lead}</p>
          <ul className="ct-pills">
            {c.hero.pills.map((pill) => (
              <li key={pill}>{pill}</li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Info cards */}
      {SITE.contact.showPhoneAndEmail && (
        <section className="ct-info-wrap">
          <Container>
            <div className="ct-info">
              {infoCards.map((card) => (
                <article className="ct-info__card" key={card.id}>
                  <p className="ct-info__label">{card.label}</p>
                  {card.href ? (
                    <a
                      className="ct-info__value"
                      href={card.href}
                      target={card.external ? '_blank' : undefined}
                      rel={card.external ? 'noreferrer' : undefined}
                    >
                      {card.value}
                    </a>
                  ) : (
                    <p className="ct-info__value">{card.value}</p>
                  )}
                </article>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* Form + map */}
      <section className="ct-section">
        <Container>
          <div className="ct-split">
            <div className="ct-form-card">
              <header className="ct-heading">
                <p className="ct-eyebrow">{c.form.eyebrow}</p>
                <h2 className="ct-heading__title">{c.form.title}</h2>
                <p className="ct-heading__text">{c.form.text}</p>
              </header>

              {sent && (
                <p className="ct-alert" role="status">
                  Thank you! Your email app should now open with your enquiry.
                  {SITE.contact.showPhoneAndEmail &&
                    ` If it does not, email us directly at ${SITE.contact.email}.`}
                </p>
              )}

              <form className="ct-form" onSubmit={handleSubmit} noValidate>
                <div className="ct-form__row">
                  <Field
                    label="Full name *"
                    name="name"
                    value={values.name}
                    onChange={handleChange}
                    error={errors.name}
                    autoComplete="name"
                  />
                  <Field
                    label="Email *"
                    name="email"
                    type="email"
                    value={values.email}
                    onChange={handleChange}
                    error={errors.email}
                    autoComplete="email"
                  />
                </div>
                <div className="ct-form__row">
                  <Field
                    label="Phone"
                    name="phone"
                    type="tel"
                    value={values.phone}
                    onChange={handleChange}
                    autoComplete="tel"
                  />
                  <Field
                    label="Company"
                    name="company"
                    value={values.company}
                    onChange={handleChange}
                    autoComplete="organization"
                  />
                </div>

                <label className="ct-field">
                  <span className="ct-field__label">I am interested in *</span>
                  <select
                    name="interest"
                    value={values.interest}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.interest)}
                    className={errors.interest ? 'is-error' : ''}
                  >
                    <option value="">Select an option</option>
                    {c.enquiryOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  {errors.interest && <span className="ct-field__error">{errors.interest}</span>}
                </label>

                <label className="ct-field">
                  <span className="ct-field__label">Message *</span>
                  <textarea
                    name="message"
                    rows={5}
                    value={values.message}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.message)}
                    className={errors.message ? 'is-error' : ''}
                    placeholder="Tell us about your project, role or learning goals"
                  />
                  {errors.message && <span className="ct-field__error">{errors.message}</span>}
                </label>

                <button type="submit" className="ct-btn ct-btn--primary">
                  {c.form.submit}
                </button>
              </form>
            </div>

            <div className="ct-map-card">
              <header className="ct-heading ct-heading--left">
                <h2 className="ct-heading__title">{c.map.title}</h2>
                <p className="ct-heading__text">{c.map.note}</p>
              </header>
              <div className="ct-map">
                <iframe
                  title="Megonix AI office location"
                  src={mapSrc}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <p className="ct-address">{SITE.contact.address}</p>
            </div>
          </div>
        </Container>
      </section>

      {/* Social */}
      <section className="ct-social">
        <Container>
          <div className="ct-social__inner">
            <div>
              <h2 className="ct-social__title">{c.socialTitle}</h2>
              <p className="ct-social__text">{c.socialText}</p>
            </div>
            <ul className="ct-social__list">
              {SITE.socials.map((s) => (
                <li key={s.id}>
                  <a href={s.href} target="_blank" rel="noreferrer">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* Closing */}
      <section className="ct-closing-wrap">
        <Container>
          <div className="ct-closing">
            <div>
              <h2 className="ct-closing__title">{c.closing.title}</h2>
              <p className="ct-closing__text">{c.closing.text}</p>
            </div>
            <div className="ct-closing__actions">
              <Link className="ct-btn ct-btn--primary" to={c.closing.primary.to}>
                {c.closing.primary.label}
              </Link>
              <Link className="ct-btn ct-btn--ghost" to={c.closing.secondary.to}>
                {c.closing.secondary.label}
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}

function Field({ label, name, value, onChange, error, type = 'text', autoComplete }) {
  return (
    <label className="ct-field">
      <span className="ct-field__label">{label}</span>
      <input
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        autoComplete={autoComplete}
        aria-invalid={Boolean(error)}
        className={error ? 'is-error' : ''}
      />
      {error && <span className="ct-field__error">{error}</span>}
    </label>
  );
}
