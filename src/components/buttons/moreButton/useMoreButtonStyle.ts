'use client';

import { useMemo } from 'react';
import clsx from 'clsx';

import styles from './MoreButton.module.scss';

export interface UseMoreButtonProps {
  size?: 'xsmall' | 'small' | 'medium' | 'large';
  color?: 'black' | 'gray';
  className?: string;
}

export const useMoreButtonStyle = ({
  size = 'medium',
  color = 'gray',
  className,
}: UseMoreButtonProps) => {
  const classNames = useMemo(() => {
    return {
      button: clsx(
        styles['more-button'],
        {
          [styles[size]]: size !== 'medium',
          [styles[color]]: color !== 'gray',
        },
        className,
      ),
      text: clsx(styles.text),
    };
  }, [color, size, className]);

  return { classNames };
};
