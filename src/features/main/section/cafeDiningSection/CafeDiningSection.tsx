'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import Link from 'next/link';

import { LongArrow } from '@/components/icons';
import { useBreakpoint } from '@/libs/mediaQuery';

import styles from './CafeDiningSection.module.scss';

import type { ReactNode } from 'react';

gsap.registerPlugin(ScrollTrigger);
interface CafeDiningItem {
  id: number;
  imagePc: string;
  imageMo: string;
  alt: string;
  headline: string;
  description: ReactNode;
  link: string;
}

const CafeDiningSection = () => {
  const isPc = useBreakpoint('pc');
  const cafediningSectionRef = useRef<HTMLDivElement>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const cafediningData: CafeDiningItem[] = [
    {
      id: 1,
      imagePc: '/img/main/cafedining-01.webp',
      imageMo: '/img/main/mo-cafedining-01.webp',
      alt: 'cafedining1',
      headline: '자연과 맞닿아 있는 카페',
      description: (
        <>
          바람에 흔들이는 나뭇잎, 그 사이로 떨어지는 따스한 햇살,
          <br />
          계절이 변화할 때마다 달라지는 모습의 아웃도어 카페
        </>
      ),
      link: '/',
    },
    {
      id: 2,
      imagePc: '/img/main/cafedining-02.webp',
      imageMo: '/img/main/mo-cafedining-02.webp',
      alt: 'cafedining2',
      headline: isPc
        ? '계절의 변화를 오감으로 느낄 수 있는 레스토랑'
        : '계절의 변화를 느낄 수 있는 레스토랑',
      description: (
        <>
          개방형으로 펼쳐지는 아웃도어 다이닝에서는
          <br />
          필드에서 느꼈던 모닥불 앞에서의 유대감을 느낄 수 있습니다.
        </>
      ),
      link: '/',
    },
  ];

  const handleMouseEnter = (index: number) => (): void => {
    setHoveredIndex(index);
  };

  const handleMouseLeave = (): void => {
    setHoveredIndex(null);
  };

  useEffect(() => {
    if (!cafediningSectionRef.current) return;

    const ctx = gsap.context(() => {
      const targets = gsap.utils.toArray(`.${styles.group}`);

      gsap.from(targets, {
        y: '200',
        opacity: 0,
        ease: 'power1.out',
        stagger: {
          amount: 0.2,
        },
        duration: 1,
        scrollTrigger: {
          trigger: cafediningSectionRef.current,
          start: 'top center',
          end: 'center bottom',
        },
      });
    }, cafediningSectionRef);

    ScrollTrigger.refresh();
    return () => {
      ctx.revert();
    };
  }, [isPc]);

  return (
    <div ref={cafediningSectionRef} className={styles['cafedining-section']}>
      <div className={styles.inner}>
        <div className={styles['section-title']}>Cafe&Dining</div>
        <div className={styles['content-wrap']}>
          {cafediningData.map((item, index) => (
            <div className={styles.group} key={item.id}>
              <div className={styles['image-area']}>
                <Image
                  src={isPc ? item.imagePc : item.imageMo}
                  alt={item.alt}
                  width={isPc ? 540 : 678}
                  height={isPc ? 340 : 260}
                  className={hoveredIndex === index ? styles['is-hovered'] : ''}
                />
              </div>
              <div className={styles['text-area']}>
                <div className={styles.headline}>{item.headline}</div>
                <p className={styles.description}>{item.description}</p>
                <Link
                  href={item.link}
                  className={styles.link}
                  onMouseEnter={handleMouseEnter(index)}
                  onMouseLeave={handleMouseLeave}
                >
                  자세히 보기
                  <LongArrow size={isPc ? '4.2rem' : '3.6rem'} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CafeDiningSection;
