import { useEffect, useState } from 'react';

/** which chapter is under the reader's eye: the last one whose top has passed 40% of the screen */
export function useChapter() {
  const [current, setCurrent] = useState('');
  useEffect(() => {
    let frame = 0;
    const look = () => {
      frame = 0;
      const line = window.innerHeight * 0.4;
      let id = '';
      document.querySelectorAll<HTMLElement>('[data-chapter]').forEach((el) => {
        if (el.getBoundingClientRect().top <= line) id = el.id;
      });
      setCurrent(id);
    };
    const on = () => { if (!frame) frame = requestAnimationFrame(look); };
    look();
    window.addEventListener('scroll', on, { passive: true });
    return () => {
      window.removeEventListener('scroll', on);
      cancelAnimationFrame(frame);
    };
  }, []);
  return current;
}
