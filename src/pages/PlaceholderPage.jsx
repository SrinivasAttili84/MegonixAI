import { Container } from '@/components/ui/index.js';
import { MESSAGES } from '@/constants/index.js';

/** Temporary page for routes that are planned but not designed yet. */
export default function PlaceholderPage({ title }) {
  return (
    <Container as="section" className="page-state">
      <h1>{title}</h1>
      <p>{MESSAGES.common.comingSoon}</p>
    </Container>
  );
}
