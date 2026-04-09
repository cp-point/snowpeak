'use client';

import { useEffect, useRef, useState } from 'react';
import clsx from 'clsx';
import Image from 'next/image';
import Link from 'next/link';
import { Autoplay, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import IntroVisual from '@/features/main/introvisual/IntroVisual';
import { renderCustomBullet } from '@/features/main/pagination';
import { PlusIcon } from '@/components/icons';
import { useBreakpoint } from '@/libs/mediaQuery';

import styles from './PromotionsSection.module.scss';

import type { SwiperClass } from 'swiper/react';

interface PromotionsSectionProps {
  isEmptyBanner: boolean;
  setIsEmptyBanner: (isEmptyBanner: boolean) => void;
}

export interface IntroData {
  type: 'image' | 'video' | 'none';
  src: string;
  link: string;
  isNewTab: boolean;
}

interface MainSwiperData {
  titleEn: string;
  titleKo: string;
  description: string;
  imagePc: string;
  imageMo: string;
  link: string;
  isNewTab: boolean;
}

const introData: IntroData = {
  type: 'image',
  src: '/@dummy/img/main/intro-visual.png',
  link: '#',
  isNewTab: true,
};

const mainSwiperData: MainSwiperData[] = [
  {
    titleEn: 'Fall in Picnic',
    titleKo: '가을 숲에서의 하루',
    description:
      '자연 속에서 소중한 사람들과 함께하는 특별한 하루를 선물합니다.',
    imagePc: '/@dummy/img/main/main-banner-01.png',
    imageMo: '/@dummy/img/main/mo-main-banner-01.png',
    link: '',
    isNewTab: true,
  },
  {
    titleEn: 'Snow Peak Way',
    titleKo: '함께 하는 3일의 시간',
    description:
      '대화를 나누고 모닥불을 사이에 두고 눈을 맞출 때 우리는 깊게 연결됩니다.',
    imagePc: '/@dummy/img/main/main-banner-02.png',
    imageMo: '/@dummy/img/main/mo-main-banner-02.png',
    link: '#',
    isNewTab: true,
  },
  {
    titleEn: 'Fall in Picnic',
    titleKo: '가을 숲에서의 하루',
    description:
      '자연 속에서 소중한 사람들과 함께하는 특별한 하루를 선물합니다.',
    imagePc: '/@dummy/img/main/main-banner-01.png',
    imageMo: '/@dummy/img/main/mo-main-banner-01.png',
    link: '#',
    isNewTab: false,
  },
];

const PromotionsSection = ({
  isEmptyBanner,
  setIsEmptyBanner,
}: PromotionsSectionProps) => {
  const isPc = useBreakpoint('pc');
  const promotionBannerWrapRef = useRef<HTMLDivElement>(null);
  const swiperRef = useRef<SwiperClass | null>(null);
  const introBackgroundRef = useRef<HTMLDivElement>(null);
  const hasIntroMedia =
    introData.type === 'video' || introData.type === 'image';
  const [showIntro, setShowIntro] = useState(false);
  useEffect(() => {
    const isEmpty = mainSwiperData.length === 0;
    setIsEmptyBanner(isEmpty);
  }, [setIsEmptyBanner, isEmptyBanner]);

  useEffect(() => {
    if (hasIntroMedia) {
      setShowIntro(true);
    } else {
      if (promotionBannerWrapRef.current) {
        promotionBannerWrapRef.current.style.transition = 'opacity 0.1s';
        promotionBannerWrapRef.current.style.opacity = '1';
      }
    }
  }, [hasIntroMedia]);

  return (
    <>
      {showIntro && (
        <IntroVisual
          promotionBannerWrapRef={promotionBannerWrapRef}
          swiperRef={swiperRef}
          introBackgroundRef={introBackgroundRef}
          introData={introData}
          hasIntroMedia={hasIntroMedia}
          isEmptyBanner={isEmptyBanner}
          showIntro={showIntro}
          setShowIntro={setShowIntro}
        />
      )}
      {hasIntroMedia && (
        <div
          ref={introBackgroundRef}
          className={styles['intro-background']}
        ></div>
      )}
      <div
        className={clsx(styles['promotions-section'], {
          [styles['is-empty-banner']]: isEmptyBanner,
        })}
      >
        <div className={styles.inner}>
          <div ref={promotionBannerWrapRef} className={styles['banner-wrap']}>
            <Swiper
              onSwiper={swiper => {
                swiperRef.current = swiper;
              }}
              speed={800}
              loop
              allowTouchMove
              modules={[Pagination, Autoplay]}
              autoplay={{
                delay: 4000,
              }}
              pagination={{
                clickable: true,
                renderBullet: renderCustomBullet,
              }}
            >
              {mainSwiperData.map((slide, index) => {
                const isHasLink = slide.link !== '';
                return (
                  <SwiperSlide key={index}>
                    <Link
                      href={slide.link}
                      target={slide.isNewTab ? '_blank' : '_self'}
                      className={isHasLink ? '' : styles['disabled-link']}
                    >
                      <div className={styles['text-area']}>
                        <div className={styles.title}>
                          <p className={styles['title-en']}>{slide.titleEn}</p>
                          <p className={styles['title-ko']}>{slide.titleKo}</p>
                        </div>
                        <div className={styles.description}>
                          {slide.description}
                        </div>
                      </div>
                      <div className={styles['image-area']}>
                        {isPc === null ? null : (
                          <Image
                            priority
                            src={isPc ? slide.imagePc : slide.imageMo}
                            alt={`${slide.titleEn} ${slide.titleKo}`}
                            width={isPc ? 1600 : 668}
                            height={isPc ? 680 : 1180}
                          />
                        )}
                      </div>
                    </Link>
                  </SwiperSlide>
                );
              })}
            </Swiper>
            <div
              className={`${styles['banner-image-area']} banner-image-area`}
            ></div>
          </div>
          <div className={styles.noti}>
            <div className={styles['noti-title']}>공지&이벤트</div>
            <div className={styles['noti-list']}>
              <div className={styles.item}>
                <Link href="#">[공지사항]</Link>
                <div className={styles['noti-link-wrap']}>
                  <Link href="#" className={styles.link}>
                    스노우피크 코리아 창립기념일 내부 행사로 인한 스토어 휴무
                    스노우피크 코리아 창립기념일 내부 행사로 인한 스토어 휴무
                  </Link>
                  <Link href="#" className={styles['more-btn']}>
                    <PlusIcon size="14" />
                  </Link>
                </div>
              </div>
              <div className={styles.item}>
                <Link href="#">[이벤트]</Link>
                <div className={styles['noti-link-wrap']}>
                  <Link href="#" className={styles.link}>
                    유저서비스 로우체어쇼트 시트교체 이벤트 안내
                  </Link>
                  <Link href="#" className={styles['more-btn']}>
                    <PlusIcon size="14" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default PromotionsSection;
