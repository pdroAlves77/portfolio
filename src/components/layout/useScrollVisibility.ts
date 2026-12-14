'use client';

import { useEffect, useState } from 'react';

const SCROLL_THRESHOLD = 12;
const TOP_THRESHOLD = 32;

export function useScrollVisibility() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let previous = Math.max(0, window.scrollY);
    let turningPoint = previous;
    let direction = 0;
    let frame = 0;

    function update() {
      frame = 0;
      const position = Math.max(0, window.scrollY);
      const nextDirection = Math.sign(position - previous);
      if (nextDirection && nextDirection !== direction) {
        direction = nextDirection;
        turningPoint = previous;
      }
      if (position <= TOP_THRESHOLD) setVisible(true);
      else if (Math.abs(position - turningPoint) >= SCROLL_THRESHOLD) setVisible(direction < 0);
      previous = position;
    }

    function onScroll() {
      if (!frame) frame = window.requestAnimationFrame(update);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return visible;
}
