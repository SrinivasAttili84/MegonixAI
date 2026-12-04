import { hasBackend } from '@/config/env.js';
import { request } from './http.js';
import { HOME_CONTENT } from '@/features/home/data/homeContent.js';

const SIMULATED_DELAY_MS = 150;

/**
 * Loads the content for the home page.
 * Uses the CMS endpoint when a backend is configured; otherwise returns the bundled content.
 * @returns {Promise<typeof HOME_CONTENT>}
 */
export async function getHomeContent() {
  if (!hasBackend) {
    await new Promise((resolve) => setTimeout(resolve, SIMULATED_DELAY_MS));
    return HOME_CONTENT;
  }
  return request('/cms/home');
}
