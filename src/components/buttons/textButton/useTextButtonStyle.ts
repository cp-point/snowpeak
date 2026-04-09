import { useMemo } from 'react';
import clsx from 'clsx';

import styles from './TextButton.module.scss';

export interface UseTextButtonStyleProps {
  variant?: 'default' | 'underline';
  size?: 'xsmall' | 'small' | 'medium' | 'large';
  color?: 'black' | 'gray';
  className?: string;
}

export const useTextButtonStyle = ({
  variant = 'default',
  size = 'medium',
  color = 'gray',
  className,
}: UseTextButtonStyleProps) => {
  const classNames = useMemo(() => {
    return {
      button: clsx(
        styles['text-button'],
        {
          [styles[size]]: size !== 'medium',
          [styles[color]]: color !== 'gray',
          [styles[variant]]: variant !== 'default',
        },
        className,
      ),
      text: clsx(styles.text),
    };
  }, [color, size, variant, className]);

  return { classNames };
};
