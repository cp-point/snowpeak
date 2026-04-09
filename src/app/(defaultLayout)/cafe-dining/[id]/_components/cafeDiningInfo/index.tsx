'use client';

import { useRef, useState } from 'react';
import clsx from 'clsx';
import Image from 'next/image';
import { Navigation } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import { MapDialog } from '@/features/common/mapDialog';
import { ShareDialog } from '@/features/common/shareDialog';
import {
  CafeIcon,
  CircleBlogIcon,
  CircleFacebookIcon,
  CircleInstagramIcon,
  CircleYoutubeIcon,
  DiningIcon,
  MapIcon,
  ShareIcon,
  SwiperArrowIcon,
  TellIcon,
  TimeIcon,
} from '@/components/icons';
import { SWIPER_COMMON_SPEED } from '@/libs/swiper';

import styles from './CafeDiningInfo.module.scss';

import type { SwiperClass } from 'swiper/react';

const mapDialogData = {
  name: '캠핑빌리지',
  address: '서울특별시 강남구 도산대로 123',
  time: '10:00 ~ 20:00',
  phone: '02-1234-5678',
};

export interface CafeDiningInfoImageData {
  id: string;
  src: string;
}

export interface CafeDiningInfoData {
  isCafe: boolean;
  isDining: boolean;
  name: string;
  address: string;
  time: string;
  phone: string;
  content: string;
  images: CafeDiningInfoImageData[];
  sns: {
    facebook: string;
    instagram: string;
    youtube: string;
    blog: string;
  };
}

export interface CafeDiningInfoProps {
  data: CafeDiningInfoData;
}

export const CafeDiningInfo = ({ data }: CafeDiningInfoProps) => {
  const [isMapDialogOpen, setIsMapDialogOpen] = useState(false);
  const [isShareDialogOpen, setIsShareDialogOpen] = useState(false);
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);
  const swiperRef = useRef<SwiperClass>(null);

  return (
    <>
      <div className={styles.head}>
        <h3 className={styles['head-title']}>{data.name}</h3>
        <div className={styles['head-actions']}>
          <button
            type="button"
            onClick={() => {
              setIsMapDialogOpen(true);
            }}
          >
            <MapIcon />
          </button>
          <button
            type="button"
            onClick={() => {
              setIsShareDialogOpen(true);
            }}
          >
            <ShareIcon />
          </button>
        </div>
      </div>
      <div className={styles.banner}>
        <Swiper
          allowTouchMove
          slidesPerView={1}
          modules={[Navigation]}
          speed={SWIPER_COMMON_SPEED}
          onSwiper={swiper => {
            swiperRef.current = swiper;
          }}
        >
          {data.images.map(({ id, src }) => {
            return (
              <SwiperSlide key={id}>
                <div className={styles['banner-item']}>
                  <Image
                    width="1400"
                    height="980"
                    src={src}
                    alt="cafe-dining"
                    className={styles['banner-image']}
                    sizes="(max-width: 768px) 100vw, 1400px"
                  />
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>
        <button
          className={clsx(styles['btn-slide'], styles['swiper-button-prev'])}
          aria-label="이전 슬라이드"
          disabled={isBeginning}
          onClick={() => {
            swiperRef.current?.slidePrev();
            setIsBeginning(swiperRef.current?.isBeginning ?? true);
            setIsEnd(swiperRef.current?.isEnd ?? false);
          }}
        >
          <SwiperArrowIcon direction="left" />
          <span className="hide">이전</span>
        </button>
        <button
          className={clsx(styles['btn-slide'], styles['swiper-button-next'])}
          disabled={isEnd}
          onClick={() => {
            swiperRef.current?.slideNext();
            setIsBeginning(swiperRef.current?.isBeginning ?? true);
            setIsEnd(swiperRef.current?.isEnd ?? false);
          }}
        >
          <SwiperArrowIcon direction="right" />
          <span className="hide">다음</span>
        </button>
      </div>
      <div className={styles.type}>
        {data.isCafe && (
          <span className={styles['type-item']}>
            <CafeIcon />
            Cafe
          </span>
        )}
        {data.isDining && (
          <span className={styles['type-item']}>
            <DiningIcon />
            Dining
          </span>
        )}
      </div>
      <div className={styles.content}>{data.content}</div>
      <dl className={styles.info}>
        <div className={styles['info-item']}>
          <dt>
            <MapIcon />
            주소
          </dt>
          <dd>{data.address}</dd>
        </div>
        <div className={styles['info-item']}>
          <dt>
            <TimeIcon />
            영업시간
          </dt>
          <dd>{data.time}</dd>
        </div>
        <div className={styles['info-item']}>
          <dt>
            <TellIcon />
            예약/문의
          </dt>
          <dd>{data.phone}</dd>
        </div>
      </dl>
      <ul className={styles['sns-list']}>
        {data.sns.facebook && (
          <li className={styles['sns-item']}>
            <a
              href={data.sns.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className={styles['sns-link']}
            >
              <CircleFacebookIcon />
            </a>
          </li>
        )}
        {data.sns.instagram && (
          <li className={styles['sns-item']}>
            <a
              href={data.sns.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className={styles['sns-link']}
            >
              <CircleInstagramIcon />
            </a>
          </li>
        )}
        {data.sns.blog && (
          <li className={styles['sns-item']}>
            <a
              href={data.sns.blog}
              target="_blank"
              rel="noopener noreferrer"
              className={styles['sns-link']}
            >
              <CircleBlogIcon />
            </a>
          </li>
        )}
        {data.sns.youtube && (
          <li className={styles['sns-item']}>
            <a
              href={data.sns.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className={styles['sns-link']}
            >
              <CircleYoutubeIcon />
            </a>
          </li>
        )}
      </ul>

      <ShareDialog
        open={isShareDialogOpen}
        onOpenChange={setIsShareDialogOpen}
      />
      <MapDialog
        open={isMapDialogOpen}
        onOpenChange={setIsMapDialogOpen}
        data={mapDialogData}
      />
    </>
  );
};
