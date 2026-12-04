import { NavLink } from 'react-router-dom';
import { Button, Container, Logo } from '@/components/ui/index.js';
import { NAV_ITEMS, ROUTES } from '@/constants/index.js';
import { useToggle } from '@/hooks/index.js';
import { cx } from '@/utils/index.js';

/** Sticky top navigation. Collapses into a toggle menu below 1024px. */
export default function Navbar() {
  const menu = useToggle(false);

  return (
    <header className="navbar">
      <Container className="navbar__inner">
        <Logo />

        <nav
          id="primary-navigation"
          className={cx('navbar__links', menu.isOn && 'is-open')}
          aria-label="Primary"
        >
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.label}
              to={item.to}
              end={item.to === ROUTES.HOME}
              onClick={menu.close}
              className={({ isActive }) => cx('navbar__link', isActive && 'is-active')}
            >
              {item.label}
              {item.hasMenu && (
                <span className="navbar__caret" aria-hidden="true">
                  ▾
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="navbar__actions">
          <Button to={ROUTES.CONTACT} size="sm" className="navbar__cta">
            Get in Touch →
          </Button>
          <button
            type="button"
            className="navbar__toggle"
            onClick={menu.toggle}
            aria-label={menu.isOn ? 'Close menu' : 'Open menu'}
            aria-expanded={menu.isOn}
            aria-controls="primary-navigation"
          >
            {menu.isOn ? '✕' : '☰'}
          </button>
        </div>
      </Container>
    </header>
  );
}
