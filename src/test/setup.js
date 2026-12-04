import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

// Unmount rendered components and reset DOM between tests.
afterEach(() => {
  cleanup();
});

// jsdom does not implement scrollTo; the app calls it on every route change.
window.scrollTo = () => {};
