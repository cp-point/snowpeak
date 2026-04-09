'use client';

import clsx from 'clsx';

import { useBreakpoint } from '@/libs/mediaQuery/useBreakpoint';

import styles from './IconButton.module.scss';

import type { ComponentPropsWithRef } from 'react';

export interface IconButtonProps extends ComponentPropsWithRef<'button'> {
  color?: string;
  /* REM 단위 사이즈 */
  size?:
    | string
    | {
        pc: string;
        mob: string;
      };
}

export const IconButton = ({
  color,
  size,
  className,
  children,
  ...rest
}: IconButtonProps) => {
  const isPc = useBreakpoint('pc');
  const fontSize = typeof size === 'object' ? size[isPc ? 'pc' : 'mob'] : size;
  const classNames = clsx(styles['icon-button'], className);

  return (
    <button className={classNames} {...rest} style={{ fontSize, color }}>
      {children}
    </button>
  );
};
