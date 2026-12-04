import { Link } from 'react-router-dom';
import { Button, Container, SectionHeader } from '@/components/ui/index.js';

/** Grid of service tiles with a header and a link to the full services page. */
export default function ServicesSection({ content }) {
  return (
    <Container as="section" className="section services" aria-labelledby="services-title">
      <div className="services__intro">
        <SectionHeader
          eyebrow={content.eyebrow}
          title={content.title}
          description={content.description}
        />
        <Button to={content.cta.to} variant="ghost" className="section-cta">
          {content.cta.label} →
        </Button>
      </div>

      <ul className="service-grid">
        {content.items.map((service) => (
          <li key={service.id}>
            <Link to={content.cta.to} className="service-card">
              <span className="service-card__icon" aria-hidden="true">
                {service.icon}
              </span>
              <span className="service-card__title">{service.title}</span>
            </Link>
          </li>
        ))}
      </ul>
    </Container>
  );
}
