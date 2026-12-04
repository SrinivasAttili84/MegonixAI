import { hasBackend } from '@/config/env.js';
import { request } from './http.js';

const SIMULATED_DELAY_MS = 600;

/**
 * Subscribes an email to the newsletter.
 * Uses the real API when VITE_API_BASE_URL is set; otherwise resolves after a short delay (mock).
 * @param {string} email
 * @returns {Promise<{ ok: true }>}
 */
export async function subscribeToNewsletter(email) {
  if (!hasBackend) {
    await new Promise((resolve) => setTimeout(resolve, SIMULATED_DELAY_MS));
    return { ok: true };
  }
  return request('/newsletter/subscribe', { method: 'POST', json: { email } });
}
