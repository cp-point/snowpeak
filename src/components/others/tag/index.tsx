import clsx from 'clsx';

import styles from './Tag.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type TagColor = 'default' | 'red' | 'gray' | 'light-gray' | 'dark-gray';

export interface TagProps extends ComponentPropsWithRef<'span'> {
  size?: 'small' | 'medium';
  color?: TagColor;
  variant?: 'default' | 'outline';
  round?: boolean;
}

export const Tag = ({
  size = 'medium',
  color = 'default',
  variant = 'default',
  round = false,
  className,
  children,
  ...rest
}: TagProps) => {
  const classNames = clsx(
    styles.tag,
    {
      [styles[size]]: size !== 'medium',
      [styles[color]]: color !== 'default',
      [styles[variant]]: variant !== 'default',
      [styles[round ? 'round' : '']]: round,
    },
    className,
  );

  return (
    <span className={classNames} {...rest}>
      {children}
    </span>
  );
};
