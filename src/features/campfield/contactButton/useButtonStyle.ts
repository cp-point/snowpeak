'use client';

import { useMemo } from 'react';
import clsx from 'clsx';

import styles from './ContactButton.module.scss';

export interface UseButtonStyleProps {
  block?: boolean;
  size?: 'xsmall' | 'small' | 'medium' | 'large' | 'long';
  color?: 'default' | 'gray';
  variant?: 'default' | 'outline' | 'icon';
  disabled?: boolean;
  className?: string;
}

export const useButtonStyle = ({
  size = 'medium',
  color = 'default',
  variant = 'default',
  block,
  disabled,
  className,
}: UseButtonStyleProps) => {
  const classNames = useMemo(() => {
    return {
      button: clsx(
        styles.button,
        {
          [styles.block]: block,
          [styles[size]]: size !== 'medium',
          [styles[color]]: color !== 'default',
          [styles[variant]]: variant !== 'default',
          [styles['is-disabled']]: disabled,
        },
        className,
      ),
      text: clsx(styles.text),
    };
  }, [block, color, disabled, size, variant, className]);

  return { classNames };
};
