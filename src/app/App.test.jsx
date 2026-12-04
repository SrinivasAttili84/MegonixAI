import { describe, expect, it } from 'vitest';
import { screen } from '@testing-library/react';
import App from './App.jsx';
import { renderWithRouter } from '@/test/renderWithRouter.jsx';
import { HOME_CONTENT } from '@/features/home/data/homeContent.js';

describe('App routing', () => {
  it('renders the home page hero after content loads', async () => {
    renderWithRouter(<App />, { route: '/' });

    expect(
      await screen.findByRole('heading', { level: 1, name: /Your Technology/i })
    ).toBeInTheDocument();
    expect(screen.getByText(HOME_CONTENT.hero.accent)).toBeInTheDocument();
  });

  it('renders the 404 page for unknown routes', async () => {
    renderWithRouter(<App />, { route: '/does-not-exist' });

    expect(await screen.findByRole('heading', { name: 'Page not found' })).toBeInTheDocument();
  });
});
