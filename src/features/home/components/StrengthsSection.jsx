import { Container, SectionHeader } from '@/components/ui/index.js';

/** Four differentiators shown as icon cards. */
export default function StrengthsSection({ content }) {
  return (
    <Container as="section" className="section strengths" aria-labelledby="strengths-title">
      <SectionHeader
        eyebrow={content.eyebrow}
        title={content.title}
        description={content.description}
      />

      <ul className="strength-grid">
        {content.items.map((item) => (
          <li key={item.id} className="strength">
            <span className="strength__icon" aria-hidden="true">
              {item.icon}
            </span>
            <h3 className="strength__title">{item.title}</h3>
          </li>
        ))}
      </ul>
    </Container>
  );
}
