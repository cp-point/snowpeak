'use client';

import { useState } from 'react';
import clsx from 'clsx';

import { PeopleStepper } from '@/features/campfield/peopleStepper';
import { ShareDialog } from '@/features/common/shareDialog';
import { Button } from '@/components/buttons/button';
import { IconButton } from '@/components/buttons/iconButton';
import { ShareIcon, WarningCircleIcon } from '@/components/icons';
import { Datepicker } from '@/components/inputs/datepicker';
import { Tooltip } from '@/components/tooltip';
import { TooltipDescription } from '@/components/tooltip/TooltipDescription.ui';
import { useTooltip } from '@/components/tooltip/useTooltip';

import styles from './ProductDetailInfo.module.scss';

import type { ComponentPropsWithRef } from 'react';

export interface ProductDetailInfoData {
  id: string;
  type: string;
  title: string;
  info: string[];
  price: string;
}

export interface ProductDetailInfoProps extends ComponentPropsWithRef<'div'> {
  data: ProductDetailInfoData;
}

export const ProductDetailInfo = ({
  data,
  className,
  ...rest
}: ProductDetailInfoProps) => {
  const { triggerProps, tooltipProps, isOpen } = useTooltip();
  const [isShareDialogOpen, setIsShareDialogOpen] = useState(false);
  const classNames = clsx(styles['product-detail-info'], className);

  return (
    <div className={classNames} {...rest}>
      <div className={styles.type}>{data.type}</div>
      <div className={styles.title}>{data.title}</div>
      <div className={styles.list}>
        {data.info.map(item => (
          <div key={item}>{item}</div>
        ))}
      </div>
      <div className={styles.price}>
        <strong>900,000</strong>원
      </div>
      <dl className={styles.options}>
        <div className={styles['options-item']}>
          <dt className={styles['options-title']}>이용일</dt>
          <dd className={styles['options-content']}>
            <Datepicker
              defaultValue={new Date()}
              className={styles['options-datepicker']}
            />
          </dd>
        </div>
        <div className={styles['options-item']}>
          <dt className={styles['options-title']}>
            인원
            <IconButton className={styles['tooltip-button']} {...triggerProps}>
              <WarningCircleIcon />
            </IconButton>
            {isOpen && (
              <Tooltip
                {...tooltipProps}
                style={{ maxWidth: '40rem', ...tooltipProps.style }}
              >
                <TooltipDescription>
                  유아(36개월 미만)는 인원수에 포함되지 않습니다.
                  <br />
                  6명 이상의 단체 고객의 경우 유선으로 연락 부탁드립니다.
                  <br />☎ 031-321-1452
                </TooltipDescription>
              </Tooltip>
            )}
          </dt>
          <dd className={styles['options-content']}>
            <PeopleStepper size="small" defaultValue={1} min={1} />
          </dd>
        </div>
      </dl>
      <dl className={styles.total}>
        <dt className={styles['total-title']}>총 상품 금액</dt>
        <dd className={styles['total-content']}>
          <strong>{data.price}</strong>원
        </dd>
      </dl>
      <div className={styles.utils}>
        <ShareDialog
          open={isShareDialogOpen}
          onOpenChange={open => {
            setIsShareDialogOpen(open);
          }}
        >
          <IconButton
            size={{
              mob: '2.4rem',
              pc: '3.6rem',
            }}
          >
            <ShareIcon />
          </IconButton>
        </ShareDialog>
      </div>
      <div className={styles.actions}>
        <Button size="large">예약하기</Button>
      </div>
      <div className={styles.actions}>
        <Button size="large" disabled>
          예약 준비 중
        </Button>
      </div>
    </div>
  );
};
