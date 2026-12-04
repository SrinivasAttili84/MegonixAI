/** Public API of the data layer. Components import from here, never from individual service files. */
export { request, ApiError } from './http.js';
export { subscribeToNewsletter } from './newsletter.service.js';
export { getHomeContent } from './content.service.js';
