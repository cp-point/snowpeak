'use client';

import clsx from 'clsx';
import Image from 'next/image';
import Link from 'next/link';

import { OptionDetailItem } from '@/features/mypage/detailReservationList/OptionDetailItem';
import { IconButton } from '@/components/buttons/iconButton';
import { Dialog } from '@/components/dialog';
import { DialogBox } from '@/components/dialog/DialogBox.ui';
import { DialogContent } from '@/components/dialog/DialogContent.ui';
import { DialogTitle } from '@/components/dialog/DialogTitle.ui';
import { DialogTrigger } from '@/components/dialog/DialogTrigger.ui';
import { TooltipIcon } from '@/components/icons';
import { Tooltip } from '@/components/tooltip';
import { TooltipDescription } from '@/components/tooltip/TooltipDescription.ui';
import { useTooltip } from '@/components/tooltip/useTooltip';

import { ImageBannerSlider } from '../imageBannerSlider';
import styles from './DetailReservationList.module.scss';

import type { CSSProperties } from 'react';

export interface Reservation {
  id: number;
  image?: string;
  href: string;
  title: string;
  desc?: string;
  quantity: number;
  sppt?: string;
  lvpt?: string;
  originalPrice: string;
  percentage: string;
  currentPrice: string;
  discount: string;
  totalDiscount: string;
  textStatus?: string;
  statusDesc?: string;
  btnActions?: {
    exchange?: boolean;
    cancel?: boolean;
    return?: boolean;
    paymentCancel?: boolean;
    applyCancel?: boolean;
  };
  coupon?: boolean;
  addOptions?: {
    id: number;
    image: string;
    title: string;
    quantity: number;
    originalPrice: string;
  }[];
  tooltipCoupon?: string;
  tooltipDiscount?: string;
  tooltipTotal?: string;
}
interface OderItemProps {
  item: Reservation;
}
const BUTTON_LABELS: Record<keyof Reservation['btnActions'], string> = {
  exchange: '교환 신청',
  cancel: '주문 취소',
  return: '반품 신청',
  paymemtCancel: '결제 취소',
};
export const DetailReservationListItem = ({ item }: OderItemProps) => {
  const { triggerProps, tooltipProps, isOpen } = useTooltip();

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
            <div className={styles['btn-status-wrap']}>
              <span className={styles['text-status']}>{item.textStatus}</span>
              {item.btnActions &&
                Object.entries(item.btnActions)
                  .filter(([, visible]) => visible)
                  .map(([key]) => (
                    <button key={key} className={styles['btn-apply']}>
                      {BUTTON_LABELS[key as keyof typeof BUTTON_LABELS]}
                    </button>
                  ))}
            </div>
          </div>
          <div className={styles.content}>
            <div className={clsx(styles.inner, styles.col)}>
              <div className={styles['title-wrap']}>
                <Link href="/">
                  <span className={styles.title}>{item.title}</span>
                </Link>
              </div>
            </div>
            <div className={styles['point-wrap']}>
              <span className={styles['point-title']}>적립예정</span>
              <div className={styles['point-desc']}>
                <span className={styles['point-num']}>
                  {item.sppt}
                  <span>SPpt</span>
                </span>
                <span className={styles['point-num']}>
                  {item.lvpt}
                  <span>LVpt</span>
                </span>
              </div>
            </div>
            <div className={styles.price}>
              <div>
                <div className={styles['price-original']}>
                  {item.originalPrice}
                </div>

                <div className={styles['price-current']}>
                  <span className={styles['price-discount']}>
                    {item.percentage}
                  </span>
                  <span className={styles['price-num']}>
                    {item.currentPrice}
                  </span>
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
                          ...(tooltipProps as { style?: CSSProperties }).style,
                        }}
                      >
                        <TooltipDescription>
                          <div className={styles['custom-tooltip']}>
                            <div className={styles.title}>할인 내역</div>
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
                </div>
              </div>
            </div>
            <div className={styles['btn-status-wrap']}>
              <span className={styles['text-status']}>{item.textStatus}</span>
              {/* <span className={styles['status-desc']}>{item.statusDesc}</span> */}
              {item.btnActions &&
                Object.entries(item.btnActions)
                  .filter(([, visible]) => visible)
                  .map(([key]) => (
                    <button key={key} className={styles['btn-apply']}>
                      {BUTTON_LABELS[key as keyof typeof BUTTON_LABELS]}
                    </button>
                  ))}
            </div>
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
                            pagination={true}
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
                  <div className={styles['btn-status-wrap']}>
                    <button
                      className={styles['btn-apply']}
                      onClick={() => {
                        console.log('clicked');
                      }}
                    >
                      신청 취소
                    </button>
                  </div>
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
                  <div className={styles['btn-status-wrap']}>
                    <button
                      className={styles['btn-apply']}
                      onClick={() => {
                        console.log('clicked');
                      }}
                    >
                      신청 취소
                    </button>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
};
