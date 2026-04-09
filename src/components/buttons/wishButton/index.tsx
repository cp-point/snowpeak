'use client';

import { useEffect, useState } from 'react';
import clsx from 'clsx';

import { WishIcon } from '@/components/icons';
import { useBreakpoint } from '@/libs/mediaQuery/useBreakpoint';

import styles from './WishButton.module.scss';

import type { ComponentPropsWithRef, MouseEvent } from 'react';

export interface WishButtonProps extends ComponentPropsWithRef<'button'> {
  /* REM 단위 사이즈 */
  size?:
    | string
    | {
        mob: string;
        pc: string;
      };
  defaultActive?: boolean;
  active?: boolean;
  onActiveChange?: (active: boolean) => void;
}

export const WishButton = ({
  size,
  defaultActive,
  active: activeProp,
  onActiveChange,
  className,
  onClick,
  children,
  ...rest
}: WishButtonProps) => {
  const isPc = useBreakpoint('pc');
  const [internalActive, setInternalActive] = useState(defaultActive ?? false);
  const isControlled = activeProp !== undefined;
  const isActive = isControlled ? activeProp : internalActive;
  const classNames = clsx(
    styles['wish-button'],
    {
      [styles['is-active']]: isActive,
    },
    className,
  );
  const fontSize = typeof size === 'object' ? size[isPc ? 'pc' : 'mob'] : size;

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    const newState = !isActive;

    if (!isControlled) {
      setInternalActive(newState);
    }

    onActiveChange?.(newState);
    onClick?.(event);
  };

  useEffect(() => {
    if (isControlled) {
      setInternalActive(activeProp);
    }
  }, [activeProp, isControlled]);

  return (
    <button
      type="button"
      className={classNames}
      onClick={handleClick}
      {...rest}
      style={{ fontSize }}
    >
      <span className="hide">좋아요</span>
      <span className={styles.count}>{children}</span>
      <WishIcon className={styles.icon} />
    </button>
  );
};
