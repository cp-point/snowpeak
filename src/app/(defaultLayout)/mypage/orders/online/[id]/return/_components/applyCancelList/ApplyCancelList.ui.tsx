'use client';

import clsx from 'clsx';
import Image from 'next/image';
import Link from 'next/link';

import { IconButton } from '@/components/buttons/iconButton';
import { DownloadIcon, TooltipIcon } from '@/components/icons';
import { Checkbox } from '@/components/inputs/checkbox';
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
  code: string;
  title: string;
  subTitle: string;
  option: string;
  quantity: number;
  originalPrice: string;
  percentage: string;
  currentPrice: string;
  discount: string;
  totalDiscount: string;
  desc?: string;
  download?: boolean;
  textStatus?: string;
  btnStatus?: string;
  btnActions?: {
    exchange?: boolean;
    cancel?: boolean;
    return?: boolean;
    paymemtCancel?: boolean;
  };
  tooltipCoupon?: string;
  tooltipDiscount?: string;
  tooltipTotal?: string;
}
interface OderItemProps {
  item: Order;
  download?: boolean;
  checkbox?: boolean;
}
const BUTTON_LABELS: Record<keyof Order['btnActions'], string> = {
  exchange: '교환 신청',
  cancel: '주문 취소',
  return: '반품 신청',
  paymemtCancel: '결제 취소',
};
export const ApplyCancelListItem = ({
  item,
  download,
  checkbox,
}: OderItemProps) => {
  const { triggerProps, tooltipProps, isOpen } = useTooltip();

  const isPc = useBreakpoint('pc');

  return (
    <li className={styles['list-li']}>
      <div className={styles['list-wrap']}>
        {!isPc && (
          <div className={styles['checkbox-mob-wrap']}>
            <Checkbox size="small" disabled={item.isSoldout} />
          </div>
        )}
        <div className={clsx(styles.inner, styles.reverse)}>
          {checkbox && isPc && (
            <div className={styles['checkbox-wrap']}>
              <Checkbox size="small" disabled={item.isSoldout} />
            </div>
          )}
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
              {item.btnStatus && (
                <button
                  className={styles['btn-status']}
                  disabled={item.isSoldout}
                >
                  {item.btnStatus}
                </button>
              )}
              {item.btnActions &&
                Object.entries(item.btnActions)
                  .filter(([, visible]) => visible)
                  .map(([key]) => (
                    <button
                      key={key}
                      className={styles['btn-apply']}
                      disabled={item.isSoldout}
                    >
                      {BUTTON_LABELS[key as keyof typeof BUTTON_LABELS]}
                    </button>
                  ))}
            </div>
          </div>
          <div className={styles.content}>
            <div className={clsx(styles.inner, styles.col)}>
              <span className={styles.tag}>{item.code}</span>
              <div className={styles['title-wrap']}>
                <Link href="/">
                  <span className={styles.title}>
                    <span className={styles['sub-title']}>{item.subTitle}</span>
                    {item.title}
                  </span>
                </Link>
                {download && (
                  <Link href="/download" className={styles.download}>
                    <span>취급설명서</span>
                    <DownloadIcon />
                  </Link>
                )}
              </div>
              <span className={styles.option}>
                옵션 : <span>{item.option}</span>
                수량 : <span>{item.quantity}</span>개
              </span>
            </div>
            <div className={styles.price}>
              <div>
                {item.currentPrice ? (
                  <div className={clsx(styles['price-original'], styles.sale)}>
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
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </li>
  );
};
