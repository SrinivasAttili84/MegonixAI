import { describe, expect, it, vi } from 'vitest';
import { fireEvent, screen } from '@testing-library/react';
import Button from './Button.jsx';
import { renderWithRouter } from '@/test/renderWithRouter.jsx';

describe('Button', () => {
  it('renders a native button by default and fires onClick', () => {
    const onClick = vi.fn();
    renderWithRouter(<Button onClick={onClick}>Save</Button>);

    const button = screen.getByRole('button', { name: 'Save' });
    expect(button).toHaveClass('btn', 'btn--primary');
    fireEvent.click(button);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('renders a router link when `to` is provided', () => {
    renderWithRouter(<Button to="/contact">Contact</Button>);
    expect(screen.getByRole('link', { name: 'Contact' })).toHaveAttribute('href', '/contact');
  });

  it('renders an anchor when `href` is provided and applies size modifier', () => {
    renderWithRouter(
      <Button href="#story" variant="outline" size="sm">
        Story
      </Button>
    );
    const link = screen.getByRole('link', { name: 'Story' });
    expect(link).toHaveAttribute('href', '#story');
    expect(link).toHaveClass('btn--outline', 'btn--sm');
  });
});
