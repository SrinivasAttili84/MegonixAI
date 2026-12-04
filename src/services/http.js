import { env } from '@/config/env.js';

/**
 * Error thrown for non-2xx responses. Carries the HTTP status so callers can react.
 */
export class ApiError extends Error {
  constructor(message, status, body) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.body = body;
  }
}

/**
 * Thin fetch wrapper: JSON in/out, base URL from config, consistent errors.
 * @param {string} path  Path beginning with "/", e.g. "/newsletter/subscribe"
 * @param {RequestInit & { json?: unknown }} [options]
 */
export async function request(path, { json, headers, ...options } = {}) {
  const response = await fetch(`${env.apiBaseUrl}${path}`, {
    ...options,
    headers: {
      Accept: 'application/json',
      ...(json !== undefined && { 'Content-Type': 'application/json' }),
      ...headers,
    },
    ...(json !== undefined && { body: JSON.stringify(json) }),
  });

  const body = response.headers.get('content-type')?.includes('application/json')
    ? await response.json()
    : null;

  if (!response.ok) {
    throw new ApiError(
      body?.message ?? `Request failed with status ${response.status}`,
      response.status,
      body
    );
  }
  return body;
}
