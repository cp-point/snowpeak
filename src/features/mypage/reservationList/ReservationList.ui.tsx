'use client';

import { useState } from 'react';
import clsx from 'clsx';
import Image from 'next/image';
import Link from 'next/link';

import { ConfirmDialog } from '@/features/mypage/confirmDialog';
import { IconButton } from '@/components/buttons/iconButton';
import { TooltipIcon } from '@/components/icons';
import { Tooltip } from '@/components/tooltip';
import { TooltipDescription } from '@/components/tooltip/TooltipDescription.ui';
import { useTooltip } from '@/components/tooltip/useTooltip';

import styles from './ReservationList.module.scss';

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
    image?: string;
    title: string;
    quantity: number;
    originalPrice: string;
  }[];
  tooltipCoupon?: string;
  tooltipDiscount?: string;
  tooltipTotal?: string;
}
interface ReservationItemProps {
  item: Reservation;
}
const BUTTON_LABELS: Record<keyof Reservation['btnActions'], string> = {
  exchange: '교환 신청',
  cancel: '주문 취소',
  return: '반품 신청',
  paymemtCancel: '결제 취소',
  applyCancel: '신청 취소',
};
export const ReservationListItem = ({ item }: ReservationItemProps) => {
  const { triggerProps, tooltipProps, isOpen } = useTooltip();
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const handleCancel = () => {
    setShowConfirmDialog(false);
  };

  const handleConfirm = () => {
    setShowConfirmDialog(false);
  };

  return (
    <>
      <li className={styles['list-li']}>
        <div className={styles['list-wrap']}>
          <div className={styles.inner}></div>
          <div className={clsx(styles.inner, styles.reverse)}>
            <div className={styles['img-wrap']}>
              {item.image && (
                <Link href="/">
                  <Image
                    priority
                    src={item.image}
                    width={80}
                    height={80}
                    alt="product"
                    className={styles.img}
                  />
                </Link>
              )}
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
                <span className={styles.desc}>{item.desc}</span>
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
                                <div className={styles.title}>할인 내역</div>
                                <div className={styles.discount}>
                                  <div>
                                    <span>상품 할인</span>
                                    <span>- 44,500 원</span>
                                  </div>
                                  {item.coupon && (
                                    <div>
                                      <span>쿠폰 할인</span>
                                      <span>0 원</span>
                                    </div>
                                  )}
                                </div>
                                <div className={styles['total-discount']}>
                                  <span>총 할인 금액</span>
                                  <span>- 44,500 원</span>
                                </div>
                              </div>
                            </TooltipDescription>
                          </Tooltip>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
              <div className={styles['btn-status-wrap']}>
                <span className={styles['text-status']}>{item.textStatus}</span>
                <span className={styles['status-desc']}>{item.statusDesc}</span>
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
                      <button>
                        <Link href="/">
                          <Image
                            src={opt.image}
                            alt={opt.title}
                            width={60}
                            height={60}
                            className={styles.img}
                          />
                        </Link>
                      </button>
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
                      <span className={styles['option-title']}>
                        {opt.title}
                      </span>
                      <span className={styles['option-quantity']}>
                        수량: {opt.quantity}개
                      </span>
                    </div>
                    <span className={styles['option-price']}>
                      {opt.originalPrice}
                    </span>
                    <div className={styles['btn-status-wrap']}>
                      {showConfirmDialog && (
                        <ConfirmDialog
                          open={showConfirmDialog}
                          onOpenChange={setShowConfirmDialog}
                          title="신청 취소 확인"
                          description="해당 신청을 정말 취소하시겠습니까?"
                          onCancel={handleCancel}
                          onConfirm={handleConfirm}
                          confirmLabel="확인"
                          cancelLabel="취소"
                        />
                      )}
                      {/* <button
                        className={styles['btn-apply']}
                        onClick={() => {
                          console.log('clicked');
                        }}
                      >
                        신청 취소
                      </button> */}
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </li>
    </>
  );
};
