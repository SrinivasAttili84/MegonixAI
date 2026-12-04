import { describe, expect, it } from 'vitest';
import { isValidEmail } from './validators.js';

describe('isValidEmail', () => {
  it.each(['hello@megonix.ai', '  padded@example.com  ', 'first.last+tag@sub.domain.in'])(
    'accepts %s',
    (value) => {
      expect(isValidEmail(value)).toBe(true);
    }
  );

  it.each(['', 'plain-text', 'missing@tld', '@no-user.com', 'space in@mail.com', null, undefined])(
    'rejects %j',
    (value) => {
      expect(isValidEmail(value)).toBe(false);
    }
  );
});
