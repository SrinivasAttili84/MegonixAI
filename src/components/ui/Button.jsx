import { Link } from 'react-router-dom';
import { cx } from '@/utils/index.js';

/**
 * Reusable button / link.
 * - Pass `to` for an in-app route (renders a router Link).
 * - Pass `href` for an external or in-page anchor.
 * - Otherwise renders a native <button>.
 *
 * @param {'primary'|'ghost'|'outline'|'outline-light'|'light'} [props.variant='primary']
 * @param {'md'|'sm'} [props.size='md']
 */
export default function Button({
  variant = 'primary',
  size = 'md',
  to,
  href,
  type = 'button',
  className,
  children,
  ...rest
}) {
  const classes = cx('btn', `btn--${variant}`, size === 'sm' && 'btn--sm', className);

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {children}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <button type={type} className={classes} {...rest}>
      {children}
    </button>
  );
}
