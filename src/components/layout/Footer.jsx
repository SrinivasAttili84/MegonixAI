import { Link } from 'react-router-dom';
import { Container, Logo } from '@/components/ui/index.js';
import { FOOTER_COLUMNS, LEGAL_LINKS } from '@/constants/index.js';
import { SITE } from '@/config/site.js';
import NewsletterForm from '@/features/newsletter/NewsletterForm.jsx';
import '@/styles/footer.css';

/* Simple inline icons for each social network (24×24 viewBox). */
const SOCIAL_ICONS = {
  linkedin: (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.2 8h4.6v14H.2zM8 8h4.4v1.9h.1c.6-1.1 2.1-2.3 4.3-2.3 4.6 0 5.4 3 5.4 6.9V22h-4.6v-6.5c0-1.6 0-3.6-2.2-3.6s-2.5 1.7-2.5 3.5V22H8z"
      />
    </svg>
  ),
  x: (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M18.2 2h3.4l-7.4 8.5L23 22h-6.8l-5.3-7-6.1 7H1.4l7.9-9.1L1 2h7l4.8 6.4zM17 20h1.9L7.1 4H5z"
      />
    </svg>
  ),
  youtube: (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <rect
        x="1"
        y="4"
        width="22"
        height="16"
        rx="5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path fill="currentColor" d="M10 9l5 3-5 3z" />
    </svg>
  ),
  github: (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"
      />
    </svg>
  ),
};

/** Site footer: newsletter row, brand, link columns, contact and legal bar. */
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <Container className="footer__top">
        <NewsletterForm />
      </Container>

      <Container className="footer__grid">
        <div className="footer__brand">
          <Logo size="sm" />
          <p className="footer__tagline">{SITE.shortTagline}</p>
          <p className="footer__about">
            A technology company offering innovative solutions and practical learning opportunities.
          </p>
          <ul className="socials" aria-label="Social media">
            {SITE.socials.map((social) => (
              <li key={social.id}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={social.label}
                >
                  {SOCIAL_ICONS[social.id]}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {FOOTER_COLUMNS.map((column) => (
          <nav key={column.title} aria-label={column.title}>
            <h4>{column.title}</h4>
            <ul className="footer__links">
              {column.links.map((link) => (
                <li key={link.label}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div className="footer__contact-col">
          <h4>Get in Touch</h4>
          <ul className="footer__contact">
            {SITE.contact.showPhoneAndEmail && (
              <li>
                <a href={`mailto:${SITE.contact.email}`}>{SITE.contact.email}</a>
              </li>
            )}
            {SITE.contact.showPhoneAndEmail && (
              <li>
                <a href={`tel:+${SITE.contact.phone.replace(/\D/g, '')}`}>{SITE.contact.phone}</a>
              </li>
            )}
            <li>{SITE.contact.address}</li>
          </ul>
        </div>
      </Container>

      <Container className="footer__bottom">
        <span>
          © {year} {SITE.copyrightHolder}. All rights reserved.
        </span>
        <span className="footer__legal">
          {LEGAL_LINKS.map((link, index) => (
            <span key={link.to}>
              {index > 0 && ' | '}
              <Link to={link.to}>{link.label}</Link>
            </span>
          ))}
        </span>
      </Container>
    </footer>
  );
}
