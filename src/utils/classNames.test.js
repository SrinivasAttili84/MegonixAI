import { describe, expect, it } from 'vitest';
import { cx } from './classNames.js';

describe('cx', () => {
  it('joins truthy class names', () => {
    expect(cx('btn', 'btn--primary')).toBe('btn btn--primary');
  });

  it('skips falsy values', () => {
    expect(cx('btn', false, null, undefined, '', 'is-active')).toBe('btn is-active');
  });

  it('returns an empty string when nothing is truthy', () => {
    expect(cx(false, null)).toBe('');
  });
});
