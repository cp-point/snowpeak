'use client';

import clsx from 'clsx';

import { IconButton } from '@/components/buttons/iconButton';
import { WarningCircleIcon } from '@/components/icons';
import { Tooltip } from '@/components/tooltip';
import { TooltipDescription } from '@/components/tooltip/TooltipDescription.ui';
import { useTooltip } from '@/components/tooltip/useTooltip';

import styles from './InfoList.module.scss';

import type { ComponentPropsWithoutRef } from 'react';

export interface InfoListData {
  date: string;
  checkInOut: string;
  member: string;
  pet: string;
  car: string;
  options: {
    id: string;
    value: string;
  }[];
  totalPrice: string;
  sppt: string;
  lvpt: string;
}

export interface InfoListProps extends ComponentPropsWithoutRef<'ul'> {
  data: InfoListData;
}

export const InfoList = ({ data, className, ...rest }: InfoListProps) => {
  const classNames = clsx(styles.table, className);
  const { triggerProps, tooltipProps, isOpen } = useTooltip();

  return (
    <ul className={classNames} {...rest}>
      <li className={styles.row}>
        <div className={styles.item}>
          <div className={styles.label}>방문기간</div>
          <div className={styles.value}>{data.date}</div>
        </div>
      </li>
      <li className={styles.row}>
        <div className={styles.item}>
          <div className={styles.label}>체크인/체크아웃</div>
          <div className={styles.value}>{data.checkInOut}</div>
        </div>
      </li>
      <li className={styles.row}>
        <div className={styles.item}>
          <div className={styles.label}>예약인원</div>
          <div className={styles.value}>{data.member}</div>
        </div>
      </li>
      <li className={styles.row}>
        <div className={styles.item}>
          <div className={styles.label}>반려견 동반 여부</div>
          <div className={styles.value}>{data.pet}</div>
        </div>
      </li>
      <li className={styles.row}>
        <div className={styles.item}>
          <div className={styles.label}>차량 등록</div>
          <div className={styles.value}>{data.car}</div>
        </div>
      </li>
      <li className={styles.row}>
        <div className={styles.item}>
          <div className={styles.label}>
            옵션 신청
            <IconButton className={styles['icon-button']} {...triggerProps}>
              <WarningCircleIcon />
            </IconButton>
            {isOpen && (
              <Tooltip
                {...tooltipProps}
                style={{
                  maxWidth: '34rem',
                  ...tooltipProps.style,
                }}
              >
                <TooltipDescription>
                  알레르기가 있으신 분은 별도 문의바랍니다. <br />
                  (0507-1348-6881)
                </TooltipDescription>
              </Tooltip>
            )}
          </div>
          <div className={styles.value}>
            {data.options.map(option => {
              return (
                <div key={option.id} className={styles['option-item']}>
                  <span className={styles['option-item-dot']}>&middot;</span>
                  {option.value}
                </div>
              );
            })}
          </div>
        </div>
      </li>
      <li className={styles.row}>
        <div className={styles.item}>
          <div className={styles.label}>총 결제 금액</div>
          <div className={styles.value}>
            <span className={styles['total-price']}>{data.totalPrice}원</span>
            <span className={styles.point}>
              적립 예정 : &nbsp;
              <span className={styles.sppt}>{data.sppt}SPpt</span>
              <span className={styles.lvpt}>{data.lvpt}LVpt</span>
            </span>
          </div>
        </div>
      </li>
    </ul>
  );
};
