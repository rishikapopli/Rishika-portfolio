import { useSyncExternalStore } from 'react';

const PHONE = '(max-width: 699.98px)';
const subscribe = (change: () => void) => {
  const mq = window.matchMedia(PHONE);
  mq.addEventListener('change', change);
  return () => mq.removeEventListener('change', change);
};

/** True at phone width. */
export const usePhone = () => useSyncExternalStore(subscribe, () => window.matchMedia(PHONE).matches);
