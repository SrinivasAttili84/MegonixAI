import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

/** Renders UI inside a router so Link / NavLink work in tests. */
export function renderWithRouter(ui, { route = '/' } = {}) {
  return render(<MemoryRouter initialEntries={[route]}>{ui}</MemoryRouter>);
}
