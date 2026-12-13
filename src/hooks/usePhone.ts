import { useSyncExternalStore } from 'react';

// phones (either way up) and tablets held upright: wherever the wide cover cannot fit one screen
const PHONE = '(max-width: 699.98px), (max-width: 1100px) and (orientation: portrait), (max-height: 500px) and (orientation: landscape)';
const subscribe = (change: () => void) => {
  const mq = window.matchMedia(PHONE);
  mq.addEventListener('change', change);
  return () => mq.removeEventListener('change', change);
};

/** True on a phone or an upright tablet. */
export const usePhone = () => useSyncExternalStore(subscribe, () => window.matchMedia(PHONE).matches);
