'use client';

import { useEffect } from 'react';

import type { RefObject } from 'react';

export interface FixedBgItemType {
  bgRef: RefObject<HTMLImageElement | HTMLVideoElement | null>;
  startRef: RefObject<HTMLElement | null>;
}

export interface UseControlFixedBgProps {
  items: FixedBgItemType[];
}

export const useControlFixedBg = ({ items }: UseControlFixedBgProps) => {
  useEffect(() => {
    if (!items.length) return;

    const observers: IntersectionObserver[] = [];

    items.forEach(item => {
      const startElement = item.startRef.current;
      const bgElement = item.bgRef.current;

      if (!startElement || !bgElement) return;

      const startObserver = new IntersectionObserver(
        entries => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              bgElement.style.opacity = '1';
            } else {
              bgElement.style.opacity = '0';
            }
          });
        },
        {
          threshold: 0,
        },
      );

      startObserver.observe(startElement);
      observers.push(startObserver);
    });

    return () => {
      observers.forEach(observer => {
        observer.disconnect();
      });
    };
  }, [items]);
};
