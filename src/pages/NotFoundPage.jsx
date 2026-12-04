import { Button, Container } from '@/components/ui/index.js';
import { MESSAGES, ROUTES } from '@/constants/index.js';

/** Shown for any URL that does not match a route. */
export default function NotFoundPage() {
  return (
    <Container as="section" className="page-state">
      <p className="eyebrow">404</p>
      <h1>{MESSAGES.common.notFoundTitle}</h1>
      <p>{MESSAGES.common.notFoundBody}</p>
      <Button to={ROUTES.HOME}>Back to home</Button>
    </Container>
  );
}
