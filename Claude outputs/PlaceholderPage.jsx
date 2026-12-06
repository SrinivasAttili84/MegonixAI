import { Link } from 'react-router-dom';
import { Container } from '@/components/ui/index.js';
import { ROUTES } from '@/constants/index.js';
import '@/styles/placeholder.css';

/**
 * Themed "coming soon" page for routes that are not built yet
 * (Our Work, Careers, Privacy Policy, Terms of Service).
 * Replace it with a real page when that page is ready.
 */
export default function PlaceholderPage({ title }) {
  return (
    <main className="ph">
      <section className="ph-hero">
        <Container className="ph-inner">
          <span className="ph-badge">Coming soon</span>
          <h1 className="ph-title">{title}</h1>
          <p className="ph-lead">
            We are excited you have visited this page! Our team is working hard to build{' '}
            {title.toLowerCase()} for you, and it will be live shortly.
          </p>
          <p className="ph-sub">
            In the meantime, explore what we offer or get in touch. We would love to hear from you.
          </p>

          <div className="ph-actions">
            <Link className="ph-btn ph-btn--primary" to={ROUTES.HOME}>
              Back to Home
            </Link>
            <Link className="ph-btn ph-btn--ghost" to={ROUTES.SERVICES}>
              Explore Services
            </Link>
            <Link className="ph-btn ph-btn--ghost" to={ROUTES.CONTACT}>
              Contact Us
            </Link>
          </div>

          <div className="ph-progress" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
        </Container>
      </section>
    </main>
  );
}
