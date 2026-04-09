'use client';

import { useEffect } from 'react';

import type { RefObject } from 'react';

export interface UseTextMotionProps {
  items: RefObject<HTMLElement | null>[];
}

const useTextMotion = ({ items }: UseTextMotionProps) => {
  useEffect(() => {
    if (!items.length) return;

    const textMotionObserver = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).style.opacity = '1';
            (entry.target as HTMLElement).style.transform = 'translateY(0)';
            (entry.target as HTMLElement).style.transition =
              'opacity 2s ease-out, transform 2s ease-out';
            textMotionObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.4,
      },
    );

    items.forEach(el => {
      if (!el.current) return;

      el.current.style.opacity = '0';
      el.current.style.transform = 'translateY(50px)';

      textMotionObserver.observe(el.current);
    });

    return () => {
      textMotionObserver.disconnect();
    };
  }, [items]);
};

export default useTextMotion;
