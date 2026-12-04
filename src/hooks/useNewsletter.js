import { useState } from 'react';
import { subscribeToNewsletter } from '@/services/index.js';
import { isValidEmail } from '@/utils/index.js';
import { MESSAGES } from '@/constants/index.js';

/**
 * Owns the newsletter form state: input value, status and feedback message.
 * Keeps the component purely presentational.
 */
export function useNewsletter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [message, setMessage] = useState('');

  const submit = async (event) => {
    event.preventDefault();
    if (!isValidEmail(email)) {
      setStatus('error');
      setMessage(MESSAGES.newsletter.invalidEmail);
      return;
    }

    setStatus('submitting');
    setMessage('');
    try {
      await subscribeToNewsletter(email.trim());
      setStatus('success');
      setMessage(MESSAGES.newsletter.success);
      setEmail('');
    } catch {
      setStatus('error');
      setMessage(MESSAGES.newsletter.genericError);
    }
  };

  return { email, setEmail, status, message, submit, isSubmitting: status === 'submitting' };
}
