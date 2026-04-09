'use client';

import Image from 'next/image';
import Link from 'next/link';

import styles from './MultipleDialog.module.scss';

import type { Route } from 'next/types';
import type { ComponentPropsWithRef } from 'react';

export interface MultipleDialogItemData {
  id: string;
  title: string;
  href: Route;
  imgSrc: string;
  isOpen: boolean;
}

export type MultipleDialogItemOnClose = ({
  id,
  type,
}: {
  id: string;
  type: 'hideToday' | 'close';
}) => void;

export interface MultipleDialogItemProps extends ComponentPropsWithRef<'div'> {
  data: MultipleDialogItemData;
  onClose?: MultipleDialogItemOnClose;
}

export const MultipleDialogItem = ({
  data,
  onClose,
  ...rest
}: MultipleDialogItemProps) => {
  return (
    <div className={styles.item} {...rest}>
      <div className={styles.title}>{data.title}</div>
      <div className={styles.box}>
        <Link href={data.href} className={styles.link}>
          <span className={styles.image}>
            <Image
              src={data.imgSrc}
              alt={data.title}
              width={686}
              height={824}
            />
          </span>
        </Link>
      </div>
      <div className={styles.foot}>
        <button
          type="button"
          onClick={() => {
            onClose?.({
              id: data.id,
              type: 'hideToday',
            });
          }}
          className={styles['hide-today-button']}
        >
          오늘은 그만 보기
        </button>
        <button
          type="button"
          onClick={() => {
            onClose?.({
              id: data.id,
              type: 'close',
            });
          }}
          className={styles['close-button']}
        >
          닫기
        </button>
      </div>
    </div>
  );
};
