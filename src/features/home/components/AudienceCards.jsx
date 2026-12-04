import { Link } from 'react-router-dom';
import { Container } from '@/components/ui/index.js';
import { cx } from '@/utils/index.js';

/** Two cards that route visitors by audience: businesses and learners. */
export default function AudienceCards({ items }) {
  return (
    <Container as="section" className="audience" aria-label="Who we serve">
      {items.map((item) => (
        <article key={item.id} className={cx('audience__card', `audience__card--${item.tone}`)}>
          <span className={cx('pill', item.tone === 'light' && 'pill--light')}>{item.pill}</span>
          <h3>{item.title}</h3>
          <p>{item.body}</p>
          <Link
            to={item.cta.to}
            className={cx('text-link', item.tone === 'dark' && 'text-link--light')}
          >
            {item.cta.label} →
          </Link>
          <div className={`audience__visual audience__visual--${item.id}`} aria-hidden="true" />
        </article>
      ))}
    </Container>
  );
}
