import { Link } from 'react-router-dom';
import { ROUTES } from '@/constants/index.js';
import { cx } from '@/utils/index.js';

/** Megonix mark and wordmark, linked to the home page. */
export default function Logo({ size = 'md' }) {
  return (
    <Link to={ROUTES.HOME} className={cx('logo', `logo--${size}`)} aria-label="Megonix AI home">
      <svg viewBox="0 0 40 40" className="logo__mark" aria-hidden="true" focusable="false">
        <path
          d="M4 32 L12 10 L20 24 L28 10 L36 32 L30 32 L28 22 L20 36 L12 22 L10 32 Z"
          fill="currentColor"
        />
      </svg>
      <span className="logo__text">
        Megonix <span>AI</span>
      </span>
    </Link>
  );
}
