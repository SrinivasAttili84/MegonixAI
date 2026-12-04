/**
 * Typed access to environment variables.
 * Only variables prefixed with VITE_ are exposed to the browser (see .env.example).
 * Import `env` instead of reading import.meta.env directly, so every config value is in one place.
 */
export const env = Object.freeze({
  apiBaseUrl: (import.meta.env.VITE_API_BASE_URL ?? '').replace(/\/$/, ''),
  siteUrl: import.meta.env.VITE_SITE_URL ?? 'http://localhost:5173',
  enableDebug: import.meta.env.VITE_ENABLE_DEBUG === 'true',
  isProduction: import.meta.env.PROD,
  isDevelopment: import.meta.env.DEV,
});

/** True when a real backend is configured; otherwise services fall back to mock data. */
export const hasBackend = env.apiBaseUrl.length > 0;
