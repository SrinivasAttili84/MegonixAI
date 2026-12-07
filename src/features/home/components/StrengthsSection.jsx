import { Container, SectionHeader } from '@/components/ui/index.js';

const svgProps = {
  viewBox: '0 0 24 24',
  width: 26,
  height: 26,
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': 'true',
  focusable: 'false',
};

/** Icon set used by the strengths cards, keyed by the `icon` value in homeContent. */
const ICONS = {
  spark: (
    <svg {...svgProps}>
      <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z" />
      <path d="M19 16l.7 1.8L21.5 18.5l-1.8.7L19 21l-.7-1.8-1.8-.7 1.8-.7z" />
    </svg>
  ),
  people: (
    <svg {...svgProps}>
      <circle cx="9" cy="8" r="3" />
      <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
      <circle cx="17" cy="9" r="2.5" />
      <path d="M15 14c3 0 6 2 6 5" />
    </svg>
  ),
  code: (
    <svg {...svgProps}>
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  ),
  link: (
    <svg {...svgProps}>
      <circle cx="8" cy="12" r="5" />
      <circle cx="16" cy="12" r="5" />
    </svg>
  ),
};

/** Four differentiators shown as dark icon cards with a short description. */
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
            <span className="strength__icon">{ICONS[item.icon]}</span>
            <h3 className="strength__title">{item.title}</h3>
            <p className="strength__text">{item.description}</p>
          </li>
        ))}
      </ul>
    </Container>
  );
}
