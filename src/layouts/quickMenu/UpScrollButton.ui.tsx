'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import clsx from 'clsx';

import { UpScrollButtonIcon } from '@/components/icons';

import styles from './QuickMenu.module.scss';

export const SHOW_UP_SCROLL_BUTTON_THRESHOLD = 100;

export const UpScrollButton = () => {
  const [isUp, setIsUp] = useState(false);
  const classNames = useMemo(
    () =>
      clsx(styles['up-button'], {
        [styles['is-up']]: isUp,
      }),
    [isUp],
  );

  const handleClick = useCallback(() => {
    if (typeof document === 'undefined') return;

    document.documentElement.scrollIntoView({
      block: 'start',
      behavior: 'smooth',
    });
  }, []);

  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY >= SHOW_UP_SCROLL_BUTTON_THRESHOLD && !isUp) {
        setIsUp(true);
      } else if (window.scrollY < SHOW_UP_SCROLL_BUTTON_THRESHOLD && isUp) {
        setIsUp(false);
      }
    };

    window.addEventListener('scroll', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
    };
  }, [isUp]);

  return (
    <button type="button" className={classNames} onClick={handleClick}>
      <span className="hide">상단 바로가기</span>
      <UpScrollButtonIcon />
    </button>
  );
};
