'use client';

import { useState } from 'react';
import clsx from 'clsx';
import Image from 'next/image';
import Link from 'next/link';

import { Button } from '@/components/buttons/button';
import { IconButton } from '@/components/buttons/iconButton';
import { CloseIcon, DownloadIcon, TooltipIcon } from '@/components/icons';
import { Checkbox } from '@/components/inputs/checkbox';
import { Select } from '@/components/inputs/select';
import { SelectOption } from '@/components/inputs/select/SelectOption.ui';
import { Stepper } from '@/components/inputs/stepper';
import { Tooltip } from '@/components/tooltip';
import { TooltipDescription } from '@/components/tooltip/TooltipDescription.ui';
import { TooltipTitle } from '@/components/tooltip/TooltipTitle.ui';
import { useTooltip } from '@/components/tooltip/useTooltip';

import styles from './orderList.module.scss';

import type { CSSProperties } from 'react';

interface OrderItemType {
  id: number;
  image: string;
  textStatus: string;
  statusDesc: string;
  btnStatus: string;
  code: string;
  subTitle: string;
  title: string;
  desc: string;
  option: string;
  quantity: number;
  stepperQuantity: number;
  isSoldout: boolean;
  originalPrice: string;
  currentPrice: string;
  location: string;
  percentage: string;
  sppt: string;
  lvpt: string;
  options: string[];
  addOptions: {
    id: number;
    image: string;
    title: string;
    quantity: number;
    originalPrice: string;
  }[];
}
interface OderItemProps {
  item: OrderItemType;
}
export const OrderItem = ({ item }: OderItemProps) => {
  const [isRequest, setIsRequest] = useState(true);
  const { triggerProps, tooltipProps, isOpen } = useTooltip();

  return (
    <li className={styles['list-li']}>
      <div className={styles['list-wrap']}>
        <div className={styles.inner}>
          <div className={styles['checkbox-wrap']}>
            <Checkbox size="small" disabled={item.isSoldout} />
          </div>
          <div className={styles['icon-wrap']}>
            <IconButton size="2rem">
              <CloseIcon />
            </IconButton>
          </div>
        </div>
        <div className={clsx(styles.inner, styles.reverse)}>
          <div className={styles['img-wrap']}>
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
            <div className={styles['btn-status-wrap']}>
              <span className={styles['text-status']}>{item.textStatus}</span>
              <span className={styles['status-desc']}>{item.statusDesc}</span>
              <button
                className={styles['btn-status']}
                disabled={item.isSoldout}
              >
                {item.btnStatus}
              </button>
              <button className={styles['btn-apply']}>교환 신청</button>
              <button className={styles['btn-apply']}>반품 신청</button>
            </div>
            <div className={styles['btn-wrap']}>
              {!item.isSoldout ? (
                <Button size="xsmall">바로 구매</Button>
              ) : (
                <Button
                  color="gray"
                  size="xsmall"
                  onClick={() => {
                    setIsRequest(!isRequest);
                  }}
                >
                  {isRequest ? '입고 알림' : '입고 알림 취소'}
                </Button>
              )}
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
                <Link href="/download" className={styles.download}>
                  <span>취급설명서</span>
                  <DownloadIcon />
                </Link>
              </div>
              <span className={styles.desc}>{item.desc}</span>
              <span className={styles.option}>
                옵션 : <span>{item.option}</span>
                수량 : <span>{item.quantity}</span>개
              </span>
              <div className={styles['select-wrap']}>
                <Select
                  size="xsmall"
                  defaultValue={item.options[0] || ''}
                  disabled={item.isSoldout}
                >
                  {item.options.map(opt => (
                    <SelectOption key={opt} value={opt}>
                      {opt}
                    </SelectOption>
                  ))}
                </Select>
              </div>
            </div>
            <span className={styles.location}>{item.location}</span>
            <div className={styles['stepper-wrap']}>
              <Stepper
                size="small"
                defaultValue={item.stepperQuantity}
                min={1}
                disabled={item.isSoldout}
              />
            </div>
            <div className={styles.price}>
              <div className={styles['price-original']}>
                {item.originalPrice}
              </div>
              {!item.isSoldout && (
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
                        <TooltipTitle>Title</TooltipTitle>
                        <TooltipDescription>
                          중복 쿠폰 적용은 결제 페이지에서 확인 가능하며,
                          <br />
                          일부 쿠폰의 경우 조건에 따라 사용 제한이 있을 수
                          있습니다.
                        </TooltipDescription>
                      </Tooltip>
                    )}
                  </div>
                </div>
              )}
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
            <div className={styles['btn-status-wrap']}>
              <span className={styles['text-status']}>{item.textStatus}</span>
              <span className={styles['status-desc']}>{item.statusDesc}</span>
              <button className={styles['btn-status']}>{item.btnStatus}</button>
              <button className={styles['btn-apply']}>교환 신청</button>
              <button className={styles['btn-apply']}>반품 신청</button>
            </div>
            <div className={styles['btn-wrap']}>
              {!item.isSoldout ? (
                <Button size="xsmall">바로 구매</Button>
              ) : (
                <Button
                  color="gray"
                  size="xsmall"
                  onClick={() => {
                    setIsRequest(!isRequest);
                  }}
                >
                  {isRequest ? '입고 알림' : '입고 알림 취소'}
                </Button>
              )}
            </div>
            <div className={styles['icon-wrap']}>
              <IconButton size="2rem">
                <CloseIcon />
              </IconButton>
            </div>
          </div>
        </div>
      </div>
      <ul className={styles['option-list']}>
        {item.addOptions.map(opt => (
          <li
            key={opt.id}
            className={clsx(styles['option-item'], styles.inner)}
          >
            <div className={clsx(styles.inner, styles.reverse)}>
              <div className={styles['img-wrap']}>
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
                <div className={styles.dimmed}></div>
                <div className={styles.more}></div>
                <div className={styles['btn-status-wrap']}>
                  <button className={styles['btn-apply']}>신청 취소</button>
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
                  <button className={styles['btn-apply']}>신청 취소</button>
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </li>
  );
};
