import { Button, Container, SectionHeader } from '@/components/ui/index.js';

/** Portfolio teaser: device mockups beside a short description and a link. */
export default function WorkShowcase({ content }) {
  return (
    <Container as="section" className="section work" aria-labelledby="work-title">
      <div className="work__visual" aria-hidden="true">
        <div className="work__blob" />
        <div className="device device--desktop" />
        <div className="device device--tablet" />
        <div className="device device--phone" />
      </div>

      <div className="work__text">
        <SectionHeader
          eyebrow={content.eyebrow}
          title={content.title}
          description={content.description}
        />
        <Button to={content.cta.to} variant="ghost">
          {content.cta.label} →
        </Button>
      </div>
    </Container>
  );
}
