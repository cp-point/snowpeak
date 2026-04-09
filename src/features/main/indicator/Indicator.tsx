'use client';

import { useEffect, useRef, useState } from 'react';
import clsx from 'clsx';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';

import styles from './Indicator.module.scss';

import type { ReactNode } from 'react';

interface SectionItem {
  id: string;
  label: string | ReactNode;
}

gsap.registerPlugin(ScrollTrigger);

const sections: SectionItem[] = [
  { id: 'promotions', label: 'promotions' },
  { id: 'product', label: 'product' },
  { id: 'campfield', label: 'campfield' },
  { id: 'cafe-dining', label: 'cafe & dining' },
  {
    id: 'festival',
    label: (
      <Image
        src="/img/main/festival-logo.webp"
        alt="festival logo"
        width={45}
        height={15}
      />
    ),
  },
  { id: 'program', label: 'program' },
  { id: 'service', label: 'user service' },
];

const Indicator = ({ isEmptyBanner }: { isEmptyBanner: boolean }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const activeBarRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    itemRefs.current = itemRefs.current.slice(0, sections.length);

    const triggers = sections.map((section, index) =>
      ScrollTrigger.create({
        trigger: `#${section.id}`,
        start: 'top center',
        end: 'bottom center',
        onEnter: () => {
          setActiveIndex(index);
        },
        onEnterBack: () => {
          setActiveIndex(index);
        },
      }),
    );

    ScrollTrigger.refresh();
    return () => {
      triggers.forEach(trigger => {
        trigger.kill();
      });
    };
  }, []);

  useEffect(() => {
    const activeItem = itemRefs.current[activeIndex];
    const bar = activeBarRef.current;
    if (activeItem && bar) {
      const offsetTop = activeItem.offsetTop;
      bar.style.transform = `translateY(${offsetTop.toString()}px)`;
    }
  }, [activeIndex]);

  return (
    <div ref={containerRef} className={styles.indicator}>
      <div
        ref={activeBarRef}
        className={clsx(styles.item, styles['active-bar'], {
          [styles['is-white']]: sections[activeIndex]?.id === 'campfield',
        })}
      >
        <span className={styles.dot}></span>
        <span className={styles.label}>{sections[activeIndex]?.label}</span>
      </div>
      {sections.map((section, index) => (
        <button
          type="button"
          key={section.id}
          ref={el => {
            itemRefs.current[index] = el;
          }}
          className={clsx(
            styles.item,
            {
              [styles['is-active']]: index === activeIndex,
              [styles['is-white']]: sections[activeIndex]?.id === 'campfield',
            },
            isEmptyBanner && index === 0 && 'hide',
          )}
          onClick={() => {
            scrollToSection(section.id);
          }}
        >
          <span className={styles.dot}></span>
        </button>
      ))}
    </div>
  );
};

export default Indicator;
