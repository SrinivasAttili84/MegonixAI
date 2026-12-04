import { describe, expect, it, vi, beforeEach } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import NewsletterForm from './NewsletterForm.jsx';
import { subscribeToNewsletter } from '@/services/index.js';
import { renderWithRouter } from '@/test/renderWithRouter.jsx';
import { MESSAGES } from '@/constants/index.js';

vi.mock('@/services/index.js', () => ({
  subscribeToNewsletter: vi.fn(),
}));

describe('NewsletterForm', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('shows a validation message and does not call the API for an invalid email', async () => {
    const user = userEvent.setup();
    renderWithRouter(<NewsletterForm />);

    await user.type(screen.getByLabelText('Email address'), 'not-an-email');
    await user.click(screen.getByRole('button', { name: 'Subscribe' }));

    expect(await screen.findByText(MESSAGES.newsletter.invalidEmail)).toBeInTheDocument();
    expect(subscribeToNewsletter).not.toHaveBeenCalled();
  });

  it('subscribes a valid email and shows the success message', async () => {
    subscribeToNewsletter.mockResolvedValue({ ok: true });
    const user = userEvent.setup();
    renderWithRouter(<NewsletterForm />);

    await user.type(screen.getByLabelText('Email address'), 'team@megonix.ai');
    await user.click(screen.getByRole('button', { name: 'Subscribe' }));

    await waitFor(() =>
      expect(screen.getByRole('status')).toHaveTextContent(MESSAGES.newsletter.success)
    );
    expect(subscribeToNewsletter).toHaveBeenCalledWith('team@megonix.ai');
  });

  it('shows a generic error when the API fails', async () => {
    subscribeToNewsletter.mockRejectedValue(new Error('network'));
    const user = userEvent.setup();
    renderWithRouter(<NewsletterForm />);

    await user.type(screen.getByLabelText('Email address'), 'team@megonix.ai');
    await user.click(screen.getByRole('button', { name: 'Subscribe' }));

    expect(await screen.findByText(MESSAGES.newsletter.genericError)).toBeInTheDocument();
  });
});
