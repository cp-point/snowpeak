'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { Navigation, Thumbs } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import { Dialog } from '@/components/dialog';
import { DialogBox } from '@/components/dialog/DialogBox.ui';
import { DialogContent } from '@/components/dialog/DialogContent.ui';
import { DialogTitle } from '@/components/dialog/DialogTitle.ui';
import { Arrow, SwiperArrowIcon } from '@/components/icons';
import { useBreakpoint } from '@/libs/mediaQuery';

import styles from './ZoneImageDialog.module.scss';

import type { SwiperClass } from 'swiper/react';
import type { DialogProps } from '@/components/dialog';

interface ZoneImageDialogProps extends DialogProps {
  data: {
    src: string;
    name: string;
    desc: string;
    images: string[];
  };
}

export const ZoneImageDialog = ({ data, ...rest }: ZoneImageDialogProps) => {
  const isPc = useBreakpoint('pc');
  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperClass | null>(null);

  useEffect(() => {
    if (!rest.open) {
      setThumbsSwiper(null);
    }
  }, [rest.open]);

  return (
    <Dialog {...rest}>
      <DialogContent maxWidth={'100rem'}>
        <DialogTitle>{data.name}</DialogTitle>
        <DialogBox>
          <div>
            <div className={styles['main-swiper-group']}>
              <Swiper
                navigation={{
                  nextEl: '.main-next',
                  prevEl: '.main-prev',
                }}
                thumbs={{ swiper: thumbsSwiper }}
                modules={[Navigation, Thumbs]}
                className={styles['main-swiper']}
              >
                {data.images.map((item, index) => (
                  <SwiperSlide className={styles['main-slide']} key={index}>
                    <Image
                      src={item}
                      alt={data.name}
                      width={640}
                      height={400}
                    />
                  </SwiperSlide>
                ))}
              </Swiper>
              <div className={styles['main-navigation']}>
                <button className="main-prev">
                  <SwiperArrowIcon
                    size={isPc ? '7rem' : '5rem'}
                    direction="left"
                    color="var(--white-color)"
                  />
                </button>
                <button className="main-next">
                  <SwiperArrowIcon
                    size={isPc ? '7rem' : '5rem'}
                    direction="right"
                    color="var(--white-color)"
                  />
                </button>
              </div>
            </div>
            {isPc || thumbsSwiper ? (
              <div className={styles['thumb-swiper-group']}>
                <Swiper
                  onSwiper={setThumbsSwiper}
                  navigation={{
                    nextEl: '.thumb-next',
                    prevEl: '.thumb-prev',
                  }}
                  slidesPerView={7}
                  spaceBetween={20}
                  watchSlidesProgress={true}
                  modules={[Navigation, Thumbs]}
                  className={styles['thumb-swiper']}
                >
                  {data.images.map((item, index) => (
                    <SwiperSlide className={styles['thumb-slide']} key={index}>
                      <Image
                        src={item}
                        alt={data.name}
                        width={640}
                        height={400}
                      />
                    </SwiperSlide>
                  ))}
                </Swiper>
                <div className={styles['thumb-navigation']}>
                  <button className="thumb-prev">
                    <Arrow direction="left" />
                  </button>
                  <button className="thumb-next">
                    <Arrow direction="right" />
                  </button>
                </div>
              </div>
            ) : null}
          </div>
        </DialogBox>
      </DialogContent>
    </Dialog>
  );
};
