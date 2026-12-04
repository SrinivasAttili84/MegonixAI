/**
 * Joins class names, skipping falsy values.
 * @example cx('btn', isActive && 'is-active') // -> 'btn is-active'
 * @param {...(string|false|null|undefined)} classes
 * @returns {string}
 */
export function cx(...classes) {
  return classes.filter(Boolean).join(' ');
}
