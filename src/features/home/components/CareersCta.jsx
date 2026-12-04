import { Button, Container } from '@/components/ui/index.js';

/** Call-to-action banner that invites candidates to the careers page. */
export default function CareersCta({ content }) {
  return (
    <Container as="section" className="careers-cta-section" aria-labelledby="careers-title">
      <div className="careers-cta">
        <div>
          <h2 id="careers-title">{content.title}</h2>
          <p>{content.body}</p>
        </div>
        <Button to={content.cta.to} variant="outline-light">
          {content.cta.label} →
        </Button>
      </div>
    </Container>
  );
}
