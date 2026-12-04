import { useCallback, useState } from 'react';

/**
 * Boolean state with stable toggle/open/close helpers.
 * @param {boolean} [initial=false]
 */
export function useToggle(initial = false) {
  const [isOn, setIsOn] = useState(initial);
  const toggle = useCallback(() => setIsOn((v) => !v), []);
  const open = useCallback(() => setIsOn(true), []);
  const close = useCallback(() => setIsOn(false), []);
  return { isOn, toggle, open, close };
}
