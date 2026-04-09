'use client';

import { useRef } from 'react';
import clsx from 'clsx';
import Image from 'next/image';
import Link from 'next/link';
import { Swiper as SwiperType } from 'swiper';

import { OptionDetailItem } from '@/features/mypage/detailReservationList/OptionDetailItem';
import { IconButton } from '@/components/buttons/iconButton';
import { Dialog } from '@/components/dialog';
import { DialogBox } from '@/components/dialog/DialogBox.ui';
import { DialogContent } from '@/components/dialog/DialogContent.ui';
import { DialogTitle } from '@/components/dialog/DialogTitle.ui';
import { DialogTrigger } from '@/components/dialog/DialogTrigger.ui';
import { TooltipIcon } from '@/components/icons';
import { ImageBannerSlider } from '@/components/sliders/imageBannerSlider';
import { Tooltip } from '@/components/tooltip';
import { TooltipDescription } from '@/components/tooltip/TooltipDescription.ui';
import { useTooltip } from '@/components/tooltip/useTooltip';
import { useBreakpoint } from '@/libs/mediaQuery';

import styles from './ApplyCancelList.module.scss';

import type { CSSProperties } from 'react';

export interface Order {
  id: number;
  image: string;
  href: string;
  isSoldout: boolean;
  title: string;
  option: string;
  quantity: number;
  originalPrice: string;
  percentage: string;
  currentPrice: string;
  discount: string;
  totalDiscount: string;
  tooltipCoupon?: string;
  tooltipDiscount?: string;
  tooltipTotal?: string;
  sppt?: string;
  addOptions?: {
    id: number;
    image?: string;
    title: string;
    quantity: number;
    originalPrice: string;
  }[];
}
interface OderItemProps {
  item: Order;
}
export const ApplyCancelListItem = ({ item }: OderItemProps) => {
  const { triggerProps, tooltipProps, isOpen } = useTooltip();
  const imageBannerSwiperRef = useRef<SwiperType>(null);

  const isPC = useBreakpoint('pc');

  return (
    <li className={styles['list-li']}>
      <div className={styles['list-wrap']}>
        <div className={clsx(styles.inner, styles.reverse)}>
          <div className={styles['img-wrap']}>
            <Link href="/">
              {item.image && (
                <Image
                  priority
                  src={item.image}
                  width={80}
                  height={80}
                  alt="product"
                  className={styles.img}
                />
              )}
            </Link>
          </div>
          <div className={styles.content}>
            <div className={clsx(styles.inner, styles.col)}>
              <div className={styles['title-wrap']}>
                <Link href="/">
                  <span className={styles.title}>{item.title}</span>
                </Link>
              </div>
            </div>
            {isPC ? (
              <>
                <div className={styles.price}>
                  <div>
                    {item.currentPrice ? (
                      <div
                        className={clsx(styles['price-original'], styles.sale)}
                      >
                        {item.originalPrice}
                      </div>
                    ) : (
                      <div className={styles['price-original']}>
                        {item.originalPrice}
                      </div>
                    )}
                    {!item.isSoldout && (
                      <div className={styles['price-current']}>
                        <span className={styles['price-discount']}>
                          {item.percentage}
                        </span>
                        <span className={styles['price-num']}>
                          {item.currentPrice}
                        </span>
                        {item.currentPrice && (
                          <div className={styles['tooltip-wrap']}>
                            <IconButton
                              size="2rem"
                              {...triggerProps}
                              style={{ marginLeft: '0.6rem' }}
                            >
                              <TooltipIcon />
                            </IconButton>
                            {isOpen && (
                              <Tooltip
                                {...tooltipProps}
                                style={{
                                  maxWidth: '20rem',
                                  ...(tooltipProps as { style?: CSSProperties })
                                    .style,
                                }}
                              >
                                <TooltipDescription>
                                  <div className={styles['custom-tooltip']}>
                                    <div className={styles.title}>
                                      할인 내역
                                    </div>
                                    <div className={styles.discount}>
                                      <div>
                                        <span>상품 할인</span>
                                        <span>{item.tooltipDiscount}</span>
                                      </div>
                                      {item.tooltipCoupon && (
                                        <div>
                                          <span>쿠폰 할인</span>
                                          <span>{item.tooltipCoupon}</span>
                                        </div>
                                      )}
                                    </div>
                                    <div className={styles['total-discount']}>
                                      <span>총 할인 금액</span>
                                      <span>{item.tooltipTotal}</span>
                                    </div>
                                  </div>
                                </TooltipDescription>
                              </Tooltip>
                            )}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
                <div className={styles.sppt}>
                  {item.sppt}
                  <span>SPpt</span>
                </div>
              </>
            ) : (
              <>
                <div className={styles.sppt}>
                  환불 예정 {item.sppt}
                  <span>SPpt</span>
                </div>
                <div className={styles.price}>
                  <div>
                    {item.currentPrice ? (
                      <div
                        className={clsx(styles['price-original'], styles.sale)}
                      >
                        {item.originalPrice}
                      </div>
                    ) : (
                      <div className={styles['price-original']}>
                        {item.originalPrice}
                      </div>
                    )}
                    {!item.isSoldout && (
                      <div className={styles['price-current']}>
                        <span className={styles['price-discount']}>
                          {item.percentage}
                        </span>
                        <span className={styles['price-num']}>
                          {item.currentPrice}
                        </span>
                        {item.currentPrice && (
                          <div className={styles['tooltip-wrap']}>
                            <IconButton
                              size="2rem"
                              {...triggerProps}
                              style={{ marginLeft: '0.6rem' }}
                            >
                              <TooltipIcon />
                            </IconButton>
                            {isOpen && (
                              <Tooltip
                                {...tooltipProps}
                                style={{
                                  maxWidth: '20rem',
                                  ...(tooltipProps as { style?: CSSProperties })
                                    .style,
                                }}
                              >
                                <TooltipDescription>
                                  <div className={styles['custom-tooltip']}>
                                    <div className={styles.title}>
                                      할인 내역
                                    </div>
                                    <div className={styles.discount}>
                                      <div>
                                        <span>상품 할인</span>
                                        <span>{item.tooltipDiscount}</span>
                                      </div>
                                      {item.tooltipCoupon && (
                                        <div>
                                          <span>쿠폰 할인</span>
                                          <span>{item.tooltipCoupon}</span>
                                        </div>
                                      )}
                                    </div>
                                    <div className={styles['total-discount']}>
                                      <span>총 할인 금액</span>
                                      <span>{item.tooltipTotal}</span>
                                    </div>
                                  </div>
                                </TooltipDescription>
                              </Tooltip>
                            )}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
      {item.addOptions && (
        <ul className={styles['option-list']}>
          {item.addOptions.map(opt => (
            <li
              key={opt.id}
              className={clsx(styles['option-item'], styles.inner)}
            >
              <div className={clsx(styles.inner, styles.reverse)}>
                <div className={styles['img-wrap']}>
                  {opt.image && (
                    <Dialog>
                      <DialogTrigger asChild>
                        <button type="button">
                          <Image
                            src={opt.image}
                            alt={opt.title}
                            width={60}
                            height={60}
                            className={styles.img}
                          />
                        </button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogTitle>옵션 상세</DialogTitle>
                        <DialogBox>
                          <h3 className={styles['option-dialog-title']}>
                            조식 서비스(아동)
                          </h3>
                          <ImageBannerSlider
                            loop={true}
                            allowTouchMove={true}
                            autoplay={false}
                            pagination={true}
                            onSwiper={swiper => {
                              imageBannerSwiperRef.current = swiper;
                            }}
                            slides={[
                              {
                                id: '1',
                                src: '/@dummy/img/cafe-dining-menu-detail.jpg',
                                alt: '옵션 상세 이미지',
                              },
                              {
                                id: '2',
                                src: '/@dummy/img/cafe-dining-menu-1.jpg',
                                alt: '옵션 상세 이미지',
                              },
                              {
                                id: '3',
                                src: '/@dummy/img/cafe-dining-menu-detail.jpg',
                                alt: '옵션 상세 이미지',
                              },
                            ]}
                            slideComponent={OptionDetailItem}
                            rootProps={{
                              className: styles['image-banner-slider'],
                            }}
                          />
                          <div className={styles['option-detail-content']}>
                            <p className={styles.title}>
                              토스트, 스크램블 에그, 오렌지 주스
                            </p>
                            <p className={styles.desc}>
                              어린 아이들을 위한 조식이 제공됩니다.
                              <br /> 알레르기가 있으신 분은 별도 문의바랍니다.
                              <br />
                              (0507-1348-6881)
                            </p>
                          </div>
                        </DialogBox>
                      </DialogContent>
                    </Dialog>
                  )}
                  <div className={styles.dimmed}></div>
                  <div className={styles.more}></div>
                </div>
                <div className={styles.content}>
                  <div className={clsx(styles.inner, styles.col)}>
                    <span className={styles['option-title']}>{opt.title}</span>
                    <span className={styles['option-quantity']}>
                      수량: {opt.quantity}개
                    </span>
                  </div>
                  <span className={styles['option-price']}>
                    {opt.originalPrice}
                  </span>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
};
