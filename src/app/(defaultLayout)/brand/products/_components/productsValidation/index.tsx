import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import Link from 'next/link';

import styles from './ProductsValidation.module.scss';

const validationList = [
  {
    name: '솔리드 스테이크',
    image: '/img/brand/products/validation/validation-1-pc.webp',
    alt: '솔리드 스테이크 제품 이미지',
    href: '/brand/products/solid-stake-1995',
  },
  {
    name: '티타늄 머그',
    image: '/img/brand/products/validation/validation-2-pc.webp',
    alt: '티타늄 머그 제품 이미지',
    href: '/brand/products/titan-mug',
  },
  {
    name: '호즈키',
    image: '/img/brand/products/validation/validation-3-pc.webp',
    alt: '호즈키 제품 이미지',
    href: '/brand/products/hozuki-2010',
  },
  {
    name: '분리식 젓가락',
    image: '/img/brand/products/validation/validation-4-pc.webp',
    alt: '분리식 젓가락 제품 이미지',
    href: '/brand/products/detachable-chopsticks-1996',
  },
  {
    name: '트라메지노',
    image: '/img/brand/products/validation/validation-5-pc.webp',
    alt: '트라메지노 제품 이미지',
    href: '/brand/products/tramezzino',
  },
  {
    name: '로우체어30',
    image: '/img/brand/products/validation/validation-6-pc.webp',
    alt: '로우체어30 제품 이미지',
    href: '/brand/products/low-chair-30',
  },
  {
    name: '리빙쉘',
    image: '/img/brand/products/validation/validation-7-pc.webp',
    alt: '리빙쉘 제품 이미지',
    href: '/brand/products/living-shell',
  },
  {
    name: '화로대',
    image: '/img/brand/products/validation/validation-8-pc.webp',
    alt: '화로대 제품 이미지',
    href: '/brand/products/fireplace',
  },
  {
    name: '기가파워 스토브G',
    image: '/img/brand/products/validation/validation-9-pc.webp',
    alt: '기가파워 스토브G 제품 이미지',
    href: '/brand/products/gigapower-stove-g',
  },
  {
    name: '원 액션 테이블',
    image: '/img/brand/products/validation/validation-10-pc.webp',
    alt: '원 액션 테이블 제품 이미지',
    href: '/brand/products/one-action-table',
  },
  {
    name: '마이크로 더치',
    image: '/img/brand/products/validation/validation-11-pc.webp',
    alt: '마이크로 더치 제품 이미지',
    href: '/brand/products/micro-dutch',
  },
  {
    name: '랜드록',
    image: '/img/brand/products/validation/validation-12-pc.webp',
    alt: '랜드록 제품 이미지',
    href: '/brand/products/landlock',
  },
  {
    name: '랜드 스테이션',
    image: '/img/brand/products/validation/validation-13-pc.webp',
    alt: '랜드 스테이션 제품 이미지',
    href: '/brand/products/land-station',
  },
];

const ProductsValidation = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleResize = () => {
      gsap.delayedCall(0.1, () => {
        ScrollTrigger.refresh();
      });
    };

    window.addEventListener('resize', handleResize);

    const commonCtx = gsap.context(() => {
      gsap.timeline().fromTo(
        containerRef.current,
        {
          opacity: 0,
        },
        {
          opacity: 1,
          duration: 2,
          ease: 'power2.out',
        },
      );
    });

    return () => {
      window.removeEventListener('resize', handleResize);
      commonCtx.revert();
    };
  }, []);

  return (
    <div className={styles.container} ref={containerRef}>
      <ul className={styles['validation-list']}>
        {validationList.map(item => (
          <li key={item.name}>
            <Link href={item.href}>
              <Image
                src={item.image}
                alt={item.alt}
                width={326}
                height={326}
                className={styles['validation-item-image']}
              />
              <span className={styles['validation-item-name']}>
                {item.name}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ProductsValidation;
