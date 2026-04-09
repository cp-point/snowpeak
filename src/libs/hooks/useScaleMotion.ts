import { useEffect } from 'react';

import type { RefObject } from 'react';

export interface UseScaleMotionProps {
  items: RefObject<HTMLImageElement | null>[];
}

const useScaleMotion = ({ items }: UseScaleMotionProps) => {
  useEffect(() => {
    if (!items.length) return;

    const scaleMotionObserver = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            (entry.target as HTMLImageElement).style.scale = '1';
            scaleMotionObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.3,
      },
    );

    items.forEach(el => {
      if (!el.current) return;

      el.current.style.transition =
        'scale 2s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
      el.current.style.scale = '1.2';

      scaleMotionObserver.observe(el.current);
    });

    return () => {
      scaleMotionObserver.disconnect();
    };
  }, [items]);
};

export default useScaleMotion;
