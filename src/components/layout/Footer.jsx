import { Link } from 'react-router-dom';
import { Container, Logo } from '@/components/ui/index.js';
import { FOOTER_COLUMNS, LEGAL_LINKS } from '@/constants/index.js';
import { SITE } from '@/config/site.js';
import NewsletterForm from '@/features/newsletter/NewsletterForm.jsx';

/** Site footer: brand, link columns, contact details and newsletter signup. */
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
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
                  {social.label.charAt(0)}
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

        <div>
          <h4>Get in Touch</h4>
          <ul className="footer__contact">
            <li>
              ✉ <a href={`mailto:${SITE.contact.email}`}>{SITE.contact.email}</a>
            </li>
            <li>☎ {SITE.contact.phone}</li>
            <li>⌖ {SITE.contact.address}</li>
          </ul>
        </div>

        <NewsletterForm />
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
