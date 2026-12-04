import { Button } from '@/components/ui/index.js';

/** Full-width hero banner with headline, lead text and primary calls to action. */
export default function HeroSection({ content }) {
  const [firstLine, secondLine] = content.title;

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__backdrop" aria-hidden="true" />
      <div className="container hero__content">
        <p className="kicker">
          {content.kicker} <span className="kicker__line" aria-hidden="true" />
        </p>
        <h1 id="hero-title">
          {firstLine}
          <br />
          {secondLine}
        </h1>
        <h2 className="hero__accent">{content.accent}</h2>
        <p className="hero__lead">{content.lead}</p>

        <div className="hero__actions">
          <Button to={content.primaryCta.to}>{content.primaryCta.label} →</Button>
          <Button href={content.secondaryCta.href} variant="outline">
            <span className="play-icon" aria-hidden="true">
              ▶
            </span>{' '}
            {content.secondaryCta.label}
          </Button>
        </div>
      </div>
    </section>
  );
}
