import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

import styles from './ScrollIndicator.module.scss';

const ScrollIndicator = () => {
  const indicatorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!indicatorRef.current) return;

    const indicator = indicatorRef.current;
    let ticking = false;
    let isVisible = true;

    const scrollY = Math.max(0, window.scrollY);

    if (scrollY <= 100) {
      gsap.to(indicator, {
        opacity: 1,
        duration: 1,
        delay: 1,
        ease: 'power2.out',
      });
    }

    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const scrollY = Math.max(0, window.scrollY);

          if (scrollY <= 100) {
            if (!isVisible) {
              gsap.to(indicator, {
                y: 0,
                opacity: 1,
                duration: 0.3,
                ease: 'power2.out',
              });
              isVisible = true;
            }
          } else {
            if (isVisible) {
              gsap.to(indicator, {
                y: -50,
                opacity: 0,
                duration: 0.5,
                ease: 'power2.out',
              });
              isVisible = false;
            }
          }

          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <>
      <div className={styles['scroll-indicator']} ref={indicatorRef}></div>
    </>
  );
};

export default ScrollIndicator;
