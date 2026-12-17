import { Button, Container, SectionHeader } from '@/components/ui/index.js';

const BASE = import.meta.env.BASE_URL;

/** Portfolio teaser: device mockups showing site screenshots beside a short description and a link. */
export default function WorkShowcase({ content }) {
  return (
    <Container as="section" className="section work" aria-labelledby="work-title">
      <div className="work__visual" aria-hidden="true">
        <div className="work__blob" />
        <div className="device device--desktop">
          <img src={`${BASE}images/work/home-laptop.jpg`} alt="" loading="lazy" />
        </div>
        <div className="device device--tablet">
          <img src={`${BASE}images/work/training-tablet.jpg`} alt="" loading="lazy" />
        </div>
        <div className="device device--phone">
          <img src={`${BASE}images/work/home-phone.jpg`} alt="" loading="lazy" />
        </div>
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
