import { Container } from '@/components/ui/index.js';

/** Row of client names. Replace the text with approved logo images once licensed. */
export default function ClientsStrip({ content }) {
  return (
    <Container as="section" className="clients" aria-label="Clients">
      <p className="clients__label">{content.label}</p>
      <ul className="clients__row">
        {content.names.map((name) => (
          <li key={name} className="clients__item">
            {name}
          </li>
        ))}
      </ul>
    </Container>
  );
}
