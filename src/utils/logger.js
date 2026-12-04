import { env } from '@/config/env.js';

/**
 * Small logger wrapper. Debug output only appears when VITE_ENABLE_DEBUG=true.
 * Errors and warnings always print, so production issues stay visible.
 */
export const logger = {
  debug: (...args) => {
    if (env.enableDebug) console.debug('[megonix]', ...args);
  },
  warn: (...args) => console.warn('[megonix]', ...args),
  error: (...args) => console.error('[megonix]', ...args),
};
